import { MainMenuComponent } from '@_src/components/main-menu.component';
import { BasePage } from '@_src/pages/base.page';
import { Locator, Page } from '@playwright/test';

interface ArticleComment {
  body: Locator;
  link: Locator;
}
export class ArticlePage extends BasePage {
  url = '/article.html';
  mainMenu: MainMenuComponent;
  articleTitle: Locator;
  articleBody: Locator;
  deleteArticleIcon: Locator;
  noResultData: Locator;
  addCommentButton: Locator;
  alertPopup: Locator;
  seeMoreLink: Locator;

  constructor(page: Page) {
    super(page);
    this.mainMenu = new MainMenuComponent(page);
    this.articleTitle = this.page.getByTestId('article-title');
    this.articleBody = this.page.getByTestId('article-body');
    this.deleteArticleIcon = this.page.getByTestId('delete');
    this.noResultData = this.page.getByTestId('no-results');
    this.addCommentButton = this.page.locator('#add-new');
    this.alertPopup = this.page.getByTestId('alert-popup');
    this.seeMoreLink = this.page.getByRole('link', { name: 'See More...' });
  }

  async deleteArticle(): Promise<void> {
    this.page.on('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.deleteArticleIcon.click();
  }
  getArticleComment(body: string): ArticleComment {
    const commentContainer = this.page
      .locator('.comment-container')
      .filter({ hasText: body });

    return {
      body: commentContainer.locator(':text("comment:") +span'),
      link: commentContainer.locator("[id^='gotoComment']"),
    };
  }
}
