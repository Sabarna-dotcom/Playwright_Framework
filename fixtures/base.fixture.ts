
import { test as base, expect, Page } from '@playwright/test';

type FrameworkFixtures = {
  appPage: Page;
};

export const test = base.extend<FrameworkFixtures>({
  appPage: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },
});

export { expect };
