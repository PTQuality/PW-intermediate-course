import { prepareRandomArticle } from '@_src/factories/article.factory';
import { expect, test } from '@_src/fixtures/merge.fixture';

test.describe('Verify articles', () => {
  const expectedErrorMessage = 'Article was not created';

  test(
    'create article with empty title should show error @logged',
    { tag: '@GAD-R04-01' },
    async ({ addArticleView }) => {
      //Arrange
      const articleData = prepareRandomArticle();
      articleData.title = ''; // Set empty title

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
    'create article with empty body should show error @logged',
    { tag: '@GAD-R04-01' },
    async ({ addArticleView }) => {
      //Arrange
      const articleData = prepareRandomArticle();
      articleData.body = ''; // Set empty body

      //Act
      await addArticleView.createArticle(articleData);

      //Assert
      await expect.soft(addArticleView.alertPopUp).toBeVisible();
      await expect
        .soft(addArticleView.alertPopUp)
        .toContainText(expectedErrorMessage);
    },
  );
  test.describe('Verify article title length @logged', () => {
    test(
      'reject article creation with title exceeding 128 characters - show error',
      { tag: '@GAD-R04-02' },
      async ({ addArticleView }) => {
        //Arrange
        const articleData = prepareRandomArticle(129);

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
      'article creation with exact 128 characters @logged',
      { tag: '@GAD-R04-02' },
      async ({ addArticleView }) => {
        //Arrange
        const articleData = prepareRandomArticle(128);

        //Act

        const articlePage = await addArticleView.createArticle(articleData);

        //Assert
        await expect(articlePage.articleTitle).toHaveText(articleData.title);
        await expect(articlePage.articleBody).toHaveText(articleData.body, {
          useInnerText: true,
        });
      },
    );
  });
});
