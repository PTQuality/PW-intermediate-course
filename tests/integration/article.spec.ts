import { ArticlePage } from '@_src/pages/article.page';
import { expect, test } from '@playwright/test';

test.describe('Verify articles', () => {
  test(
    'Non logged user can access created article @predefined_data',
    {
      tag: '@GAD-R06-08',
    },
    async ({ page }) => {
      // Arrange
      const expectedArticleTitle = 'How to write effective test cases';

      // Act
      const articlePage = new ArticlePage(page);
      articlePage.goto(`?id=1`);

      // Assert
      await expect(articlePage.articleTitle).toHaveText(expectedArticleTitle);
    },
  );
});
