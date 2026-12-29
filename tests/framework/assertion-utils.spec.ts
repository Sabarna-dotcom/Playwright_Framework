
import { test } from '../../fixtures/base.fixture';
import { AssertionUtils } from '../../utils/AssertionUtils';

test.describe('AssertionUtils Tests', () => {

  test('Verify element visibility', async ({ appPage }) => {
    const productsLink = appPage.getByRole('link', {
      name: /products/i,
    });

    await AssertionUtils.verifyElementVisible(productsLink);
  });

  test('Verify element hidden', async ({ appPage }) => {
    const hiddenElement = appPage.locator('#non-existing-element');

    await AssertionUtils.verifyElementHidden(hiddenElement);
  });

  test('Verify element text', async ({ appPage }) => {
    const productsLink = appPage.getByRole('link', {
      name: /products/i,
    });

    await AssertionUtils.verifyElementText(
      productsLink,
      'Products'
    );
  });

  test('Verify page URL', async ({ appPage }) => {
    await AssertionUtils.verifyPageURL(
      appPage,
      /automationexercise\.com/
    );
  });

  test('Verify page title', async ({ appPage }) => {
    await AssertionUtils.verifyPageTitle(
      appPage,
      /automation exercise/i
    );
  });

});
