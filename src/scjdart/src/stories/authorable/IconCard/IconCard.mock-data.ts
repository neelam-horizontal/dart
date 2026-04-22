import { IconCardListProps } from 'components/authorable/IconCard/IconCard';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: IconCardListProps = {
  params: {
    alignCTA: 'TopRight', // TopRight | BottomCenter
    alignIcon: 'TopLeft', // SideLeft | TopCenter | TopLeft
    grid: '4column', // 2column | 3column | 4column
    theme: 'Light',
  },
  fields: {
    disclaimerText: {
      value: '*Legal disclaimer lorem ipsum dolor',
    },
    iconCards: [
      {
        id: '009741aa-97c4-4896-af14-9cad65d23b2d',
        url: '/Data/Icon-Card/Icon-Card-Items/Icon-Card-Item-1',
        name: 'Icon Card Item 1',
        displayName: 'Icon Card Item 1',
        fields: {
          icon: {
            value: {
              src: './fpo/components-authorable-IconCard-icon-circle.svg',
              alt: 'Media Container',
            },
          },
          description: {
            value:
              'Body Tempore atque qui est minima. Recusandae ratione alias recusandae repellendus fuga.',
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
              id: '{EEC189D3-1393-4844-8DE0-1BBB66875517},',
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
              id: '{EEC189D3-1393-4844-8DE0-1BBB66875517},',
              href: '/',
            },
          },
          subtitle: {
            value: 'Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          title: {
            value: 'Icon Card Item 1',
          },
        },
      },
      {
        id: 'b371a5c7-35d6-4f0f-bb1a-a74a51ffef4a',
        url: '/Data/Icon-Card/Icon-Card-Items/Icon-Card-Item-2',
        name: 'Icon Card Item 2',
        displayName: 'Icon Card Item 2',
        fields: {
          icon: {
            value: {
              src: './fpo/components-authorable-IconCard-icon-glass.svg',
              alt: 'Media Container',
            },
          },
          description: {
            value:
              'Body Tempore atque qui est minima. Recusandae ratione alias recusandae repellendus fuga.',
          },
          primaryCTA: {
            value: {
              href: '',
            },
          },
          secondaryCTA: {
            value: {
              href: '',
            },
          },
          subtitle: {
            value: 'Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          title: {
            value: 'Icon Card Item 2',
          },
        },
      },
      {
        id: '28385d2b-2185-436f-b309-9083bd82ba57',
        url: '/Data/Icon-Card/Icon-Card-Items/Icon-Card-Item-3',
        name: 'Icon Card Item 3',
        displayName: 'Icon Card Item 3',
        fields: {
          icon: {
            value: {
              src: './fpo/components-authorable-IconCard-icon-heart.svg',
              alt: 'Media Container',
            },
          },
          description: {
            value:
              'Body Tempore atque qui est minima. Recusandae ratione alias recusandae repellendus fuga.',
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
              id: '{EEC189D3-1393-4844-8DE0-1BBB66875517},',
              href: '/',
            },
          },
          secondaryCTA: {
            value: {
              href: '',
            },
          },
          subtitle: {
            value: 'Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          title: {
            value: 'Icon Card Item 3',
          },
        },
      },
      {
        id: '045c54ca-5540-4daf-894d-02b6a3f7aa69',
        url: '/Data/Icon-Card/Icon-Card-Items/Icon-Card-Item-4',
        name: 'Icon Card Item 4',
        displayName: 'Icon Card Item 4',
        fields: {
          icon: {
            value: {
              src: './fpo/components-authorable-IconCard-icon.svg',
              alt: 'Media Container',
            },
          },
          description: {
            value:
              'Body Tempore atque qui est minima. Recusandae ratione alias recusandae repellendus fuga.',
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
              id: '{EEC189D3-1393-4844-8DE0-1BBB66875517},',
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
              id: '{EEC189D3-1393-4844-8DE0-1BBB66875517},',
              href: '/',
            },
          },
          subtitle: {
            value: 'Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          },
          title: {
            value: 'Icon Card Item 4',
          },
        },
      },
    ],
    description: {
      value:
        'Brief description text. Amet illo nemo quaerat delectus rerum corrupti laudantium accusantium.',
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
        id: '{EEC189D3-1393-4844-8DE0-1BBB66875517},',
        href: '/',
      },
    },
    title: {
      value: 'Home Icon Card List',
    },
  },
};

export const noData = {
  rnder: {},
  params: {
    alignCTA: 'TopRight',
    alignIcon: 'TopCenter',
  },
};

export default defaultData;
