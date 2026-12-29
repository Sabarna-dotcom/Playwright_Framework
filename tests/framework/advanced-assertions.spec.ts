import { test, expect } from '@playwright/test';
import { AssertionUtils } from '../../utils/AssertionUtils';

test.describe('Advanced Assertions', () => {
  test('Soft assertion records a failure without stopping the test immediately', async ({
    page,
  }) => {
    await page.setContent('<p id="status">Ready</p>');

    await AssertionUtils.verifySoftElementText(
      page.locator('#status'),
      'Ready',
    );
    await AssertionUtils.verifyElementVisible(page.locator('#status'));
  });

  test('Polling assertion waits until an expected condition is reached', async ({
    page,
  }) => {
    await page.setContent(
      '<p id="state" data-state="loading">Loading</p><script>' +
        'setTimeout(() => {' +
        'document.querySelector("#state").dataset.state="ready";' +
        'document.querySelector("#state").textContent="Ready";' +
        '}, 150);</script>',
    );

    await AssertionUtils.verifyEventually(
      () => page.locator('#state').getAttribute('data-state'),
      'ready',
      3_000,
    );
    await expect(page.locator('#state')).toHaveText('Ready');
  });

  test('Negative assertion verifies an element is absent', async ({ page }) => {
    await page.setContent('<main><h1>Available</h1></main>');
    await expect(page.getByText('Unavailable')).toHaveCount(0);
  });
});
