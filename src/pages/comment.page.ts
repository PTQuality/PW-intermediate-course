import { MainMenuComponent } from '@_src/components/main-menu.component';
import { ArticlePage } from '@_src/pages/article.page';
import { BasePage } from '@_src/pages/base.page';
import { EditCommentView } from '@_src/views/edit-comment.view';
import { Locator, Page } from '@playwright/test';

export class CommentPage extends BasePage {
  url = '/comment.html';
  mainMenu: MainMenuComponent;
  commentBody: Locator;
  editButton: Locator;
  returnLink: Locator;
  alertPopup: Locator;

  constructor(protected page: Page) {
    super(page);
    this.mainMenu = new MainMenuComponent(page);
    this.commentBody = this.page.getByTestId('comment-body');
    this.editButton = this.page.getByTestId('edit');
    this.returnLink = this.page.getByTestId('return');
    this.alertPopup = this.page.getByTestId('alert-popup');
  }

  async clickEditButton(): Promise<EditCommentView> {
    this.editButton.click();
    return new EditCommentView(this.page);
  }

  async clickReturnLink(): Promise<ArticlePage> {
    this.returnLink.click();
    return new ArticlePage(this.page);
  }
}
