import { BasePage } from './base.page';
import { Locator, Page } from '@playwright/test';

export class LoginPage extends BasePage {
  url = '/login/';
  emailTextbox: Locator;
  passwordTextbox: Locator;
  loginButton: Locator;

  loginError: Locator;

  constructor(protected page: Page) {
    super(page);
    this.emailTextbox = this.page.getByRole('textbox', {
      name: 'Enter User Email',
    });
    this.passwordTextbox = this.page.getByRole('textbox', {
      name: 'Enter Password',
    });
    this.loginButton = this.page.getByRole('button', { name: 'LogIn' });
    this.loginError = this.page.getByTestId('login-error');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailTextbox.fill(email);
    await this.passwordTextbox.fill(password);
    await this.loginButton.click();
  }
}
