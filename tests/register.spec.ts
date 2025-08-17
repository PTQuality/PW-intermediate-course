import { randomUser as randomUserData } from '../src/factories/user.factory';
import { LoginPage } from '../src/pages/login.page';
import { RegisterPage } from '../src/pages/register.page';
import { WelcomePage } from '../src/pages/welcome.page';
import { faker } from '@faker-js/faker/locale/en';
import { expect, test } from '@playwright/test';

test.describe('Verify register', () => {
  test(
    'register with correct data',
    { tag: ['@GAD-R03-01', '@GAD-R03-02', '@GAD-R03-03'] },
    async ({ page }) => {
      const registerUserData = randomUserData();

      registerUserData.userEmail = faker.internet.email({
        firstName: registerUserData.userFirstName,
        lastName: registerUserData.userLastName,
      });

      const registerPage = new RegisterPage(page);

      await registerPage.goto();
      await registerPage.register(registerUserData);

      const expectedAlertPopUpText = 'User created';
      await expect
        .soft(registerPage.alertPopUp)
        .toHaveText(expectedAlertPopUpText);

      const loginPage = new LoginPage(page);
      await loginPage.waitForPageLoadURL();
      const loginTitle = await loginPage.title();
      expect.soft(loginTitle).toContain('Login');

      await loginPage.login({
        userEmail: registerUserData.userEmail,
        userPassword: registerUserData.userPassword,
      });
      const welcomePage = new WelcomePage(page);
      const welcomeTitle = await welcomePage.title();

      //Assert
      expect.soft(welcomeTitle).toContain('Welcome');
    },
  );
  test(
    'not register with incorrect data - not valid email',
    { tag: ['@GAD-R03-04'] },
    async ({ page }) => {
      const registerUserData = randomUserData();
      registerUserData.userEmail = '#$&';

      const registerPage = new RegisterPage(page);

      await registerPage.goto();
      await registerPage.register(registerUserData);

      const expectedErrorText = 'Please provide a valid email address';

      //Assert
      await expect(registerPage.emailValidationTextError).toHaveText(
        expectedErrorText,
      );
    },
  );
  test(
    'not register with incorrect data - emailNotProvided',
    { tag: ['@GAD-R03-04'] },
    async ({ page }) => {
      const expectedErrorText = 'This field is required';
      const registerUserData = randomUserData();
      const registerPage = new RegisterPage(page);

      await registerPage.goto();
      await registerPage.firstNameInput.fill(registerUserData.userFirstName);
      await registerPage.lastNameInput.fill(registerUserData.userLastName);
      await registerPage.passwordInput.fill(registerUserData.userPassword);
      await registerPage.registerButton.click();

      //Assert
      await expect(registerPage.emailValidationTextError).toHaveText(
        expectedErrorText,
      );
    },
  );
});
