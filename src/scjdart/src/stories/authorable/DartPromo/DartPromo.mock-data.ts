import { PromoProps } from 'components/authorable/DartPromo/DartPromo';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: PromoProps = {
  rendering: {
    componentName: 'DartPromo',
  },
  params: {
    alignContent: 'Left',
    backgroundColor: 'BrandColor',
    DynamicPlaceholderId: '1',
    FieldNames: 'Default',
    GridParameters: 'col-12',
  },
  fields: {
    description: {
      value:
        'Freeze it. Bake it. Boil it. Microwave it. Ziploc® Endurables™ Large Silicone Pouches are designed to go directly from freezer, to oven, to table.',
    },
    headline: {
      value: 'Meet the Endurables™',
    },
    image: {
      value: {
        src: './fpo/components-authorable-DartPromo.png',
        alt: '',
        width: '756',
        height: '426',
      },
    },
    label: {
      id: 'f2c2b870-1371-444f-a8f3-32f624cdb866',
      url: '/Data/Labels/Product/Endurables',
      name: 'Endurables',
      displayName: 'Endurables',
      fields: {
        link: {
          value: {
            href: '#',
            title: 'Endurables™',
            text: 'Endurables™',
          },
        },
        title: {
          value: 'Endurables™',
        },
      },
    },
    primaryCTA: {
      value: {},
    },
    secondaryCTA: {
      value: {
        text: 'Shop Endurables™',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: 'Shop Endurables™',
        target: '',
        querystring: '',
        id: '{1463C6C1-3C6B-4013-952C-0D68DC0B157A}',
        href: 'http://dart-dev-vanilla.vercel.app/',
      },
    },
    video: {
      value: '',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
