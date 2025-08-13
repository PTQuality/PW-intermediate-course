import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}
  url = '/';

  async goto(): Promise<void> {
    await this.page.goto(this.url);
  }

  async title(): Promise<string> {
    return this.page.title();
  }
}
