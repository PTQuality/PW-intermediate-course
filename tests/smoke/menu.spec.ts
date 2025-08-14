import { ArticlePage } from '../../src/pages/articles.page';
import { CommentsPage } from '../../src/pages/comments.page';
import { HomePage } from '../../src/pages/home.page';
import { expect, test } from '@playwright/test';

test.describe('Verify main menu buttons', () => {
  test('home page title', { tag: '@GAD-R01-01' }, async ({ page }) => {
    //Arrange
    const articlePage = new ArticlePage(page);
    const commentsPage = new CommentsPage(page);

    //Act
    await articlePage.goto();
    await articlePage.mainMenu.commentsButton.click();

    //Assert
    const title = await commentsPage.title();
    expect(title).toContain('Comments');
  });
  test(
    'articles button navigates to articles page @GAD_R01_03',
    { tag: '@GAD-R01-03' },
    async ({ page }) => {
      //Arrange
      const articlePage = new ArticlePage(page);
      const commentsPage = new CommentsPage(page);

      //Act
      await commentsPage.goto();
      await commentsPage.mainMenu.articlesButton.click();

      //Assert
      const title = await articlePage.title();
      expect(title).toContain('Articles');
    },
  );
  test(
    'homepage button navigates to home page @GAD_R01_03',
    { tag: '@GAD-R01-03' },
    async ({ page }) => {
      //Arrange
      const articlePage = new ArticlePage(page);

      //Act
      await articlePage.goto();
      await articlePage.mainMenu.homePage.click();
      const homePage = new HomePage(page);
      //Assert
      const title = await homePage.title();
      expect(title).toContain('GAD');
    },
  );
});
