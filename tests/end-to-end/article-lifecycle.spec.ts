import { prepareRandomArticle } from '@_src/factories/article.factory';
import { expect, test } from '@_src/fixtures/merge.fixture';
import { AddArticleModel } from '@_src/models/article.model';

test.describe.configure({ mode: 'serial' });
test.describe('Create, verify, delete article @logged', () => {
  let articleData: AddArticleModel;

  test(
    'User can create article with mandatory fields logged',
    { tag: '@GAD-R04-01' },
    async ({ addArticleView }) => {
      //Arrange
      articleData = prepareRandomArticle();

      //Act
      const articlePage = await addArticleView.createArticle(articleData);

      //Assert
      await expect(articlePage.articleTitle).toHaveText(articleData.title);
      await expect(articlePage.articleBody).toHaveText(articleData.body, {
        useInnerText: true,
      });
    },
  );
  test(
    'User can access single article',
    { tag: '@GAD-R04-03' },
    async ({ articlesPage }) => {
      //Arrange
      // Using articleData from previous test

      //Act
      const articlePage = await articlesPage.gotoArticle(articleData.title);

      //Assert
      await expect(articlePage.articleTitle).toHaveText(articleData.title);
      await expect(articlePage.articleBody).toHaveText(articleData.body, {
        useInnerText: true,
      });
    },
  );
  test(
    'User can delete own article',
    { tag: '@GAD-R04-04' },
    async ({ articlesPage }) => {
      //Arrange
      const expectedNoResultText = 'No data';

      //Act
      const articlePage = await articlesPage.gotoArticle(articleData.title);
      await articlesPage.gotoArticle(articleData.title);
      await articlePage.deleteArticle();
      articlesPage = await articlesPage.searchForArticle(articleData.title);

      //Assert
      await expect(articlesPage.noResultText).toHaveText(expectedNoResultText);
    },
  );
});
