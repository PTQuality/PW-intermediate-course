import { ArticlesPage } from '@_src/pages/articles.page';
import { CommentsPage } from '@_src/pages/comments.page';
import { HomePage } from '@_src/pages/home.page';
import { test as baseTest, expect } from '@playwright/test';

type Fixtures = {
  articlesPage: ArticlesPage;
  commentsPage: CommentsPage;
  homePage: HomePage;
};

const test = baseTest.extend<Fixtures>({
  articlesPage: async ({ page }, use) => {
    const articlesPage = new ArticlesPage(page);
    await use(articlesPage);
  },
  commentsPage: async ({ page }, use) => {
    const commentsPage = new CommentsPage(page);
    await use(commentsPage);
  },
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
});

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
