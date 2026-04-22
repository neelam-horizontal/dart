import { ArticleCardProps } from 'components/authorable/ArticleCard/ArticleCard';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: ArticleCardProps = {
  rendering: { componentName: 'ArticleCard' },
  params: {
    backgroundColor: 'BrandColor',
    alignCTA: 'TopRight',
    RenderingIdentifier: '',
  },
  fields: {
    articleCards: [
      {
        id: '9c86bbca-b551-4abe-9f26-f50ead0d21ca',
        url: '/Data/Article-Card/Article-Card-Item-Folder/Article-Card-Item-1',
        name: 'Article Card Item 1',
        displayName: 'Article Card Item 1',
        fields: {
          description: {
            value:
              'Description lorem ipsumDescription lorem ipsumDescription lorem ipsumDescription lorem ipsumDescription lorem ipsumDescription lorem ipsumDescription lorem ipsumDescription lorem ipsumDescription lorem ipsum',
          },
          headline: {
            value: 'Headline lorem ipsum',
          },
          image: {
            value: {
              src: 'https://dummyimage.com/604x340/000/fff',
              alt: '',
              width: '756',
              height: '426',
            },
          },
          label: {
            id: '44edf762-9027-4698-98b7-5824c04adb83',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Information/Ziploc/Labels/Product/Bags',
            name: 'Bags',
            displayName: 'Bags',
            fields: {
              link: {
                value: {
                  class: '',
                  id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                  querystring: '',
                  anchor: '',
                  target: '',
                  title: '',
                  linktype: 'internal',
                  text: 'Bags',
                  url: '/Dart/Ziploc/Home/Products/Bags QA',
                  href: '',
                },
              },
              title: {
                value: 'Bags',
              },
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
          subTitle: {
            value: 'Author Name 01/01/2023',
          },
        },
      },
      {
        id: 'e26edcf5-f5e5-44fd-a877-5401da1f7a33',
        url: '/Data/Article-Card/Article-Card-Item-Folder/Article-Card-Item-2',
        name: 'Article Card Item 2',
        displayName: 'Article Card Item 2',
        fields: {
          description: {
            value: 'Headline lorem ipsum',
          },
          headline: {
            value: 'Headline lorem ipsum',
          },
          image: {
            value: {
              src: 'https://dummyimage.com/604x340/000/fff',
              alt: '',
              width: '756',
              height: '426',
            },
          },
          label: {
            id: '44edf762-9027-4698-98b7-5824c04adb83',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Information/Ziploc/Labels/Product/Bags',
            name: 'Bags',
            displayName: 'Bags',
            fields: {
              link: {
                value: {
                  class: '',
                  id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                  querystring: '',
                  anchor: '',
                  target: '',
                  title: '',
                  linktype: 'internal',
                  text: 'Bags',
                  url: '/Dart/Ziploc/Home/Products/Bags QA',
                  href: '/Products/Bags-QA',
                },
              },
              title: {
                value: 'Bags',
              },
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
          subTitle: {
            value: 'Author Name 01/01/2023',
          },
        },
      },
      {
        id: 'ae3f9a48-14b6-4f12-8e93-22e3233d73a3',
        url: '/Data/Article-Card/Article-Card-Item-Folder/Article-Card-Item-3',
        name: 'Article Card Item 3',
        displayName: 'Article Card Item 3',
        fields: {
          description: {
            value: 'Headline lorem ipsum',
          },
          headline: {
            value: 'Headline lorem ipsum',
          },
          image: {
            value: {
              src: 'https://dummyimage.com/604x340/000/fff',
              alt: '',
              width: '756',
              height: '426',
            },
          },
          label: {
            id: '44edf762-9027-4698-98b7-5824c04adb83',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Information/Ziploc/Labels/Product/Bags',
            name: 'Bags',
            displayName: 'Bags',
            fields: {
              link: {
                value: {
                  class: '',
                  id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                  querystring: '',
                  anchor: '',
                  target: '',
                  title: '',
                  linktype: 'internal',
                  text: 'Bags',
                  url: '/Dart/Ziploc/Home/Products/Bags QA',
                  href: '/Products/Bags-QA',
                },
              },
              title: {
                value: 'Bags',
              },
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
          subTitle: {
            value: 'Author Name 01/01/2023',
          },
        },
      },
      {
        id: 'ff98641d-03f2-43b9-a888-7c47320a2b70',
        url: '/Data/Article-Card/Article-Card-Item-Folder/Article-Card-Item-4',
        name: 'Article Card Item 4',
        displayName: 'Article Card Item 4',
        fields: {
          description: {
            value: 'Headline lorem ipsum',
          },
          headline: {
            value: 'Headline lorem ipsum',
          },
          image: {
            value: {
              src: 'https://dummyimage.com/604x340/000/fff',
              alt: '',
              width: '756',
              height: '426',
            },
          },
          label: {
            id: '44edf762-9027-4698-98b7-5824c04adb83',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Information/Ziploc/Labels/Product/Bags',
            name: 'Bags',
            displayName: 'Bags',
            fields: {
              link: {
                value: {
                  class: '',
                  id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                  querystring: '',
                  anchor: '',
                  target: '',
                  title: '',
                  linktype: 'internal',
                  text: 'Bags',
                  url: '/Dart/Ziploc/Home/Products/Bags QA',
                  href: '/Products/Bags-QA',
                },
              },
              title: {
                value: 'Bags',
              },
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
          subTitle: {
            value: 'Author Name 01/01/2023',
          },
        },
      },
    ],
    title: {
      value: 'Article Card Listing',
    },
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
        id: '{EEC189D3-1393-4844-8DE0-1BBB66875517}',
        href: '/',
      },
    },
    enablePattern: {
      value: true,
    },
  },
};

export const noData = {
  render: {},
  params: [],
};

export default defaultData;
