import { type Locator, type Page } from '@playwright/test';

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
    return locator.isVisible();
  }

  async selectDropdownOption(
    locator: Locator,
    value: string,
  ): Promise<void> {
    await locator.selectOption(value);
  }

  async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  async check(locator: Locator): Promise<void> {
    await locator.check();
  }

  async uncheck(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  async getAttribute(
    locator: Locator,
    attributeName: string,
  ): Promise<string | null> {
    return locator.getAttribute(attributeName);
  }

  getByRole(role: Parameters<Page['getByRole']>[0], name: string): Locator {
    return this.page.getByRole(role, { name });
  }
}
