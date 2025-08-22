import { AddCommentModel } from '@_src/models/comment.model';
import { Locator, Page } from '@playwright/test';

export class EditCommentView {
  bodyInput: Locator;
  updateButton: Locator;
  returnButton: Locator;

  constructor(private page: Page) {
    this.bodyInput = this.page.getByTestId('body-input');
    this.updateButton = this.page.getByTestId('update-button');
    this.returnButton = this.page.getByTestId('return');
  }

  async updateComment(commentData: AddCommentModel): Promise<void> {
    await this.bodyInput.fill(commentData.body);
    await this.updateButton.click();
  }
}
