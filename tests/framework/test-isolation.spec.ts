import { test, expect } from '@playwright/test';

test.describe('Browser Context and Test Isolation', () => {
  test('A cookie added to one context is available in that context', async ({
    browser,
  }) => {
    const context = await browser.newContext();

    try {
      await context.addCookies([
        {
          name: 'framework-isolation',
          value: 'context-one',
          url: 'https://automationexercise.com',
        },
      ]);

      const cookies = await context.cookies('https://automationexercise.com');
      expect(cookies.some((cookie) => cookie.name === 'framework-isolation')).toBe(true);
    } finally {
      await context.close();
    }
  });

  test('Separate browser contexts do not share cookies', async ({ browser }) => {
    const firstContext = await browser.newContext();
    const secondContext = await browser.newContext();

    try {
      await firstContext.addCookies([
        {
          name: 'private-context-cookie',
          value: 'only-first-context',
          url: 'https://automationexercise.com',
        },
      ]);

      const secondContextCookies = await secondContext.cookies(
        'https://automationexercise.com',
      );

      expect(
        secondContextCookies.some(
          (cookie) => cookie.name === 'private-context-cookie',
        ),
      ).toBe(false);
    } finally {
      await Promise.all([firstContext.close(), secondContext.close()]);
    }
  });

  test('A test receives an isolated context and can be closed explicitly', async ({
    browser,
  }) => {
    const context = await browser.newContext();

    try {
      const page = await context.newPage();
      await page.setContent(
        '<!doctype html><html><head><title>Isolated context</title></head><body><h1>Context is isolated</h1></body></html>',
      );
      await expect(page).toHaveTitle('Isolated context');
      await expect(
        page.getByRole('heading', { name: 'Context is isolated' }),
      ).toBeVisible();
    } finally {
      await context.close();
    }
  });
});
