import { Locator, Page } from '@playwright/test';

export class AddCommentView {
  bodyInput: Locator;
  saveButton: Locator;
  addNewHeader: Locator;

  constructor(private page: Page) {
    this.addNewHeader = this.page.getByRole('heading', {
      name: 'Add New Comment',
    });
    this.bodyInput = this.page.locator('#body');
    this.saveButton = this.page.getByRole('button', { name: 'Save' });
  }

  async addComment(textToAdd: string): Promise<void> {
    await this.bodyInput.fill(textToAdd);
    await this.saveButton.click();
    // await this.alertPopup.click();
    // await this.commentText.click();
    // await this.seeMoreLink.click();
  }
}
