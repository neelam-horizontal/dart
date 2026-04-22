import { GenericCardProps } from 'components/authorable/GenericCard/GenericCard';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: GenericCardProps = {
  rendering: { componentName: 'GenericCard' },
  params: {
    RenderingIdentifier: 'generic-card',
  },
  fields: {
    disclaimerText: {
      value: '*Legal disclaimer lorem ipsum dolor',
    },
    genericCards: [
      {
        id: '5243bcf8-805a-4f0d-bc56-d6e856112280',
        url: '/Data/Image-Cards/Image-Card-Items/HomePage/Icon-Card-Item-1',
        name: 'Icon Card Item 1',
        displayName: 'Icon Card Item 1',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-GenericCard-image.png',
              alt: 'Image_Card_822_617',
              width: '822',
              height: '617',
            },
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
          secondaryCTA: {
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
          description: {
            value: 'Description lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          subtitle: {
            value:
              'Subheadline lorem ipsum dolor sit amet, consectetur adipiscing elit. Subheadline lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          title: {
            value: 'Headline lorem ipsum',
          },
        },
      },
      {
        id: '2cb8ec7e-9034-47a3-82ca-ac9fdc056ba3',
        url: '/Data/Image-Cards/Image-Card-Items/HomePage/Icon-Card-Item-2',
        name: 'Icon Card Item 2',
        displayName: 'Icon Card Item 2',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-GenericCard-image.png',
              alt: 'Image_Card_822_617',
              width: '822',
              height: '617',
            },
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
          secondaryCTA: {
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
          description: {
            value: 'Description lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          subtitle: {
            value: 'Subheadline lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          title: {
            value: 'Headline lorem ipsum 2',
          },
        },
      },
      {
        id: 'cff672fe-1927-4bbb-aead-22470f3e0212',
        url: '/Data/Image-Cards/Image-Card-Items/HomePage/Icon-Card-Item-3',
        name: 'Icon Card Item 3',
        displayName: 'Icon Card Item 3',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-GenericCard-image.png',
              alt: 'Image_Card_822_617',
              width: '822',
              height: '617',
            },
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
          secondaryCTA: {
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
          description: {
            value: 'Description lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          subtitle: {
            value: 'Subheadline lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          title: {
            value: 'Headline lorem ipsum 2',
          },
        },
      },
    ],
    title: {
      value: 'Home Image Card List',
    },
    description: {
      value: 'Lorem Ipsum',
    },
    primaryCTA: {
      value: {
        text: 'View All',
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
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
