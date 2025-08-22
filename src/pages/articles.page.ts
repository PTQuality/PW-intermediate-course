import { MainMenuComponent } from '@_src/components/main-menu.component';
import { BasePage } from '@_src/pages/base.page';
import { Locator, Page } from '@playwright/test';

export class ArticlesPage extends BasePage {
  url = '/articles.html';
  mainMenu: MainMenuComponent;

  addArticleButtonLogged: Locator;
  searchInput: Locator;
  searchGoButton: Locator;
  noResultText: Locator;

  constructor(page: Page) {
    super(page);
    this.mainMenu = new MainMenuComponent(page);

    this.addArticleButtonLogged = this.page.getByRole('button', {
      name: 'Add Article',
    });
    this.searchInput = this.page.getByTestId('search-input');
    this.searchGoButton = this.page.getByTestId('search-button');
    this.noResultText = this.page.getByTestId('no-results');
  }

  async gotoArticle(title: string): Promise<void> {
    await this.page.getByText(title).click();
  }

  async searchForArticle(searchTerm: string): Promise<void> {
    await this.searchInput.fill(searchTerm);
    await this.searchGoButton.click();
  }
}
