import { ContactUsPromoProps } from 'components/authorable/ContactUsPromo/ContactUsPromo';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: ContactUsPromoProps = {
  rendering: { componentName: 'ContactUsPromo' },
  params: {
    alignContent: 'Left',
    backgroundColor: 'BrandColor',
    DynamicPlaceholderId: '3',
    FieldNames: 'Default',
  },
  fields: {
    secondaryCTA: {
      value: {
        text: 'Button',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: '',
        querystring: '',
        id: '{EEC189D3-1393-4844-8DE0-1BBB66875517}',
        href: '/',
      },
    },
    description: {
      value:
        'Dolores voluptas est est inventore quos ea laudantium ullam. Odit et animi ab quae libero veniam.',
    },
    primaryCTA: {
      value: {
        text: 'Contact Us',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: '',
        querystring: '',
        id: '{EEC189D3-1393-4844-8DE0-1BBB66875517}',
        href: '/',
      },
    },
    title: {
      value: 'Nisi impedit quia id deleniti',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
