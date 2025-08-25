import { MainMenuComponent } from '@_src/components/main-menu.component';
import { BasePage } from '@_src/pages/base.page';
import { Page } from '@playwright/test';

export class CommentsPage extends BasePage {
  mainMenu: MainMenuComponent;
  url = '/comments.html';
  constructor(page: Page) {
    super(page);
    this.mainMenu = new MainMenuComponent(this.page);
  }
}
