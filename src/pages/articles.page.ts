import { MainMenuComponent } from '@_src/components/main-menu.component';
import { ArticlePage } from '@_src/pages/article.page';
import { BasePage } from '@_src/pages/base.page';
import { AddArticleView } from '@_src/views/add-article.view';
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

  async gotoArticle(title: string): Promise<ArticlePage> {
    await this.page.getByText(title).click();
    return new ArticlePage(this.page);
  }

  async searchForArticle(searchTerm: string): Promise<ArticlesPage> {
    await this.searchInput.fill(searchTerm);
    await this.searchGoButton.click();
    return this;
  }
  async clickAddArticleButtonLogged(): Promise<AddArticleView> {
    this.addArticleButtonLogged.click();
    return new AddArticleView(this.page);
  }
}
