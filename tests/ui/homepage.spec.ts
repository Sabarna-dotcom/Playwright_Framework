
import { test, expect } from '../../fixtures/base.fixture';
import { HomePage } from '../../pages/HomePage';

test('Verify Automation Exercise homepage', async ({ appPage }) => {
  const homePage = new HomePage(appPage);

  await expect(homePage.productsLink).toBeVisible();
  await expect(homePage.signupLoginLink).toBeVisible();
});
