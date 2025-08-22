import { Page } from '@playwright/test';

export class BasePage {
  url = '';
  constructor(protected page: Page) {}

  async goto(parameters = ''): Promise<void> {
    await this.page.goto(`${this.url}${parameters}`);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getTitle(): Promise<string> {
    await this.page.waitForFunction(() => document.title !== '');
    return this.page.title();
  }

  async waitForPageLoadURL(): Promise<void> {
    await this.page.waitForURL(this.url);
  }
}
