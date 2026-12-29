import { test, expect } from '../../fixtures/options.fixture';

test.describe('Option Fixture Tests', () => {
  test('Verify default option fixture configuration', async ({
    configuredPage,
    appOptions,
  }) => {
    const browserDetails = await configuredPage.evaluate(() => ({
      width: window.innerWidth,
      height: window.innerHeight,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    }));

    expect(browserDetails.width).toBe(appOptions.viewport.width);
    expect(browserDetails.height).toBe(appOptions.viewport.height);
    expect(browserDetails.language).toBe(appOptions.locale);

    // Some browser/ICU versions report the historical alias for Kolkata.
    const acceptedTimezones =
      appOptions.timezoneId === 'Asia/Kolkata'
        ? ['Asia/Kolkata', 'Asia/Calcutta']
        : [appOptions.timezoneId];

    expect(acceptedTimezones).toContain(browserDetails.timezone);
  });

  test.describe('Overridden Option Configuration', () => {
    test.use({
      appOptions: {
        baseURL: 'https://automationexercise.com',
        locale: 'en-GB',
        timezoneId: 'Europe/London',
        viewport: {
          width: 1920,
          height: 1080,
        },
      },
    });

    test('Verify overridden option fixture configuration', async ({
      configuredPage,
    }) => {
      const browserDetails = await configuredPage.evaluate(() => ({
        width: window.innerWidth,
        height: window.innerHeight,
        language: navigator.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }));

      expect(browserDetails.width).toBe(1920);
      expect(browserDetails.height).toBe(1080);
      expect(browserDetails.language).toBe('en-GB');
      expect(browserDetails.timezone).toBe('Europe/London');
    });
  });
});
