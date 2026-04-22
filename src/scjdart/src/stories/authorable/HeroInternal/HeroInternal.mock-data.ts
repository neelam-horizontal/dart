// Local
import { HeroInternalProps } from 'components/authorable/HeroInternal/HeroInternal';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: HeroInternalProps = {
  rendering: { componentName: 'HeroInternal' },
  params: {
    alignContent: 'Left',
    DynamicPlaceholderId: '1',
    FieldNames: 'Default',
  },
  fields: {
    title: {
      value: 'Title',
    },
    description: {
      value:
        'Brief description text. Amet illo nemo quaerat delectus rerum corrupti laudantium accusantium.',
    },
    primaryCTA: {
      value: {
        text: 'Call to action',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: '',
        target: '',
        querystring: '',
        id: '{230889E2-0D3B-41B3-AD4E-EA6B926B4855}',
        href: '/Products',
      },
    },
    enablePattern: {
      value: true,
    },
  },
};

export const noCtaData = {
  rendering: { componentName: 'HeroInternal' },
  params: {
    alignContent: 'Left',
    DynamicPlaceholderId: '1',
    FieldNames: 'Default',
  },
  fields: {
    title: {
      value: 'Title',
    },
    description: {
      value:
        'Brief description text. Amet illo nemo quaerat delectus rerum corrupti laudantium accusantium.',
    },
    enablePattern: {
      value: true,
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
