import AxeBuilder from '@axe-core/playwright';
import type { Page, TestInfo } from '@playwright/test';

export const WCAG_21_AA_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
] as const;

export type AccessibilityScanResults = Awaited<
  ReturnType<AxeBuilder['analyze']>
>;

export class AccessibilityUtils {
  constructor(private readonly page: Page) {}

  async scan(): Promise<AccessibilityScanResults> {
    return new AxeBuilder({ page: this.page })
      .withTags([...WCAG_21_AA_TAGS])
      .analyze();
  }

  async attachReport(
    results: AccessibilityScanResults,
    testInfo: TestInfo,
  ): Promise<void> {
    const report = {
      url: this.page.url(),
      scannedAt: new Date().toISOString(),
      standard: 'WCAG 2.1 Level A and AA',
      engine: results.testEngine,
      summary: {
        violations: results.violations.length,
        passes: results.passes.length,
        incomplete: results.incomplete.length,
        inapplicable: results.inapplicable.length,
      },
      violations: results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        helpUrl: violation.helpUrl,
        description: violation.description,
        affectedNodes: violation.nodes.map((node) => ({
          target: node.target,
          html: node.html,
          failureSummary: node.failureSummary,
        })),
      })),
    };

    await testInfo.attach('accessibility-report.json', {
      body: Buffer.from(JSON.stringify(report, null, 2)),
      contentType: 'application/json',
    });
  }

  assertNoViolations(results: AccessibilityScanResults): void {
    if (results.violations.length === 0) return;

    const details = results.violations.map((violation) => {
      const targets = violation.nodes
        .map((node) => node.target.join(' '))
        .join(', ');

      return [
        `[${violation.impact ?? 'unknown'}] ${violation.id}: ${violation.help}`,
        `Targets: ${targets}`,
        violation.helpUrl,
      ].join('\n');
    });

    throw new Error(
      `Accessibility scan found ${results.violations.length} violation(s):\n\n` +
        details.join('\n\n'),
    );
  }
}
