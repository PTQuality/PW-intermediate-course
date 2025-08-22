import { LoginUserModel } from '@_src/models/user.model';
import { LoginPage } from '@_src/pages/login.page';
import { WelcomePage } from '@_src/pages/welcome.page';
import { testUser1 } from '@_src/test-data/user.data';
import { expect, test } from '@playwright/test';

test.describe('Verify login', () => {
  test(
    'login page allow user to log in',
    { tag: '@GAD-R02-01' },
    async ({ page }) => {
      //Arrange
      const expectedWelcomeTitle = 'Welcome';
      const loginPage = new LoginPage(page);
      const welcomePage = new WelcomePage(page);
      await loginPage.goto();

      //Act
      await loginPage.login(testUser1);

      //Assert
      const title = await welcomePage.getTitle();
      expect(title).toContain(expectedWelcomeTitle);
    },
  );

  test(
    'reject login with incorrect password',
    { tag: '@GAD-R02-01' },
    async ({ page }) => {
      //Arrange
      const expectedLoginTitle = 'Login';
      const loginPage = new LoginPage(page);
      const loginUserData: LoginUserModel = {
        userEmail: testUser1.userEmail,
        userPassword: 'incorrectPassword',
      };
      await loginPage.goto();

      //Act
      await loginPage.login(loginUserData);

      //Assert
      await expect
        .soft(loginPage.loginError)
        .toHaveText('Invalid username or password');
      const title = await loginPage.getTitle();
      expect.soft(title).toContain(expectedLoginTitle);
    },
  );
});
