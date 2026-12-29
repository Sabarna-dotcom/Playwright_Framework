import { test, expect } from '@playwright/test';

test.describe('Playwright Locator Strategies', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <main>
        <h1>Profile</h1>
        <label for="email">Email address</label>
        <input id="email" placeholder="Enter email" />
        <button type="button">Save profile</button>
        <p>Profile is ready</p>
        <div id="profile" data-testid="profile-card">
          <span class="profile-name">Alex Tester</span>
        </div>
        <ul aria-label="User list">
          <li><span>Alex</span><strong>Active</strong></li>
          <li><span>Jamie</span><strong>Inactive</strong></li>
        </ul>
      </main>
    `);
  });

  test('Locate elements using role, label, text and placeholder', async ({
    page,
  }) => {
    await expect(page.getByRole('heading', { name: 'Profile' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Save profile' })).toBeVisible();
    await expect(page.getByLabel('Email address')).toBeVisible();
    await expect(page.getByText('Profile is ready', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Enter email')).toBeVisible();
  });

  test('Locate elements using test id, CSS and XPath', async ({ page }) => {
    await expect(page.getByTestId('profile-card')).toBeVisible();
    await expect(page.locator('#profile .profile-name')).toHaveText('Alex Tester');
    await expect(page.locator('//div[@id="profile"]')).toBeVisible();
  });

  test('Use chained locators and filtering', async ({ page }) => {
    const userList = page.getByRole('list', { name: 'User list' });
    const activeUser = userList.getByRole('listitem').filter({
      has: page.getByText('Active', { exact: true }),
    });

    await expect(activeUser).toHaveCount(1);
    await expect(activeUser).toContainText('Alex');
  });

  test('Use first, last and nth locator methods', async ({ page }) => {
    const rows = page.getByRole('listitem');

    await expect(rows.first()).toContainText('Alex');
    await expect(rows.last()).toContainText('Jamie');
    await expect(rows.nth(1)).toContainText('Inactive');
  });
});
