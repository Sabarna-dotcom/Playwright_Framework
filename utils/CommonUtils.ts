
import { Locator, Page } from '@playwright/test';

export class CommonUtils {
  constructor(private readonly page: Page) {}

  async waitForElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
  }

  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  async getElementText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  async isElementVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  async selectDropdownOption(
    locator: Locator,
    value: string
  ): Promise<void> {
    await locator.selectOption(value);
  }
}
