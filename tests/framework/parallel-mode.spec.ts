import { test, expect } from '@playwright/test';

test.describe('Parallel Mode Tests', () => {

  test.describe.configure({ mode: 'parallel' });

  test('Test 1 - Homepage title', async ({ page }) => {
    console.log(`Test 1 - Worker: ${test.info().workerIndex}`);

    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/i);
  });

  test('Test 2 - Homepage URL', async ({ page }) => {
    console.log(`Test 2 - Worker: ${test.info().workerIndex}`);

    await page.goto('/');
    await expect(page).toHaveURL(/automationexercise\.com/);
  });

  test('Test 3 - Homepage logo', async ({ page }) => {
    console.log(`Test 3 - Worker: ${test.info().workerIndex}`);

    await page.goto('/');
    await expect(
      page.locator('img[alt="Website for automation practice"]')
    ).toBeVisible();
  });

  test('Test 4 - Footer visibility', async ({ page }) => {
    console.log(`Test 4 - Worker: ${test.info().workerIndex}`);

    await page.goto('/');
    await expect(page.locator('footer')).toBeVisible();
  });

});