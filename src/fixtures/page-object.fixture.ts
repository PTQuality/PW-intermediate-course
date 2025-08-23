import { ArticlesPage } from '@_src/pages/articles.page';
import { CommentsPage } from '@_src/pages/comments.page';
import { HomePage } from '@_src/pages/home.page';
import { test as baseTest } from '@playwright/test';

type Fixtures = {
  articlesPage: ArticlesPage;
  commentsPage: CommentsPage;
  homePage: HomePage;
};

export const pageObjectTest = baseTest.extend<Fixtures>({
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
