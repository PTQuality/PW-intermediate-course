import { prepareRandomArticle } from '../../src/factories/article.factory';
import { prepareRandomComment } from '../../src/factories/comment.factory copy';
import { AddArticleModel } from '../../src/models/article.model';
import { AddCommentModel } from '../../src/models/comment.model';
import { ArticlePage } from '../../src/pages/article.page';
import { ArticlesPage } from '../../src/pages/articles.page';
import { CommentPage } from '../../src/pages/comment.page';
import { LoginPage } from '../../src/pages/login.page';
import { testUser1 } from '../../src/test-data/user.data';
import { AddArticleView } from '../../src/views/add-article.view';
import { AddCommentView } from '../../src/views/add-comment.view';
import { EditCommentView } from '../../src/views/edit-comment.view';
import { expect, test } from '@playwright/test';

test.describe('Comments lifecycle', () => {
  let loginPage: LoginPage;
  let articlesPage: ArticlesPage;
  let addArticleView: AddArticleView;
  let articleData: AddArticleModel;
  let articlePage: ArticlePage;
  let addCommentView: AddCommentView;
  let commentPage: CommentPage;
  let editCommentView: EditCommentView;
  let commentData: AddCommentModel;
  let editCommentData: AddCommentModel;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    articlesPage = new ArticlesPage(page);
    addArticleView = new AddArticleView(page);
    articlePage = new ArticlePage(page);
    addCommentView = new AddCommentView(page);
    commentPage = new CommentPage(page);
    editCommentView = new EditCommentView(page);

    await loginPage.goto();
    await loginPage.login(testUser1);
    await articlesPage.goto();
    articleData = prepareRandomArticle();
    await articlesPage.addArticleButton.click();
    await expect.soft(addArticleView.addNewHeader).toBeVisible();
    await addArticleView.createArticle(articleData);
  });

  test(
    'Complete comments lifecycle',
    { tag: ['@GAD-R05-01', '@GAD-R05-02', '@GAD-R05-03'] },
    async ({}) => {
      await test.step('Create new comment', async () => {
        //Arrange
        const expectedAddCommentHeader = 'Add New Comment';
        const expectedCommentCreated = 'Comment was created';
        commentData = prepareRandomComment();

        //Act
        await articlePage.addCommentButton.click();
        await expect
          .soft(addCommentView.addNewHeader)
          .toHaveText(expectedAddCommentHeader);
        await addCommentView.addComment(commentData);

        //Assert
        await expect(articlePage.alertPopup).toHaveText(expectedCommentCreated);
      });

      await test.step('Verify comment appears on article', async () => {
        //Arrange
        // Using commentData from previous step

        //Act
        const articleComment = articlePage.getArticleComment(commentData.body);

        //Assert
        await expect(articleComment.body).toHaveText(commentData.body);
      });

      await test.step('Access and edit comment', async () => {
        //Arrange
        const expectedCommentUpdatedPopup = 'Comment was updated';
        editCommentData = prepareRandomComment();

        //Act
        const articleComment = articlePage.getArticleComment(commentData.body);
        await articleComment.link.click();

        await expect.soft(commentPage.commentBody).toHaveText(commentData.body);

        await commentPage.editButton.click();
        await editCommentView.updateComment(editCommentData);

        //Assert
        await expect(commentPage.commentBody).toHaveText(editCommentData.body);
        await expect(articlePage.alertPopup).toHaveText(
          expectedCommentUpdatedPopup,
        );
      });

      await test.step('Verify updated comment on article', async () => {
        //Arrange
        // Using editCommentData from previous step

        //Act
        await editCommentView.returnButton.click();
        const updatedArticleComment = articlePage.getArticleComment(
          editCommentData.body,
        );

        //Assert
        await expect(updatedArticleComment.body).toHaveText(
          editCommentData.body,
        );
      });
      await test.step('create and verify second comment', async () => {
        //Arrange
        const secondCommentData = prepareRandomComment();

        //Act
        await articlePage.addCommentButton.click();

        await addCommentView.addComment(secondCommentData);

        //Assert
        const articleComment = articlePage.getArticleComment(
          secondCommentData.body,
        );

        //Assert
        await expect(articleComment.body).toHaveText(secondCommentData.body);
        await articleComment.link.click();
        await expect(commentPage.commentBody).toHaveText(
          secondCommentData.body,
        );
      });
    },
  );
});
