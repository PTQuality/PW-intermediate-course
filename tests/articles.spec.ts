import { randomArticle } from '../src/factories/article.factory';
import { ArticlePage } from '../src/pages/article.page';
import { ArticlesPage } from '../src/pages/articles.page';
import { LoginPage } from '../src/pages/login.page';
import { testUser1 } from '../src/test-data/user.data';
import { AddArticleView } from '../src/views/add-article.view';
import { expect, test } from '@playwright/test';

test.describe('Verify articles', () => {
  const expectedErrorMessage = 'Article was not created';
  let loginPage: LoginPage;
  let articlesPage: ArticlesPage;
  let addArticleView: AddArticleView;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    articlesPage = new ArticlesPage(page);
    addArticleView = new AddArticleView(page);
    await loginPage.goto();
    await loginPage.login(testUser1);
  });

  test('create new article', { tag: '@GAD-R04-01' }, async ({ page }) => {
    //Arrange
    const articlePage = new ArticlePage(page);
    const articleData = randomArticle();

    await articlesPage.goto();
    await articlesPage.addArticleButton.click();

    //Act
    await addArticleView.createArticle(articleData);

    //Assert
    await expect(articlePage.articleTitle).toHaveText(articleData.title);
    await expect(articlePage.articleBody).toHaveText(articleData.body, {
      useInnerText: true,
    });
  });

  test(
    'create article with empty title should show error',
    { tag: '@GAD-R04-01' },
    async ({}) => {
      const articleData = randomArticle();
      articleData.title = ''; // Set empty title

      await articlesPage.goto();
      await articlesPage.addArticleButton.click();

      //Act
      await addArticleView.createArticle(articleData);

      //Assert
      await expect.soft(addArticleView.alertPopUp).toBeVisible();
      await expect
        .soft(addArticleView.alertPopUp)
        .toContainText(expectedErrorMessage);
    },
  );

  test(
    'create article with empty body should show error',
    { tag: '@GAD-R04-01' },
    async ({}) => {
      //Arrange
      const articleData = randomArticle();
      articleData.body = ''; // Set empty body

      await articlesPage.goto();
      await articlesPage.addArticleButton.click();

      //Act
      await addArticleView.createArticle(articleData);

      //Assert
      await expect.soft(addArticleView.alertPopUp).toBeVisible();
      await expect
        .soft(addArticleView.alertPopUp)
        .toContainText(expectedErrorMessage);
    },
  );
  test(
    'reject article creation with title exceeding 128 characters - show error',
    { tag: '@GAD-R04-02' },
    async ({}) => {
      //Arrange
      const articleData = randomArticle(129);

      await articlesPage.goto();
      await articlesPage.addArticleButton.click();
      //Act
      await addArticleView.createArticle(articleData);

      //Assert
      await expect.soft(addArticleView.alertPopUp).toBeVisible();
      await expect
        .soft(addArticleView.alertPopUp)
        .toContainText(expectedErrorMessage);
    },
  );
  test(
    'article creation with exact 128 characters',
    { tag: '@GAD-R04-02' },
    async ({ page }) => {
      //Arrange
      const articleData = randomArticle(128);

      const articlePage = new ArticlePage(page);
      await articlesPage.goto();
      await articlesPage.addArticleButton.click();
      //Act
      await addArticleView.createArticle(articleData);

      //Assert
      await expect(articlePage.articleTitle).toHaveText(articleData.title);
      await expect(articlePage.articleBody).toHaveText(articleData.body, {
        useInnerText: true,
      });
    },
  );
});
