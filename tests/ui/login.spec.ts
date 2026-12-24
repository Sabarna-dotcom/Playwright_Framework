
import { test, expect } from '../../fixtures/base.fixture';
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { TestDataReader } from '../../utils/TestDataReader';

interface LoginTestData {
  validLogin: {
    scenario: string;
    emailEnv: string;
    passwordEnv: string;
  }[];

  invalidLogin: {
    scenario: string;
    email: string;
    password: string;
  }[];
}

const loginData = TestDataReader.readJSON<LoginTestData>(
  'test-data/ui/login.json'
);

test.describe('Login functionality', () => {
  test.beforeEach(async ({ appPage }) => {
    const homePage = new HomePage(appPage);
    await homePage.clickSignupLogin();
  });

  test('Verify login page is displayed', async ({ appPage }) => {
    const loginPage = new LoginPage(appPage);

    await expect(loginPage.loginHeading).toBeVisible();
  });

  // Positive scenarios
  for (const data of loginData.validLogin) {
    test(`Verify ${data.scenario}`, async ({ appPage }) => {
      const loginPage = new LoginPage(appPage);

      const email = process.env[data.emailEnv];
      const password = process.env[data.passwordEnv];

      if (!email || !password) {
        throw new Error(`Missing environment variables for ${data.scenario}`);
      }

      await loginPage.login(email, password);

      await expect(loginPage.loggedInAs).toBeVisible();
    });
  }

  // Negative scenarios
  for (const data of loginData.invalidLogin) {
    test(`Verify ${data.scenario}`, async ({ appPage }) => {
      const loginPage = new LoginPage(appPage);

      await loginPage.login(data.email, data.password);

      await expect(loginPage.errorMessage).toBeVisible();
    });
  }
});
