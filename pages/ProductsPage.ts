import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly allProductsHeading: Locator;
  readonly productCards: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly searchResultNames: Locator;
  readonly productInformation: Locator;
  readonly productName: Locator;

  constructor(page: Page) {
    super(page);

    this.allProductsHeading = page.getByRole('heading', {
      name: 'All Products',
      exact: true,
    });
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.getByRole('heading', {
      name: 'Searched Products',
      exact: true,
    });
    this.searchResultNames = page.locator('.features_items .productinfo p');
    this.productInformation = page.locator('.product-information');
    this.productName = this.productInformation.locator('h2');
  }

  async openProducts(): Promise<void> {
    await this.navigateTo('/products');
    await this.waitForPageReady();
    await this.waitForVisible(this.allProductsHeading);
  }

  async openFirstProductDetails(): Promise<void> {
    const firstProduct = this.productCards.first();

    await firstProduct.hover();
    await firstProduct.locator('.choose a').click();
    await this.waitForVisible(this.productInformation);
  }

  async searchForProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.waitForVisible(this.searchedProductsHeading);
  }

  async getSearchResultNames(): Promise<string[]> {
    const names = await this.searchResultNames.allTextContents();
    return names.map((name) => name.trim()).filter(Boolean);
  }
}
