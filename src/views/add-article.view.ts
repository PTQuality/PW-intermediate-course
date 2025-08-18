import { Locator, Page } from '@playwright/test';

export class AddArticleView {
  titleInput: Locator;
  bodyText: Locator;
  saveButton: Locator;

  constructor(private page: Page) {
    this.titleInput = this.page.getByTestId('title-input');
    this.bodyText = this.page.getByTestId('body-text');
    this.saveButton = this.page.getByTestId('save');
  }
}
