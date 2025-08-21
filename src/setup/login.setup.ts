import { LoginPage } from '../pages/login.page';
import { WelcomePage } from '../pages/welcome.page';
import { testUser1 } from '../test-data/user.data';
import { expect, test as setup } from '@playwright/test';

setup(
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
