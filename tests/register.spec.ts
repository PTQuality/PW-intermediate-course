import { prepareRandomUser as randomUserData } from '../src/factories/user.factory';
import { RegisterUserModel } from '../src/models/user.model';
import { LoginPage } from '../src/pages/login.page';
import { RegisterPage } from '../src/pages/register.page';
import { WelcomePage } from '../src/pages/welcome.page';
import { faker } from '@faker-js/faker/locale/en';
import { expect, test } from '@playwright/test';

test.describe('Verify register', () => {
  let registerPage: RegisterPage;
  let registerUserData: RegisterUserModel;
  let loginPage: LoginPage;
  let welcomePage: WelcomePage;

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    loginPage = new LoginPage(page);
    welcomePage = new WelcomePage(page);
    await registerPage.goto();
    registerUserData = randomUserData();
  });
  test(
    'register with correct data',
    { tag: ['@GAD-R03-01', '@GAD-R03-02', '@GAD-R03-03'] },
    async ({}) => {
      const expectedAlertPopUpText = 'User created';
      const expectedLoginTitle = 'Login';
      const expectedWelcomeTitle = 'Welcome';

      registerUserData.userEmail = faker.internet.email({
        firstName: registerUserData.userFirstName,
        lastName: registerUserData.userLastName,
      });

      await registerPage.register(registerUserData);

      await expect
        .soft(registerPage.alertPopUp)
        .toHaveText(expectedAlertPopUpText);

      await loginPage.waitForPageLoadURL();
      const loginTitle = await loginPage.getTitle();
      expect.soft(loginTitle).toContain(expectedLoginTitle);

      await loginPage.login({
        userEmail: registerUserData.userEmail,
        userPassword: registerUserData.userPassword,
      });
      const welcomeTitle = await welcomePage.getTitle();

      //Assert
      expect.soft(welcomeTitle).toContain(expectedWelcomeTitle);
    },
  );
  test(
    'not register with incorrect data - not valid email',
    { tag: ['@GAD-R03-04'] },
    async ({}) => {
      registerUserData.userEmail = '#$&';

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
    async ({}) => {
      const expectedErrorText = 'This field is required';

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
