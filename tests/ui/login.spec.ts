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
  'test-data/ui/login.json',
);

test.describe('Login functionality', () => {
  test.beforeEach(async ({ appPage }) => {
    await new HomePage(appPage).clickSignupLogin();
  });

  test('Verify login page is displayed', async ({ loginPage }) => {
    await expect(loginPage.loginHeading).toBeVisible();
  });

  for (const data of loginData.validLogin) {
    test('Verify ' + data.scenario, async ({ loginPage }) => {
      const email = process.env[data.emailEnv];
      const password = process.env[data.passwordEnv];

      test.skip(
        !email || !password,
        'Set ' + data.emailEnv + ' and ' + data.passwordEnv +
          ' to execute this authenticated scenario.',
      );

      await loginPage.login(email as string, password as string);
      await expect(loginPage.loggedInAs).toBeVisible();
    });
  }

  for (const data of loginData.invalidLogin) {
    test('Verify ' + data.scenario, async ({ loginPage }) => {
      await loginPage.login(data.email, data.password);
      await expect(loginPage.errorMessage).toBeVisible();
    });
  }
});
