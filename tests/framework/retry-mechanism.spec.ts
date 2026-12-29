import { test, expect } from '@playwright/test';

test('Verify retry mechanism', async ({ page }) => {

  const retryNumber = test.info().retry;

  console.log(`Current retry number: ${retryNumber}`);

  await page.goto('/');

  expect(retryNumber).toBeGreaterThan(0);

  await expect(page).toHaveTitle(/Automation Exercise/i);

});