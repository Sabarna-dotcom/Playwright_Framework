
import { test, expect } from '../../fixtures/base.fixture';

test.describe('Custom Fixture Tests', () => {

  test('Verify HomePage fixture injection', async ({ homePage }) => {
    await expect(homePage.productsLink).toBeVisible();
    await expect(homePage.signupLoginLink).toBeVisible();
  });

  test('Verify Header fixture injection', async ({ header }) => {
    await expect(header.productsLink).toBeVisible();
    await expect(header.cartLink).toBeVisible();
    await expect(header.signupLoginLink).toBeVisible();
  });

  test('Verify Footer fixture injection', async ({ footer }) => {
    await footer.scrollToFooter();

    await expect(footer.footer).toBeVisible();
    await expect(footer.subscriptionHeading).toBeVisible();
  });

  test('Verify Logger fixture injection', async ({ logger }) => {
    logger.info('Logger fixture is working');

    expect(logger).toBeDefined();
  });

  test('Verify CommonUtils fixture injection', async ({
    commonUtils,
    appPage
  }) => {
    const productsLink = appPage.getByRole('link', {
      name: /products/i
    });

    await commonUtils.waitForElement(productsLink);

    expect(await commonUtils.isElementVisible(productsLink)).toBeTruthy();
  });

});
