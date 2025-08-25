import { expect, test } from '@_src/fixtures/merge.fixture';

test.describe('Verify articles', () => {
  test(
    'Non logged user can access created article @predefined_data',
    {
      tag: '@GAD-R06-08',
    },
    async ({ articlePage }) => {
      // Arrange
      const expectedArticleTitle = 'How to write effective test cases';

      // Act
      articlePage.goto(`?id=1`);

      // Assert
      await expect(articlePage.articleTitle).toHaveText(expectedArticleTitle);
    },
  );
});
