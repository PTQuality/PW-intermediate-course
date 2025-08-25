import { prepareRandomArticle } from '@_src/factories/article.factory';
import { pageObjectTest } from '@_src/fixtures/page-object.fixture';
import { AddArticleModel } from '@_src/models/article.model';
import { ArticlePage } from '@_src/pages/article.page';

interface ArticleCreationContext {
  articleData: AddArticleModel;
  articlePage: ArticlePage;
}

interface ArticleFixtures {
  createRandomArticle: ArticleCreationContext;
  randomArticle: (
    articleData?: AddArticleModel,
  ) => Promise<ArticleCreationContext>;
}

export const articleTest = pageObjectTest.extend<ArticleFixtures>({
  createRandomArticle: async ({ addArticleView }, use) => {
    const articleData = prepareRandomArticle();
    const articlePage = await addArticleView.createArticle(articleData);

    await use({
      articleData,
      articlePage,
    });
  },
  randomArticle: async ({ addArticleView }, use) => {
    const create = async (
      articleData?: AddArticleModel,
    ): Promise<ArticleCreationContext> => {
      const finalArticleData = articleData ?? prepareRandomArticle();
      const articlePage = await addArticleView.createArticle(finalArticleData);
      return { articleData: finalArticleData, articlePage };
    };
    await use(create);
  },
});
