import { test, expect } from '@playwright/test';

// This deliberate first-attempt failure is opt-in so the normal suite remains
// green. Run with RUN_RETRY_DEMO=true and --retries=2 to observe a flaky result.
test('Retry demonstration - first attempt fails, retry passes', async ({
  page,
}) => {
  test.skip(
    process.env.RUN_RETRY_DEMO !== 'true',
    'Set RUN_RETRY_DEMO=true to run the deliberate retry demonstration.',
  );

  const retryNumber = test.info().retry;
  console.log('Current retry number: ' + retryNumber);

  await page.goto('/');
  expect(retryNumber).toBeGreaterThan(0);
  await expect(page).toHaveTitle(/Automation Exercise/i);
});
