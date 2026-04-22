import { HeadlineProps } from 'components/authorable/Headline/Headline';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: HeadlineProps = {
  rendering: { componentName: 'Headline' },
  params: {},
  fields: {
    headlineDescription: {
      value:
        'Brief description text. \r\nAmet illo nemo quaerat delectus rerum corrupti laudantium accusantium.',
    },
    headlineTitle: {
      value: 'Headline Page Title Datasource',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
