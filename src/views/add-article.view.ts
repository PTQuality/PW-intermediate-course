import { AddArticleModel } from '../models/article.model';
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

  async createArticle(article: AddArticleModel): Promise<void> {
    await this.titleInput.fill(article.title);
    await this.bodyText.fill(article.body);
    await this.saveButton.click();
  }
}
