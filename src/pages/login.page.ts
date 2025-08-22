import { LoginUserModel } from '@_src/models/user.model';
import { BasePage } from '@_src/pages/base.page';
import { WelcomePage } from '@_src/pages/welcome.page';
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
  async login(loginUser: LoginUserModel): Promise<WelcomePage> {
    await this.emailTextbox.fill(loginUser.userEmail);
    await this.passwordTextbox.fill(loginUser.userPassword);
    await this.loginButton.click();

    return new WelcomePage(this.page);
  }
}
