import { LoginUser } from '../models/user.model';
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

  login(email: string, password: string): Promise<void>;
  login(loginUser: LoginUser): Promise<void>;

  async login(
    emailOrLoginUser: string | LoginUser,
    password?: string,
  ): Promise<void> {
    if (typeof emailOrLoginUser === 'string') {
      await this.emailTextbox.fill(emailOrLoginUser);
      await this.passwordTextbox.fill(password!);
    } else {
      await this.emailTextbox.fill(emailOrLoginUser.userEmail);
      await this.passwordTextbox.fill(emailOrLoginUser.userPassword);
    }

    await this.loginButton.click();
  }
}
