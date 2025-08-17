import { LoginUser } from '../src/models/user.model';
import { LoginPage } from '../src/pages/login.page';
import { WelcomePage } from '../src/pages/welcome.page';
import { testUser1 } from '../src/test-data/user.data';
import { expect, test } from '@playwright/test';

test.describe('Verify login', () => {
  test(
    'login page allow user to log in GAD-R02-01',
    { tag: '@GAD-R02-01' },
    async ({ page }) => {
      //Arrange
      const loginPage = new LoginPage(page);

      const loginUserData: LoginUser = {
        userEmail: testUser1.userEmail,
        userPassword: testUser1.userPassword,
      };

      await loginPage.goto();

      //Act
      await loginPage.login(loginUserData);
      const welcomePage = new WelcomePage(page);
      const title = await welcomePage.title();

      //Assert
      expect(title).toContain('Welcome');
    },
  );

  test(
    'reject login with incorrect password GAD-R02-01',
    { tag: '@GAD-R02-01' },
    async ({ page }) => {
      //Arrange
      const loginPage = new LoginPage(page);

      const userEmail = testUser1.userEmail;
      const password = 'incorrectPassword';
      await loginPage.goto();

      //Act
      await loginPage.login(userEmail, password);

      //Assert
      await expect
        .soft(loginPage.loginError)
        .toHaveText('Invalid username or password');
      const title = await loginPage.title();
      expect.soft(title).toContain('Login');
    },
  );
});
