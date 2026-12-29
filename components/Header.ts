
import { Page, Locator } from '@playwright/test';

export class Header {
  readonly homeLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly signupLoginLink: Locator;
  readonly contactUsLink: Locator;

  constructor(private readonly page: Page) {
    this.homeLink = page.locator("//a[normalize-space()='Home']");;
    this.productsLink = page.getByRole('link', { name: /products/i });
    this.cartLink = page.locator("//a[normalize-space()='Cart']");;
    this.signupLoginLink = page.getByRole('link', {
      name: /signup\s*\/\s*login/i
    });
    this.contactUsLink = page.getByRole('link', {
      name: /contact us/i
    });
  }

  async navigateToProducts() {
    await this.productsLink.click();
  }

  async navigateToCart() {
    await this.cartLink.click();
  }

  async navigateToLogin() {
    await this.signupLoginLink.click();
  }

  async navigateToContactUs() {
    await this.contactUsLink.click();
  }
}
