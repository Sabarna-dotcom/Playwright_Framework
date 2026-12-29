import { test, expect } from '@playwright/test';
import { NetworkUtils } from '../../utils/NetworkUtils';

test.describe('Network and Browser Error Monitoring', () => {
  test('Mock a JSON endpoint without calling a real backend', async ({
    page,
  }) => {
    await NetworkUtils.mockJson(
      page,
      '**/api/health',
      { status: 'UP', service: 'mock-service' },
    );

    await page.route('https://mock.local/**', async (route) => {
      if (route.request().url().endsWith('/api/health')) {
        await route.fallback();
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<h1>Network mock page</h1>',
      });
    });

    await page.goto('https://mock.local');
    const response = await page.evaluate(async () => {
      const result = await fetch('/api/health');
      return result.json();
    });

    expect(response).toEqual({
      status: 'UP',
      service: 'mock-service',
    });
  });

  test('Capture browser console errors and uncaught page errors', async ({
    page,
  }) => {
    const capture = NetworkUtils.capturePageErrors(page);

    try {
      await page.setContent(
        '<script>' +
          'console.error("sample console error");' +
          'setTimeout(() => { throw new Error("sample page error"); }, 50);' +
          '</script>',
      );

      await expect.poll(() => capture.consoleErrors.length).toBe(1);
      await expect.poll(() => capture.pageErrors.length).toBe(1);

      expect(capture.consoleErrors[0]).toContain('sample console error');
      expect(capture.pageErrors[0]).toContain('sample page error');
    } finally {
      capture.detach();
    }
  });
});
