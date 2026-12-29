
import { Page, Locator } from '@playwright/test';

export class Footer {
  readonly footer: Locator;
  readonly subscriptionHeading: Locator;
  readonly emailInput: Locator;
  readonly subscribeButton: Locator;

  constructor(private readonly page: Page) {
    this.footer = page.locator('#footer');
    this.subscriptionHeading = page.getByRole('heading', {
      name: /subscription/i
    });
    this.emailInput = page.locator('#susbscribe_email');
    this.subscribeButton = page.locator('#subscribe');
  }

  async scrollToFooter() {
    await this.footer.scrollIntoViewIfNeeded();
  }

  async subscribe(email: string) {
    await this.emailInput.fill(email);
    await this.subscribeButton.click();
  }
}
