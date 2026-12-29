import { expect, type Locator, type Page } from '@playwright/test';

export class AssertionUtils {
  static async verifyElementVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  static async verifyElementHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden();
  }

  static async verifyElementEnabled(locator: Locator): Promise<void> {
    await expect(locator).toBeEnabled();
  }

  static async verifyElementText(
    locator: Locator,
    expectedText: string,
  ): Promise<void> {
    await expect(locator).toContainText(expectedText);
  }

  static async verifySoftElementText(
    locator: Locator,
    expectedText: string,
  ): Promise<void> {
    await expect.soft(locator).toContainText(expectedText);
  }

  static async verifyPageURL(
    page: Page,
    expectedURL: string | RegExp,
  ): Promise<void> {
    await expect(page).toHaveURL(expectedURL);
  }

  static async verifyPageTitle(
    page: Page,
    expectedTitle: string | RegExp,
  ): Promise<void> {
    await expect(page).toHaveTitle(expectedTitle);
  }

  static async verifyEventually<T>(
    probe: () => Promise<T>,
    expectedValue: T,
    timeout = 5_000,
  ): Promise<void> {
    await expect.poll(probe, { timeout }).toBe(expectedValue);
  }
}
