import { ArticlesPage } from '@_src/pages/articles.page';
import { CommentsPage } from '@_src/pages/comments.page';
import { test as baseTest, expect } from '@playwright/test';

const test = baseTest.extend<{ articlesPage: ArticlesPage }>({
  articlesPage: async ({ page }, use) => {
    const articlesPage = new ArticlesPage(page);
    await articlesPage.goto();
    await use(articlesPage);
  },
});

test.describe('Verify main menu buttons', () => {
  test('home page title', { tag: '@GAD-R01-01' }, async ({ articlesPage }) => {
    //Arrange
    const expectCommentsTitle = 'Comments';

    //Act
    await articlesPage.goto();
    // await articlesPage.mainMenu.commentsButton.click();
    const commentsPage = await articlesPage.mainMenu.clickCommentsButton();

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
      const commentsPage = new CommentsPage(page);

      //Act
      await commentsPage.goto();
      const articlesPage = await commentsPage.mainMenu.clickArticlesButton();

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
      const expectHomepageTitle = 'GAD';
      const articlesPage = new ArticlesPage(page);

      //Act
      await articlesPage.goto();
      const homePage = await articlesPage.mainMenu.clickHomePageLink();
      //Assert
      const title = await homePage.getTitle();
      expect(title).toContain(expectHomepageTitle);
    },
  );
});
