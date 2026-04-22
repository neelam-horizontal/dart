// Local
import { PullQuoteProps } from 'components/authorable/PullQuote/PullQuote';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: PullQuoteProps = {
  rendering: { componentName: 'PullQuote' },
  params: {
    alignContent: 'Left',
    DynamicPlaceholderId: '1',
    FieldNames: 'Default',
  },
  fields: {
    pullQuoteSlides: [
      {
        id: 'a7cf7397-7568-4e88-852f-8130e9906995',
        url: '/Data/PullQuote/PullQuote-Slides-Folder/HomePage/PullQuote-Slide-1',
        name: 'PullQuote Slide 1',
        displayName: 'PullQuote Slide 1',
        fields: {
          author: {
            value: 'ABS',
          },
          authorTitle: {
            value: 'Test',
          },
          quoteDescription: {
            value:
              'Quia error aut quo harum quasi libero inventore. Libero aut accusantium eligendi neque et debitis nulla et. Necessitatibus deleniti itaque minus laudantium quis voluptas nisi. Earum et ea nobis rem praesentium.',
          },
          starRating: {
            id: '9c0f6a1b-0547-4114-8568-fb3d8f0a03c7',
            url: 'http://localhost/sitecore/login/sitecore/system/Modules/Dart/Star-Ratings/4-5',
            name: '4-5',
            displayName: '4.5',
            fields: {
              value: {
                value: '4.5',
              },
            },
          },
        },
      },
      {
        id: '346a54e8-b63e-45fa-a6f2-36e148ff52ce',
        url: '/Data/PullQuote/PullQuote-Slides-Folder/HomePage/PullQuote-Slide-2',
        name: 'PullQuote Slide 2',
        displayName: 'PullQuote Slide 2',
        fields: {
          author: {
            value: 'ABS2',
          },
          authorTitle: {
            value: 'Test2',
          },
          quoteDescription: {
            value: 'Inventore error doloribus quia enim voluptatem voluptas possimus ab.',
          },
          starRating: {
            id: '8c099efd-0d5e-4d7e-b7de-50724f2b8687',
            url: 'http://localhost/sitecore/login/sitecore/system/Modules/Dart/Star-Ratings/3',
            name: '3',
            displayName: '3',
            fields: {
              value: {
                value: '3',
              },
            },
          },
        },
      },
      {
        id: 'a88e2034-9162-4d91-b5ed-e1deb764565c',
        url: '/Data/PullQuote/PullQuote-Slides-Folder/HomePage/PullQuote-Slide-3',
        name: 'PullQuote Slide 3',
        displayName: 'PullQuote Slide 3',
        fields: {
          author: {
            value: 'ABS2',
          },
          authorTitle: {
            value: 'Test2',
          },
          quoteDescription: {
            value: 'Inventore error doloribus quia enim voluptatem voluptas possimus ab.',
          },
          starRating: {
            id: '8c099efd-0d5e-4d7e-b7de-50724f2b8687',
            url: 'http://localhost/sitecore/login/sitecore/system/Modules/Dart/Star-Ratings/3',
            name: '3',
            displayName: '3',
            fields: {
              value: {
                value: '3',
              },
            },
          },
        },
      },
      {
        id: '4f745b12-756b-405d-890a-8a2c7f3185c1',
        url: '/Data/PullQuote/PullQuote-Slides-Folder/HomePage/PullQuote-Slide-4',
        name: 'PullQuote Slide 4',
        displayName: 'PullQuote Slide 4',
        fields: {
          author: {
            value: 'ABS2',
          },
          authorTitle: {
            value: 'Test2',
          },
          quoteDescription: {
            value:
              'We hope you’ll visit to experience the Administration Building yourself! Tours of our global headquarters and Frank Lloyd Wright-designed campus are free and open to the public with advance reservations.',
          },
          starRating: {
            id: '8c099efd-0d5e-4d7e-b7de-50724f2b8687',
            url: 'http://localhost/sitecore/login/sitecore/system/Modules/Dart/Star-Ratings/3',
            name: '3',
            displayName: '3',
            fields: {
              value: {
                value: '3',
              },
            },
          },
        },
      },
    ],
    multiColorBar: {
      value: false,
    },
    enablePattern: {
      value: false,
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
