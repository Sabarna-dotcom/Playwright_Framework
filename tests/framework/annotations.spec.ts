import { test, expect } from '@playwright/test';

test.describe('Playwright Annotations', () => {

  test('Normal test - should execute', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  test.skip('Skip annotation - should not execute', async ({ page }) => {
    await page.goto('/');
  });

  test.fixme('Fixme annotation - needs implementation', async ({ page }) => {
    await page.goto('/');
  });

  test('Slow annotation - extended timeout', async ({ page }) => {
    test.slow();

    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

});