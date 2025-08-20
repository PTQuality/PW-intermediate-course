import { ArticlesPage } from '../../src/pages/articles.page';
import { CommentsPage } from '../../src/pages/comments.page';
import { HomePage } from '../../src/pages/home.page';
import { expect, test } from '@playwright/test';

test.describe('Verify service main pages', () => {
  test('home page title', { tag: '@GAD-R01-01' }, async ({ page }) => {
    //Arrange
    const expectHomepageTitle = 'GAD';
    const homePage = new HomePage(page);
    //Act
    await homePage.goto();

    // Assert
    const title = await homePage.getTitle();
    expect(title).toContain(expectHomepageTitle);
  });

  test('articles page title', { tag: '@GAD-R01-02' }, async ({ page }) => {
    //Arrange
    const expectArticlesTitle = 'Articles';
    const articlesPage = new ArticlesPage(page);
    //Act
    await articlesPage.goto();

    // Assert
    const title = await articlesPage.getTitle();
    expect(title).toContain(expectArticlesTitle);
  });

  test('comments page title', { tag: '@GAD-R01-02' }, async ({ page }) => {
    //Arrange
    const expectCommentTitle = 'Comments';
    const commentsPage = new CommentsPage(page);
    //Act
    await commentsPage.goto();

    // Assert
    const title = await commentsPage.getTitle();
    expect(title).toContain(expectCommentTitle);
  });
  test('home page title simple', async ({ page }) => {
    //Arrange
    // No specific setup needed

    //Act
    await page.goto('');

    //Assert
    await expect(page).toHaveTitle(/GAD/);
  });
});
