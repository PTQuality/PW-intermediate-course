import { ArticlesPage } from '../../src/pages/articles.page';
import { CommentsPage } from '../../src/pages/comments.page';
import { HomePage } from '../../src/pages/home.page';
import { expect, test } from '@playwright/test';

test.describe('Verify main menu buttons', () => {
  test('home page title', { tag: '@GAD-R01-01' }, async ({ page }) => {
    //Arrange
    const expectCommentsTitle = 'Comments';
    const articlesPage = new ArticlesPage(page);
    const commentsPage = new CommentsPage(page);

    //Act
    await articlesPage.goto();
    await articlesPage.mainMenu.commentsButton.click();

    //Assert
    const title = await commentsPage.getTitle();
    expect(title).toContain(expectCommentsTitle);
  });
  test(
    'articles button navigates to articles page',
    { tag: '@GAD-R01-03' },
    async ({ page }) => {
      //Arrange
      const expectArticlesTitle = 'Articles';
      const articlesPage = new ArticlesPage(page);
      const commentsPage = new CommentsPage(page);

      //Act
      await commentsPage.goto();
      await commentsPage.mainMenu.articlesButton.click();

      //Assert
      const title = await articlesPage.getTitle();
      expect(title).toContain(expectArticlesTitle);
    },
  );
  test(
    'homepage button navigates to home page',
    { tag: '@GAD-R01-03' },
    async ({ page }) => {
      //Arrange
      const articlesPage = new ArticlesPage(page);
      const expectHomepageTitle = 'GAD';

      //Act
      await articlesPage.goto();
      await articlesPage.mainMenu.homePage.click();
      const homePage = new HomePage(page);
      //Assert
      const title = await homePage.getTitle();
      expect(title).toContain(expectHomepageTitle);
    },
  );
});
