import { type ConsoleMessage, type Page, type Route } from '@playwright/test';
import type { PageErrorCapture } from '../types/common.types';

export class NetworkUtils {
  static capturePageErrors(page: Page): PageErrorCapture {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    const onConsole = (message: ConsoleMessage): void => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text());
      }
    };

    const onPageError = (error: Error): void => {
      pageErrors.push(error.message);
    };

    page.on('console', onConsole);
    page.on('pageerror', onPageError);

    return {
      consoleErrors,
      pageErrors,
      detach: () => {
        page.off('console', onConsole);
        page.off('pageerror', onPageError);
      },
    };
  }

  static async mockJson(
    page: Page,
    url: string | RegExp,
    payload: unknown,
    status = 200,
  ): Promise<void> {
    await page.route(url, async (route: Route) => {
      await route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(payload),
      });
    });
  }
}
