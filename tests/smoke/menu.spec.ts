import { expect, test } from '@_src/fixtures/merge.fixture';

test.describe('Verify main menu buttons', () => {
  test(
    'home page title',
    { tag: '@GAD-R01-01' },
    async ({ articlesPage, commentsPage }) => {
      //Arrange
      const expectCommentsTitle = 'Comments';

      //Act
      await articlesPage.goto();
      commentsPage = await articlesPage.mainMenu.clickCommentsButton();

      //Assert
      const title = await commentsPage.getTitle();
      expect(title).toContain(expectCommentsTitle);
    },
  );

  test(
    'articles button navigates to articles page',
    { tag: '@GAD-R01-03' },
    async ({ articlesPage, commentsPage }) => {
      //Arrange
      const expectArticlesTitle = 'Articles';

      //Act
      await commentsPage.goto();
      articlesPage = await commentsPage.mainMenu.clickArticlesButton();

      //Assert
      const title = await articlesPage.getTitle();
      expect(title).toContain(expectArticlesTitle);
    },
  );
  test(
    'homepage button navigates to home page',
    { tag: '@GAD-R01-03' },
    async ({ articlesPage, homePage }) => {
      //Arrange
      const expectHomepageTitle = 'GAD';

      //Act
      await articlesPage.goto();
      homePage = await articlesPage.mainMenu.clickHomePageLink();
      //Assert
      const title = await homePage.getTitle();
      expect(title).toContain(expectHomepageTitle);
    },
  );
});
