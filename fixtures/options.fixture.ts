
import { test as base, expect } from './base.fixture';
import { Page, ViewportSize } from '@playwright/test';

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
  // Configurable option fixture
  appOptions: [
    {
      baseURL: process.env.UI_BASE_URL || 'https://automationexercise.com',
      locale: 'en-US',
      timezoneId: 'Asia/Calcutta',
      viewport: {
        width: 1280,
        height: 720,
      },
    },
    { option: true },
  ],

  // Browser context created using configurable options
  configuredPage: async ({ browser, appOptions }, use) => {
    const context = await browser.newContext({
      locale: appOptions.locale,
      timezoneId: appOptions.timezoneId,
      viewport: appOptions.viewport,
    });

    const page = await context.newPage();

    await page.goto(appOptions.baseURL);

    await use(page);

    await context.close();
  },
});

export { expect };
