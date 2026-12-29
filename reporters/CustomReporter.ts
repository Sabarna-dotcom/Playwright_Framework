import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type {
  FullResult,
  Reporter,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

interface CustomReporterOptions {
  outputFile?: string;
}

interface TestRecord {
  title: string;
  file: string;
  status: string;
  durationMs: number;
  retry: number;
}

export default class CustomReporter implements Reporter {
  private readonly outputFile: string;
  private readonly records: TestRecord[] = [];

  constructor(options: CustomReporterOptions = {}) {
    this.outputFile = options.outputFile ?? 'test-results/custom-report.json';
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    this.records.push({
      title: test.titlePath().join(' > '),
      file: test.location.file,
      status: result.status,
      durationMs: result.duration,
      retry: result.retry,
    });
  }

  async onEnd(result: FullResult): Promise<void> {
    const directory = path.dirname(this.outputFile);
    await mkdir(directory, { recursive: true });

    const summary = {
      overallStatus: result.status,
      total: this.records.length,
      passed: this.records.filter((item) => item.status === 'passed').length,
      failed: this.records.filter((item) => item.status === 'failed').length,
      timedOut: this.records.filter((item) => item.status === 'timedOut').length,
      skipped: this.records.filter((item) => item.status === 'skipped').length,
      flaky: this.records.filter((item) => item.retry > 0 && item.status === 'passed').length,
      generatedAt: new Date().toISOString(),
      tests: this.records,
    };

    await writeFile(this.outputFile, JSON.stringify(summary, null, 2), 'utf8');
  }
}
