import { AddArticleModel } from '@_src/models/article.model';
import { Locator, Page } from '@playwright/test';

export class AddArticleView {
  titleInput: Locator;
  bodyText: Locator;
  saveButton: Locator;
  alertPopUp: Locator;
  addNewHeader: Locator;

  constructor(private page: Page) {
    this.titleInput = this.page.getByTestId('title-input');
    this.bodyText = this.page.getByTestId('body-text');
    this.saveButton = this.page.getByTestId('save');
    this.alertPopUp = this.page.getByTestId('alert-popup');
    this.addNewHeader = this.page.locator('body > header');
  }

  async createArticle(article: AddArticleModel): Promise<AddArticleView> {
    await this.titleInput.fill(article.title);
    await this.bodyText.fill(article.body);
    await this.saveButton.click();

    return new AddArticleView(this.page);
  }
}
