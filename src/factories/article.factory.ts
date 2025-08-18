import { AddArticleModel } from '../models/article.model';
import { faker } from '@faker-js/faker/locale/en';

export function randomArticle(): AddArticleModel {
  const articleData: AddArticleModel = {
    title: faker.lorem.sentence({ min: 3, max: 8 }).slice(0, -1),
    body: faker.lorem.paragraphs({ min: 2, max: 5 }, '\n\n'),
  };

  return articleData;
}
