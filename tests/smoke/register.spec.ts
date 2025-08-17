import { LoginPage } from '../../src/pages/login.page';
import { RegisterPage } from '../../src/pages/register.page';
import { WelcomePage } from '../../src/pages/welcome.page';
import { faker } from '@faker-js/faker/locale/en';
import { expect, test } from '@playwright/test';

test.describe('Verify register', () => {
  test(
    'register with correct data',
    { tag: '@GAD-R03-01' },
    async ({ page }) => {
      const firstName = faker.person.firstName().replace(/[^A-Za-z]/g, '');
      const lastName = faker.person.lastName().replace(/[^A-Za-z]/g, '');
      const userEmail = faker.internet.email();
      const password = faker.internet.password();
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
