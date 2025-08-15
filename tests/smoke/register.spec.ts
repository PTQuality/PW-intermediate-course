import { LoginPage } from '../../src/pages/login.page';
import { RegisterPage } from '../../src/pages/register.page';
import { WelcomePage } from '../../src/pages/welcome.page';
import { expect, test } from '@playwright/test';

test.describe('Verify register', () => {
  test(
    'register with correct data',
    { tag: '@GAD-R03-01' },
    async ({ page }) => {
      const firstName = 'Test';
      const lastName = 'Testerski';
      const userEmail = `test${new Date().getTime()}@test.com`;
      const password = 'test1';
      const expectedAlertPopUpText = 'User created';

      const registerPage = new RegisterPage(page);

      await registerPage.goto();
      await registerPage.register(firstName, lastName, userEmail, password);

      await expect
        .soft(registerPage.alertPopUp)
        .toHaveText(expectedAlertPopUpText);

      const loginPage = new LoginPage(page);
      await loginPage.waitForPageLoadURL();
      const loginTitle = await loginPage.title();
      expect.soft(loginTitle).toContain('Login');

      await loginPage.login(userEmail, password);
      const welcomePage = new WelcomePage(page);
      const welcomeTitle = await welcomePage.title();

      //Assert
      expect.soft(welcomeTitle).toContain('Welcome');
    },
  );
});
