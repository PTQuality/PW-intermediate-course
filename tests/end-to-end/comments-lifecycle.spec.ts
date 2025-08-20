import { prepareRandomArticle } from '../../src/factories/article.factory';
import { prepareRandomComment } from '../../src/factories/comment.factory copy';
import { AddArticleModel } from '../../src/models/article.model';
import { ArticlePage } from '../../src/pages/article.page';
import { ArticlesPage } from '../../src/pages/articles.page';
import { CommentPage } from '../../src/pages/comment.page';
import { LoginPage } from '../../src/pages/login.page';
import { testUser1 } from '../../src/test-data/user.data';
import { AddArticleView } from '../../src/views/add-article.view';
import { AddCommentView } from '../../src/views/add-comment.view';
import { EditCommentView } from '../../src/views/edit-comment.view';
import { expect, test } from '@playwright/test';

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
    articleData = prepareRandomArticle();
    await articlesPage.addArticleButton.click();
    await expect.soft(addArticleView.addNewHeader).toBeVisible();
    await addArticleView.createArticle(articleData);
  });

  test('create new comment', { tag: '@GAD-R05-06' }, async ({ page }) => {
    //Arrange
    const expectedAddCommentHeader = 'Add New Comment';
    const expectedCommentCreated = 'Comment was created';
    const expectedCommentUpdatedPopup = 'Comment was updated';
    const addCommentData = prepareRandomComment();
    const addCommentView = new AddCommentView(page);
    const commentPage = new CommentPage(page);
    const editCommentView = new EditCommentView(page);

    //Act
    articlePage.addCommentButton.click();
    await expect(addCommentView.addNewHeader).toHaveText(
      expectedAddCommentHeader,
    );
    await addCommentView.addComment(addCommentData);

    //Assert
    await expect
      .soft(articlePage.alertPopup)
      .toHaveText(expectedCommentCreated);

    //Verify comment
    //Act
    const articleComment = articlePage.getArticleComment(addCommentData.body);

    await expect(articleComment.body).toHaveText(addCommentData.body);

    await articleComment.link.click();
    //Assert
    await expect(commentPage.commentBody).toHaveText(addCommentData.body);

    //Edit
    const editCommentData = prepareRandomComment();
    await commentPage.editButton.click();
    await editCommentView.updateComment(editCommentData);
    await expect(commentPage.commentBody).toHaveText(editCommentData.body);
    await expect(articlePage.alertPopup).toHaveText(
      expectedCommentUpdatedPopup,
    );

    await editCommentView.returnButton.click();
    const updatedArticleComment = articlePage.getArticleComment(
      editCommentData.body,
    );
    await expect(updatedArticleComment.body).toHaveText(editCommentData.body);
  });
});
