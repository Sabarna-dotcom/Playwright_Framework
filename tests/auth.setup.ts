
import { test as setup, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import fs from 'node:fs';
import path from 'node:path';

const authFile = path.resolve(
  process.cwd(),
  'playwright/.auth/user.json'
);

setup('Authenticate test user', async ({ page }) => {
  const email = process.env.UI_TEST_USER_EMAIL;
  const password = process.env.UI_TEST_USER_PASSWORD;

  if (!email || !password) {
    throw new Error('Login credentials are missing from .env');
  }

  fs.mkdirSync(path.dirname(authFile), {
    recursive: true,
  });

  await page.goto('/');

  const homePage = new HomePage(page);
  await homePage.clickSignupLogin();

  const loginPage = new LoginPage(page);

  await loginPage.login(email, password);

  await expect(loginPage.loggedInAs).toBeVisible();

  await page.context().storageState({
    path: authFile,
  });

  console.log('Authentication state saved successfully.');
});
