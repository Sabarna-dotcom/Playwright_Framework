import { test, expect } from '@playwright/test';

test.describe('Playwright Hooks', () => {

  test.beforeAll(async () => {
    console.log('beforeAll: Runs once before all tests');
  });

  test.beforeEach(async ({ page }) => {
    console.log('beforeEach: Runs before every test');

    await page.goto('/');
  });

  test('Test 1 - Verify homepage title', async ({ page }) => {
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  test('Test 2 - Verify homepage URL', async ({ page }) => {
    await expect(page).toHaveURL(/automationexercise\.com/);
  });

  test.afterEach(async () => {
    console.log('afterEach: Runs after every test');
  });

  test.afterAll(async () => {
    console.log('afterAll: Runs once after all tests');
  });

});