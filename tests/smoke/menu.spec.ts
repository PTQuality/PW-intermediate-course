import { expect, test } from '@_src/fixtures/merge.fixture';

test.describe('Verify main menu buttons', () => {
  test('home page title', { tag: '@GAD-R01-01' }, async ({ articlesPage }) => {
    //Arrange
    const expectCommentsTitle = 'Comments';

    //Act
    const commentsPage = await articlesPage.mainMenu.clickCommentsButton();

    //Assert
    const title = await commentsPage.getTitle();
    expect(title).toContain(expectCommentsTitle);
  });

  test(
    'articles button navigates to articles page',
    { tag: '@GAD-R01-03' },
    async ({ commentsPage }) => {
      //Arrange
      const expectArticlesTitle = 'Articles';

      //Act
      const articlesPage = await commentsPage.mainMenu.clickArticlesButton();

      //Assert
      const title = await articlesPage.getTitle();
      expect(title).toContain(expectArticlesTitle);
    },
  );
  test(
    'homepage button navigates to home page',
    { tag: '@GAD-R01-03' },
    async ({ articlesPage }) => {
      //Arrange
      const expectHomepageTitle = 'GAD';

      //Act
      const homePage = await articlesPage.mainMenu.clickHomePageLink();
      //Assert
      const title = await homePage.getTitle();
      expect(title).toContain(expectHomepageTitle);
    },
  );
});
