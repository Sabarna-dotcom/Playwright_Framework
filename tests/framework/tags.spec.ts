import { test, expect } from '@playwright/test';

test.describe('Playwright Test Tags', () => {

  test('Verify homepage title @smoke', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  test('Verify homepage URL @smoke @sanity', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/automationexercise\.com/);
  });

  test('Verify homepage logo @regression', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('img[alt="Website for automation practice"]')).toBeVisible();
  });

  test('Verify footer visibility @regression', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toBeVisible();
  });

});