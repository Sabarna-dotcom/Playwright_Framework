import { test, expect } from '../../fixtures/base.fixture';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('Product browsing and search business examples', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ appPage }) => {
    productsPage = new ProductsPage(appPage);
    await productsPage.openProducts();
  });

  test('displays the product catalog', async () => {
    await expect(productsPage.allProductsHeading).toBeVisible();
    await expect(productsPage.productCards.first()).toBeVisible();
    expect(await productsPage.productCards.count()).toBeGreaterThan(0);
  });

  test('opens a product and displays its details', async () => {
    await productsPage.openFirstProductDetails();

    await expect(productsPage.productName).toBeVisible();
    await expect(productsPage.productName).not.toBeEmpty();
    await expect(productsPage.productInformation).toContainText(/Category:/);
    await expect(productsPage.productInformation).toContainText(/Rs\.\s*\d+/);
    await expect(productsPage.productInformation).toContainText(/Availability:/);
    await expect(productsPage.productInformation).toContainText(/Condition:/);
    await expect(productsPage.productInformation).toContainText(/Brand:/);
  });

  test('searches for a product by name', async () => {
    await productsPage.searchForProduct('Blue Top');

    await expect(productsPage.searchedProductsHeading).toBeVisible();
    const resultNames = await productsPage.getSearchResultNames();

    expect(resultNames.length).toBeGreaterThan(0);
    expect(resultNames.every((name) => name.toLowerCase().includes('blue top'))).toBe(true);
  });

  test('shows no product cards for a search with no matches', async () => {
    await productsPage.searchForProduct('NoSuchProduct987654');

    await expect(productsPage.searchedProductsHeading).toBeVisible();
    await expect(productsPage.productCards).toHaveCount(0);
  });
});
