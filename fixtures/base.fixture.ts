import { test as base, expect, type Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Logger } from '../utils/Logger';
import { CommonUtils } from '../utils/CommonUtils';
import { AccessibilityUtils } from '../utils/accessibility/AccessibilityUtils';

type FrameworkFixtures = {
  appPage: Page;
  homePage: HomePage;
  loginPage: LoginPage;
  header: Header;
  footer: Footer;
  logger: Logger;
  commonUtils: CommonUtils;
  accessibility: AccessibilityUtils;
};

export const test = base.extend<FrameworkFixtures>({
  appPage: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },

  homePage: async ({ appPage }, use) => {
    await use(new HomePage(appPage));
  },

  loginPage: async ({ appPage }, use) => {
    await use(new LoginPage(appPage));
  },

  header: async ({ appPage }, use) => {
    await use(new Header(appPage));
  },

  footer: async ({ appPage }, use) => {
    await use(new Footer(appPage));
  },

  logger: async ({}, use) => {
    await use(new Logger());
  },

  commonUtils: async ({ appPage }, use) => {
    await use(new CommonUtils(appPage));
  },

  accessibility: async ({ appPage }, use) => {
    await use(new AccessibilityUtils(appPage));
  },
});

export { expect };
