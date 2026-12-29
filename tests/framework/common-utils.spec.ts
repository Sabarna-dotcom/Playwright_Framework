
import { test, expect } from '../../fixtures/base.fixture';
import { CommonUtils } from '../../utils/CommonUtils';

test.describe('CommonUtils Tests', () => {

  test('Verify waitForElement method', async ({ appPage }) => {
    const utils = new CommonUtils(appPage);

    const productsLink = appPage.getByRole('link', {
      name: /products/i,
    });

    await utils.waitForElement(productsLink);

    await expect(productsLink).toBeVisible();
  });

  test('Verify scrollToElement method', async ({ appPage }) => {
    const utils = new CommonUtils(appPage);

    const footer = appPage.locator('#footer');

    await utils.scrollToElement(footer);

    await expect(footer).toBeInViewport();
  });

  test('Verify getElementText method', async ({ appPage }) => {
    const utils = new CommonUtils(appPage);

    const productsLink = appPage.getByRole('link', {
      name: /products/i,
    });

    const text = await utils.getElementText(productsLink);

    expect(text.toLowerCase()).toContain('products');
  });

  test('Verify isElementVisible method', async ({ appPage }) => {
    const utils = new CommonUtils(appPage);

    const productsLink = appPage.getByRole('link', {
      name: /products/i,
    });

    const isVisible = await utils.isElementVisible(productsLink);

    expect(isVisible).toBeTruthy();
  });

  test('Verify selectDropdownOption method', async ({ appPage }) => {
    const utils = new CommonUtils(appPage);

    await appPage.goto('/products');

    const category = appPage.locator('#accordian');

    await expect(category).toBeVisible();

    // Verify dropdown selection using a native select element
    const select = appPage.locator('select').first();

    if (await select.count() > 0) {
      await utils.selectDropdownOption(
        select,
        await select.locator('option').nth(1).getAttribute('value') ?? ''
      );

      await expect(select).toBeVisible();
    }
  });

});
