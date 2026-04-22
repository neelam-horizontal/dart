type ProductModel = {
  id: string;
  name: string;
  url: string;
  price: string;
  source_id?: string;
  author?: string;
  highlight?: HighlightModel;
};

type HighlightModel = {
  name?: Array<string>;
};

const getName = (article: ProductModel, key: 'name'): string => {
  if (
    article?.highlight &&
    article?.highlight?.[key] &&
    (article?.highlight?.[key] || []).length > 0
  ) {
    return (article.highlight[key] || []).join(' ');
  }
  return article[key] || '';
};

export default getName;
