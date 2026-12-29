import { test, expect } from '@playwright/test';

test.describe('Homepage Tests', () => {

  test('Verify homepage title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  test('Verify homepage URL', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/automationexercise\.com/);
  });

  test.describe('Homepage UI Tests', () => {

    test('Verify homepage logo', async ({ page }) => {
      await page.goto('/');
      await expect(
        page.locator('img[alt="Website for automation practice"]')
      ).toBeVisible();
    });

    test('Verify footer visibility', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('footer')).toBeVisible();
    });

  });

});

test.describe('Login Page Tests', () => {

  test('Verify login page URL', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveURL(/login/);
  });

});