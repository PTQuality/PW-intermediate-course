import { expect, test } from '@_src/fixtures/merge.fixture';

test.describe('Verify service main pages', () => {
  test('home page title', { tag: '@GAD-R01-01' }, async ({ homePage }) => {
    //Arrange
    const expectHomepageTitle = 'GAD';
    //Act

    // Assert
    const title = await homePage.getTitle();
    expect(title).toContain(expectHomepageTitle);
  });

  test(
    'articles page title',
    { tag: '@GAD-R01-02' },
    async ({ articlesPage }) => {
      //Arrange
      const expectArticlesTitle = 'Articles';
      //Act

      // Assert
      const title = await articlesPage.getTitle();
      expect(title).toContain(expectArticlesTitle);
    },
  );

  test(
    'comments page title',
    { tag: '@GAD-R01-02' },
    async ({ commentsPage }) => {
      //Arrange
      const expectCommentTitle = 'Comments';
      //Act

      // Assert
      const title = await commentsPage.getTitle();
      expect(title).toContain(expectCommentTitle);
    },
  );
  test('home page title simple', async ({ page }) => {
    //Arrange
    // No specific setup needed

    //Act
    await page.goto('');

    //Assert
    await expect(page).toHaveTitle(/GAD/);
  });
});
