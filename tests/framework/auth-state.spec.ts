
import { test, expect } from '../../fixtures/base.fixture';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Authentication State Tests', () => {

  test('Verify authenticated session is reused', async ({
    appPage,
  }) => {
    const loginPage = new LoginPage(appPage);

    await expect(loginPage.loggedInAs).toBeVisible();
  });

  test('Verify logout is available in authenticated session', async ({
    appPage,
  }) => {
    const logoutLink = appPage.locator(
      'a[href="/logout"]'
    );

    await expect(logoutLink).toBeVisible();
  });

});
