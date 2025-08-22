import { MainMenuComponent } from '@_src/components/main-menu.component';
import { BasePage } from '@_src/pages/base.page';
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
}
