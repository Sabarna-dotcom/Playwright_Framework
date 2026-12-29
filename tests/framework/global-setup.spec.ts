import { readFile } from 'node:fs/promises';
import { test, expect } from '../../fixtures/base.fixture';
import { GLOBAL_SETUP_MARKER } from '../../global-setup';

interface GlobalSetupStatus {
  status: string;
  checkedAt: string;
  url: string;
}

test.describe('Global Setup Validation', () => {
  test('Verify global setup marker was written', async () => {
    const content = await readFile(GLOBAL_SETUP_MARKER, 'utf8');
    const marker = JSON.parse(content) as GlobalSetupStatus;

    expect(marker.status).toBe('PASSED');
    expect(marker.checkedAt).toBeTruthy();
    expect(marker.url).toMatch(/^https?:\/\//);
  });

  test('Verify application is accessible after global setup', async ({
    appPage,
  }) => {
    await expect(appPage).toHaveURL(/automationexercise\.com/);
    await expect(
      appPage.getByRole('link', { name: /products/i }),
    ).toBeVisible();
  });
});
