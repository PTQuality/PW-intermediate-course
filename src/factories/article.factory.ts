import { AddArticleModel } from '@_src/models/article.model';
import { faker } from '@faker-js/faker/locale/en';

export function prepareRandomArticle(titleLength?: number): AddArticleModel {
  const articleData: AddArticleModel = {
    title: faker.lorem.sentence({ min: 3, max: 8 }).slice(0, -1),
    body: faker.lorem.paragraphs({ min: 2, max: 5 }, '\n\n'),
  };

  if (titleLength) {
    articleData.title = faker.string.alpha(titleLength);
  }

  return articleData;
}
