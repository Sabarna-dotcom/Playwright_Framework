
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly productsLink: Locator;
  readonly signupLoginLink: Locator;
  readonly homeLink: Locator;

  constructor(page: Page) {
    super(page);

    this.productsLink = page.getByRole('link', {
      name: /products/i,
    });

    this.signupLoginLink = page.locator('.fa-lock');

    this.homeLink = page.getByRole('link', {
      name: /^home$/i,
    });
  }

  async clickProducts() {
    await this.productsLink.click();
  }

  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }
}
