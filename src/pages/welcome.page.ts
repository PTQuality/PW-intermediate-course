import { BasePage } from './base.page';
import { Page } from '@playwright/test';

export class WelcomePage extends BasePage {
  url = '/welcome';

  constructor(protected page: Page) {
    super(page);
  }
}
