
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly loginHeading: Locator;
  readonly loginForm: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly loggedInAs: Locator;

  constructor(page: Page) {
    super(page);

    this.loginHeading = page.getByRole('heading', {
      name: /login to your account/i,
    });

    this.loginForm = page.locator('form').filter({
      has: page.getByRole('button', { name: /^login$/i }),
    });

    this.emailInput = this.loginForm.getByPlaceholder('Email Address');
    this.passwordInput = this.loginForm.getByPlaceholder('Password');

    this.loginButton = this.loginForm.getByRole('button', {
      name: /^login$/i,
    });

    this.errorMessage = page.getByText(
      'Your email or password is incorrect!',
      { exact: true }
    );

    this.loggedInAs = page.getByText(/logged in as/i);
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
