import { ArticlePage } from '../src/pages/article.page';
import { ArticlesPage } from '../src/pages/articles.page';
import { LoginPage } from '../src/pages/login.page';
import { testUser1 } from '../src/test-data/user.data';
import { AddArticleView } from '../src/views/add-article.view';
import { expect, test } from '@playwright/test';

test.describe('Verify articles', () => {
  test('create new article', { tag: '@GAD-R04-01' }, async ({ page }) => {
    //Arrange
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testUser1);
    const newArticleTitle = 'title';
    const newArticleBody = 'body';

    const articlesPage = new ArticlesPage(page);
    await articlesPage.goto();
    await articlesPage.addArticleButton.click();
    const addArticleView = new AddArticleView(page);

    //Act
    await addArticleView.titleInput.fill(newArticleTitle);
    await addArticleView.bodyText.fill(newArticleBody);
    await addArticleView.saveButton.click();

    //Assert
    const articlePage = new ArticlePage(page);
    await expect(articlePage.articleTitle).toHaveText(newArticleTitle);
    await expect(articlePage.articleBody).toHaveText(newArticleBody);
  });
});
