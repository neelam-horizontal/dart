// Local
import { TopBarProps } from 'components/authorable/TopBar/TopBar';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: TopBarProps = {
  rendering: { componentName: 'TopBar' },
  params: {
    theme: 'Light',
    DynamicPlaceholderId: '1',
    FieldNames: 'Default',
  },
  fields: {
    icon: {
      value: {
        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/placeholder/placeholder-banner.svg?iar=0',
        alt: '',
      },
    },
    description: {
      value:
        'Body lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum.',
    },
    primaryCTA: {
      value: {
        text: 'Button',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: '',
        target: '',
        querystring: '',
        id: '{EEC189D3-1393-4844-8DE0-1BBB66875517}',
        href: '/',
      },
    },
    title: {
      value: 'Title ipsum dolor.',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
