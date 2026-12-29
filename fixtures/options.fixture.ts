import { test as base, expect, type Page } from './base.fixture';
import type { ViewportSize } from '@playwright/test';

interface AppOptions {
  baseURL: string;
  locale: string;
  timezoneId: string;
  viewport: ViewportSize;
}

type FrameworkFixtures = {
  configuredPage: Page;
};

type FrameworkOptions = {
  appOptions: AppOptions;
};

export const test = base.extend<FrameworkFixtures & FrameworkOptions>({
  appOptions: [
    {
      baseURL: process.env.UI_BASE_URL || 'https://automationexercise.com',
      locale: 'en-US',
      timezoneId: 'Asia/Kolkata',
      viewport: {
        width: 1280,
        height: 720,
      },
    },
    { option: true },
  ],

  configuredPage: async ({ browser, appOptions }, use) => {
    const context = await browser.newContext({
      locale: appOptions.locale,
      timezoneId: appOptions.timezoneId,
      viewport: appOptions.viewport,
    });

    const page = await context.newPage();

    // Keep this fixture deterministic: it demonstrates context settings,
    // rather than testing the availability of the public demo application.
    await page.route('**/*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<!doctype html><html><head><title>Configured context</title></head><body>Configured context fixture</body></html>',
      });
    });

    await page.goto(appOptions.baseURL);
    await use(page);
    await context.close();
  },
});

export { expect };
