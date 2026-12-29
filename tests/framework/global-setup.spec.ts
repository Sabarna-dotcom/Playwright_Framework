
import { test, expect } from '../../fixtures/base.fixture';

test.describe('Global Setup Validation', () => {

  test('Verify global setup executed successfully', async () => {
    expect(process.env.GLOBAL_SETUP_STATUS).toBe('PASSED');
  });

  test('Verify application is accessible after global setup', async ({
    appPage,
  }) => {
    await expect(appPage).toHaveURL(/automationexercise\.com/);

    await expect(
      appPage.getByRole('link', { name: /products/i })
    ).toBeVisible();
  });

});
