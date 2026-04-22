import { ArticleCalloutProps } from 'components/authorable/ArticleCallout/ArticleCallout';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: ArticleCalloutProps = {
  rendering: { componentName: 'ArticleCallout' },
  params: {
    backgroundColor: 'BrandColor',
  },
  fields: {
    description: {
      value:
        'Lorem ipsum dolor sit amet consectetur. Consequat at morbi nunc nec tortor nunc. Aliquet sed eget scelerisque nec. Adipiscing elementum cras arcu egestas. Senectus ut integer elementum elit in aliquet.',
    },
    title: {
      value: 'Tips & Hints',
    },
  },
};

export const noData = {
  render: {},
  params: [],
};

export default defaultData;
