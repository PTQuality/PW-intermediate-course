import { LoginPage } from '../../src/pages/login.page';
import { WelcomePage } from '../../src/pages/welcome.page';
import { expect, test } from '@playwright/test';

test(
  'login page allow user to log in GAD-R02-01',
  { tag: '@GAD-R02-01' },
  async ({ page }) => {
    //Arrange
    const loginPage = new LoginPage(page);

    const userEmail = 'Moses.Armstrong@Feest.ca';
    const password = 'test1';
    await loginPage.goto();

    //Act
    await loginPage.login(userEmail, password);
    const welcomePage = new WelcomePage(page);
    const title = await welcomePage.title();

    //Assert
    expect(title).toContain('Welcome');
  },
);
