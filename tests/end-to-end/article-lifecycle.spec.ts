import { prepareRandomArticle } from '../../src/factories/article.factory';
import { AddArticleModel } from '../../src/models/article.model';
import { ArticlePage } from '../../src/pages/article.page';
import { ArticlesPage } from '../../src/pages/articles.page';
import { LoginPage } from '../../src/pages/login.page';
import { testUser1 } from '../../src/test-data/user.data';
import { AddArticleView } from '../../src/views/add-article.view';
import { expect, test } from '@playwright/test';

test.describe.configure({ mode: 'serial' });
test.describe('Create, verify, delete article', () => {
  let loginPage: LoginPage;
  let articlesPage: ArticlesPage;
  let addArticleView: AddArticleView;
  let articleData: AddArticleModel;
  let articlePage: ArticlePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    articlesPage = new ArticlesPage(page);
    addArticleView = new AddArticleView(page);
    articlePage = new ArticlePage(page);
    await loginPage.goto();
    await loginPage.login(testUser1);
    await articlesPage.goto();
  });

  test(
    'User can create article with mandatory fields @logged',
    { tag: '@GAD-R04-01' },
    async ({}) => {
      //Arrange
      articleData = prepareRandomArticle();

      //Act
      await articlesPage.addArticleButtonLogged.click();
      await expect.soft(addArticleView.addNewHeader).toBeVisible();
      await addArticleView.createArticle(articleData);

      //Assert
      await expect(articlePage.articleTitle).toHaveText(articleData.title);
      await expect(articlePage.articleBody).toHaveText(articleData.body, {
        useInnerText: true,
      });
    },
  );
  test('User can access single article', { tag: '@GAD-R04-03' }, async ({}) => {
    //Arrange
    // Using articleData from previous test

    //Act
    await articlesPage.gotoArticle(articleData.title);

    //Assert
    await expect(articlePage.articleTitle).toHaveText(articleData.title);
    await expect(articlePage.articleBody).toHaveText(articleData.body, {
      useInnerText: true,
    });
  });
  test('User can delete own article', { tag: '@GAD-R04-04' }, async ({}) => {
    //Arrange
    const expectedNoResultText = 'No data';

    //Act
    await articlesPage.gotoArticle(articleData.title);
    await articlePage.deleteArticle();
    await articlesPage.searchForArticle(articleData.title);

    //Assert
    await expect(articlesPage.noResultText).toHaveText(expectedNoResultText);
  });
});
