import { test, expect } from '@playwright/test';

test.describe('Serial Execution Tests', () => {

  test.describe.configure({ mode: 'serial' });

  test('Test 1 - Verify homepage', async ({ page }) => {
    console.log('Test 1 - Homepage');

    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  test('Test 2 - Navigate to login page', async ({ page }) => {
    console.log('Test 2 - Login page');

    await page.goto('/login');
    await expect(page).toHaveURL(/login/);
  });

  test('Test 3 - Navigate to products page', async ({ page }) => {
    console.log('Test 3 - Products page');

    await page.goto('/products');
    await expect(page).toHaveURL(/products/);
  });

});