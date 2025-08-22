import { prepareRandomArticle } from '@_src/factories/article.factory';
import { AddArticleModel } from '@_src/models/article.model';
import { ArticlePage } from '@_src/pages/article.page';
import { ArticlesPage } from '@_src/pages/articles.page';
import { expect, test } from '@playwright/test';

test.describe.configure({ mode: 'serial' });
test.describe('Create, verify, delete article @logged', () => {
  let articlesPage: ArticlesPage;
  let articleData: AddArticleModel;
  let articlePage: ArticlePage;

  test.beforeEach(async ({ page }) => {
    articlesPage = new ArticlesPage(page);
    articlePage = new ArticlePage(page);

    await articlesPage.goto();
  });

  test(
    'User can create article with mandatory fields logged',
    { tag: '@GAD-R04-01' },
    async ({}) => {
      //Arrange
      articleData = prepareRandomArticle();

      //Act
      const addArticleView = await articlesPage.clickAddArticleButtonLogged();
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
    const articlePage = await articlesPage.gotoArticle(articleData.title);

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
    const articlePage = await articlesPage.gotoArticle(articleData.title);
    await articlesPage.gotoArticle(articleData.title);
    await articlePage.deleteArticle();
    articlesPage = await articlesPage.searchForArticle(articleData.title);

    //Assert
    await expect(articlesPage.noResultText).toHaveText(expectedNoResultText);
  });
});
