
import { test as base, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Logger } from '../utils/Logger';
import { CommonUtils } from '../utils/CommonUtils';

type FrameworkFixtures = {
  appPage: import('@playwright/test').Page;
  homePage: HomePage;
  header: Header;
  footer: Footer;
  logger: Logger;
  commonUtils: CommonUtils;
};

export const test = base.extend<FrameworkFixtures>({
  appPage: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },

  homePage: async ({ appPage }, use) => {
    const homePage = new HomePage(appPage);
    await use(homePage);
  },

  header: async ({ appPage }, use) => {
    const header = new Header(appPage);
    await use(header);
  },

  footer: async ({ appPage }, use) => {
    const footer = new Footer(appPage);
    await use(footer);
  },

  logger: async ({}, use) => {
    const logger = new Logger();
    await use(logger);
  },

  commonUtils: async ({ appPage }, use) => {
    const commonUtils = new CommonUtils(appPage);
    await use(commonUtils);
  },
});

export { expect };
