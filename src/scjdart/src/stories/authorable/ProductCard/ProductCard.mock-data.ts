import { ProductCardProps } from 'components/authorable/ProductCard/ProductCard';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: ProductCardProps = {
  rendering: { componentName: 'ProductCard' },
  params: {
    GridParameters: 'col-12',
    FieldNames: 'Default',
    CacheClearingBehavior: 'Clear on publish',
    DynamicPlaceholderId: '2',
    isBadgeFullWidth: '1',
  },
  fields: {
    description: {
      value:
        'Brief description text. Amet illo nemo quaerat delectus rerum corrupti laudantium accusantium.',
    },
    disclaimerText: {
      value: '*Legal disclaimer lorem ipsum dolor',
    },
    productCards: [
      {
        id: '09b12470-5376-44f4-81cd-e5a0bad42e64',
        url: '/Data/Product-Card/Product-Card-Items/Home-Product-Card-Item/Product-Card-Item-1',
        name: 'Product Card Item 1',
        displayName: 'Product Card Item 1',
        fields: {
          productInformation: {
            id: '6a32c86d-5136-412a-9d69-382be0bfd732',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product',
            name: 'Freezer Bag Test Product',
            displayName: 'Freezer Bag Test Product',
            fields: {
              additionalDetails: {
                value:
                  '<strong>Dimensions: </strong>8.6” x 9” x 1.65” <strong>Pack Count: : </strong>1',
              },
              cta: {
                value: {
                  href: 'https://www.google.com',
                  text: 'Find retailer',
                  linktype: 'external',
                  url: 'https://www.google.com',
                  anchor: '',
                  target: '_blank',
                },
              },
              description: {
                value:
                  '<p>Voluptatem blanditiis suscipit. Et rerum aut. Recusandae voluptates assumenda dolor rerum itaque. Vero earum rerum qui reprehenderit qui velit voluptatem aut. Aliquam et eveniet.</p>\n<p>Distinctio autem quis rerum voluptate unde dignissimos inventore necessitatibus consequatur. Neque nisi fugiat et et sunt. Dolores distinctio architecto in. um in et distinctio dolore expedita nemo. Quo temporibus corporis recusandae maxime quas quo. Ea quia maiores adipisci nemo enim. Qui rerum enim debitis.</p>',
              },
              headline: {
                value: 'Freezer Bag',
              },
              label: {
                id: '44edf762-9027-4698-98b7-5824c04adb83',
                url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Labels/Product/Bags',
                name: 'Bags',
                displayName: 'Bags',
                fields: {
                  link: {
                    value: {
                      text: 'Bags',
                      anchor: '',
                      linktype: 'internal',
                      class: '',
                      title: '',
                      target: '',
                      querystring: '',
                      id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                      href: '/Products/Bags',
                    },
                  },
                  title: {
                    value: 'Bags',
                  },
                },
              },
              primaryImage: {
                value: {
                  src: './fpo/components-authorable-ProductCard-image.webp',
                  alt: '',
                  width: '631',
                  height: '474',
                },
              },
              ratingAndReview: {
                value: true,
              },
              secondaryImages: [
                {
                  id: '3a00d9a8-5414-413b-a027-89ffaad91f0a',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-1',
                  name: 'Secondary Image 1',
                  displayName: 'Secondary Image 1',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: 'a8b3858d-44aa-4914-abc4-5d84f19bc6e2',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Video',
                  name: 'Secondary Video',
                  displayName: 'Secondary Video',
                  fields: {
                    videoId: {
                      value: 'hWivRXUUi5U',
                    },
                    videoThumbnail: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/video-thumbnail.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '69b25831-7084-4418-9a7c-2ffa7ef33cf8',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-2',
                  name: 'Secondary Image 2',
                  displayName: 'Secondary Image 2',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '756803cf-7197-4bf7-a1d3-4a5010fef21b',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-3',
                  name: 'Secondary Image 3',
                  displayName: 'Secondary Image 3',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '4e86756f-7e31-467e-a3d6-84274bcc38b0',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-4',
                  name: 'Secondary Image 4',
                  displayName: 'Secondary Image 4',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '3c5f20d8-0315-4254-9a3f-619b1c23cc01',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-5',
                  name: 'Secondary Image 5',
                  displayName: 'Secondary Image 5',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '0f35ac44-f3e0-44f8-a9fd-c322bba7317d',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-6',
                  name: 'Secondary Image 6',
                  displayName: 'Secondary Image 6',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '09504a23-4e74-4596-ab62-11ae9dffea91',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-7',
                  name: 'Secondary Image 7',
                  displayName: 'Secondary Image 7',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '75d23d19-9574-4c7d-864a-a4307f8777ec',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-8',
                  name: 'Secondary Image 8',
                  displayName: 'Secondary Image 8',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
              ],
              socialShare: {
                value: true,
              },
            },
          },
          whatsInside: {
            value: false,
          },
          badge: {
            id: 'be914862-c0f9-4f4f-a07d-438074e8e8cb',
            url: '/Data/Product-Badges/New',
            name: 'New',
            displayName: 'New',
            fields: {
              badgeTitle: {
                value: 'New',
              },
            },
          },
          ctaLink: {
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
        },
      },
      {
        id: '75a760bb-034f-4f26-86f5-956462f70d6e',
        url: '/Data/Product-Card/Product-Card-Items/Home-Product-Card-Item/Product-Card-Item-2',
        name: 'Product Card Item 2',
        displayName: 'Product Card Item 2',
        fields: {
          productInformation: {
            id: '6a32c86d-5136-412a-9d69-382be0bfd732',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product',
            name: 'Freezer Bag Test Product',
            displayName: 'Freezer Bag Test Product',
            fields: {
              additionalDetails: {
                value:
                  '<strong>Dimensions: </strong>8.6” x 9” x 1.65” <strong>Pack Count: : </strong>1',
              },
              cta: {
                value: {
                  href: 'https://www.google.com',
                  text: 'Find retailer',
                  linktype: 'external',
                  url: 'https://www.google.com',
                  anchor: '',
                  target: '_blank',
                },
              },
              description: {
                value:
                  '<p>Voluptatem blanditiis suscipit. Et rerum aut. Recusandae voluptates assumenda dolor rerum itaque. Vero earum rerum qui reprehenderit qui velit voluptatem aut. Aliquam et eveniet.</p>\n<p>Distinctio autem quis rerum voluptate unde dignissimos inventore necessitatibus consequatur. Neque nisi fugiat et et sunt. Dolores distinctio architecto in. um in et distinctio dolore expedita nemo. Quo temporibus corporis recusandae maxime quas quo. Ea quia maiores adipisci nemo enim. Qui rerum enim debitis.</p>',
              },
              headline: {
                value: 'Freezer Bag',
              },
              label: {
                id: '44edf762-9027-4698-98b7-5824c04adb83',
                url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Labels/Product/Bags',
                name: 'Bags',
                displayName: 'Bags',
                fields: {
                  link: {
                    value: {
                      text: 'Bags',
                      anchor: '',
                      linktype: 'internal',
                      class: '',
                      title: '',
                      target: '',
                      querystring: '',
                      id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                      href: '/Products/Bags',
                    },
                  },
                  title: {
                    value: 'Bags',
                  },
                },
              },
              primaryImage: {
                value: {
                  src: './fpo/components-authorable-ProductCard-image.webp',
                  alt: '',
                  width: '631',
                  height: '474',
                },
              },
              ratingAndReview: {
                value: true,
              },
              secondaryImages: [
                {
                  id: '3a00d9a8-5414-413b-a027-89ffaad91f0a',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-1',
                  name: 'Secondary Image 1',
                  displayName: 'Secondary Image 1',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: 'a8b3858d-44aa-4914-abc4-5d84f19bc6e2',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Video',
                  name: 'Secondary Video',
                  displayName: 'Secondary Video',
                  fields: {
                    videoId: {
                      value: 'hWivRXUUi5U',
                    },
                    videoThumbnail: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/video-thumbnail.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '69b25831-7084-4418-9a7c-2ffa7ef33cf8',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-2',
                  name: 'Secondary Image 2',
                  displayName: 'Secondary Image 2',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '756803cf-7197-4bf7-a1d3-4a5010fef21b',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-3',
                  name: 'Secondary Image 3',
                  displayName: 'Secondary Image 3',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '4e86756f-7e31-467e-a3d6-84274bcc38b0',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-4',
                  name: 'Secondary Image 4',
                  displayName: 'Secondary Image 4',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '3c5f20d8-0315-4254-9a3f-619b1c23cc01',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-5',
                  name: 'Secondary Image 5',
                  displayName: 'Secondary Image 5',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '0f35ac44-f3e0-44f8-a9fd-c322bba7317d',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-6',
                  name: 'Secondary Image 6',
                  displayName: 'Secondary Image 6',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '09504a23-4e74-4596-ab62-11ae9dffea91',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-7',
                  name: 'Secondary Image 7',
                  displayName: 'Secondary Image 7',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '75d23d19-9574-4c7d-864a-a4307f8777ec',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-8',
                  name: 'Secondary Image 8',
                  displayName: 'Secondary Image 8',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
              ],
              socialShare: {
                value: true,
              },
            },
          },
          whatsInside: {
            value: true,
          },
          badge: {
            id: '6850b886-dfaa-4765-9daf-8d148a9a5304',
            url: '/Data/Product-Badges/Featured',
            name: 'Featured',
            displayName: 'Featured',
            fields: {
              badgeTitle: {
                value: 'Featured',
              },
            },
          },
          ctaLink: {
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
        },
      },
      {
        id: '75a760bb-034f-4f26-86f5-956462f70d6e',
        url: '/Data/Product-Card/Product-Card-Items/Home-Product-Card-Item/Product-Card-Item-2',
        name: 'Product Card Item 2',
        displayName: 'Product Card Item 2',
        fields: {
          productInformation: {
            id: '6a32c86d-5136-412a-9d69-382be0bfd732',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product',
            name: 'Freezer Bag Test Product',
            displayName: 'Freezer Bag Test Product',
            fields: {
              additionalDetails: {
                value:
                  '<strong>Dimensions: </strong>8.6” x 9” x 1.65” <strong>Pack Count: : </strong>1',
              },
              cta: {
                value: {
                  href: 'https://www.google.com',
                  text: 'Find retailer',
                  linktype: 'external',
                  url: 'https://www.google.com',
                  anchor: '',
                  target: '_blank',
                },
              },
              description: {
                value:
                  '<p>Voluptatem blanditiis suscipit. Et rerum aut. Recusandae voluptates assumenda dolor rerum itaque. Vero earum rerum qui reprehenderit qui velit voluptatem aut. Aliquam et eveniet.</p>\n<p>Distinctio autem quis rerum voluptate unde dignissimos inventore necessitatibus consequatur. Neque nisi fugiat et et sunt. Dolores distinctio architecto in. um in et distinctio dolore expedita nemo. Quo temporibus corporis recusandae maxime quas quo. Ea quia maiores adipisci nemo enim. Qui rerum enim debitis.</p>',
              },
              headline: {
                value: 'Freezer Bag',
              },
              label: {
                id: '44edf762-9027-4698-98b7-5824c04adb83',
                url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Labels/Product/Bags',
                name: 'Bags',
                displayName: 'Bags',
                fields: {
                  link: {
                    value: {
                      text: 'Bags',
                      anchor: '',
                      linktype: 'internal',
                      class: '',
                      title: '',
                      target: '',
                      querystring: '',
                      id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                      href: '/Products/Bags',
                    },
                  },
                  title: {
                    value: 'Bags',
                  },
                },
              },
              primaryImage: {
                value: {
                  src: './fpo/components-authorable-ProductCard-image.webp',
                  alt: '',
                  width: '631',
                  height: '474',
                },
              },
              ratingAndReview: {
                value: true,
              },
              secondaryImages: [
                {
                  id: '3a00d9a8-5414-413b-a027-89ffaad91f0a',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-1',
                  name: 'Secondary Image 1',
                  displayName: 'Secondary Image 1',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: 'a8b3858d-44aa-4914-abc4-5d84f19bc6e2',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Video',
                  name: 'Secondary Video',
                  displayName: 'Secondary Video',
                  fields: {
                    videoId: {
                      value: 'hWivRXUUi5U',
                    },
                    videoThumbnail: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/video-thumbnail.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '69b25831-7084-4418-9a7c-2ffa7ef33cf8',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-2',
                  name: 'Secondary Image 2',
                  displayName: 'Secondary Image 2',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '756803cf-7197-4bf7-a1d3-4a5010fef21b',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-3',
                  name: 'Secondary Image 3',
                  displayName: 'Secondary Image 3',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '4e86756f-7e31-467e-a3d6-84274bcc38b0',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-4',
                  name: 'Secondary Image 4',
                  displayName: 'Secondary Image 4',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '3c5f20d8-0315-4254-9a3f-619b1c23cc01',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-5',
                  name: 'Secondary Image 5',
                  displayName: 'Secondary Image 5',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '0f35ac44-f3e0-44f8-a9fd-c322bba7317d',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-6',
                  name: 'Secondary Image 6',
                  displayName: 'Secondary Image 6',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '09504a23-4e74-4596-ab62-11ae9dffea91',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-7',
                  name: 'Secondary Image 7',
                  displayName: 'Secondary Image 7',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '75d23d19-9574-4c7d-864a-a4307f8777ec',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-8',
                  name: 'Secondary Image 8',
                  displayName: 'Secondary Image 8',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
              ],
              socialShare: {
                value: true,
              },
            },
          },
          whatsInside: {
            value: true,
          },
          badge: {
            id: '6850b886-dfaa-4765-9daf-8d148a9a5304',
            url: '/Data/Product-Badges/Featured',
            name: 'Featured',
            displayName: 'Featured',
            fields: {
              badgeTitle: {
                value: 'Featured',
              },
            },
          },
          ctaLink: {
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
        },
      },
      {
        id: '75a760bb-034f-4f26-86f5-956462f70d6e',
        url: '/Data/Product-Card/Product-Card-Items/Home-Product-Card-Item/Product-Card-Item-2',
        name: 'Product Card Item 2',
        displayName: 'Product Card Item 2',
        fields: {
          productInformation: {
            id: '6a32c86d-5136-412a-9d69-382be0bfd732',
            url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product',
            name: 'Freezer Bag Test Product',
            displayName: 'Freezer Bag Test Product',
            fields: {
              additionalDetails: {
                value:
                  '<strong>Dimensions: </strong>8.6” x 9” x 1.65” <strong>Pack Count: : </strong>1',
              },
              cta: {
                value: {
                  href: 'https://www.google.com',
                  text: 'Find retailer',
                  linktype: 'external',
                  url: 'https://www.google.com',
                  anchor: '',
                  target: '_blank',
                },
              },
              description: {
                value:
                  '<p>Voluptatem blanditiis suscipit. Et rerum aut. Recusandae voluptates assumenda dolor rerum itaque. Vero earum rerum qui reprehenderit qui velit voluptatem aut. Aliquam et eveniet.</p>\n<p>Distinctio autem quis rerum voluptate unde dignissimos inventore necessitatibus consequatur. Neque nisi fugiat et et sunt. Dolores distinctio architecto in. um in et distinctio dolore expedita nemo. Quo temporibus corporis recusandae maxime quas quo. Ea quia maiores adipisci nemo enim. Qui rerum enim debitis.</p>',
              },
              headline: {
                value: 'Freezer Bag',
              },
              label: {
                id: '44edf762-9027-4698-98b7-5824c04adb83',
                url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Labels/Product/Bags',
                name: 'Bags',
                displayName: 'Bags',
                fields: {
                  link: {
                    value: {
                      text: 'Bags',
                      anchor: '',
                      linktype: 'internal',
                      class: '',
                      title: '',
                      target: '',
                      querystring: '',
                      id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                      href: '/Products/Bags',
                    },
                  },
                  title: {
                    value: 'Bags',
                  },
                },
              },
              primaryImage: {
                value: {
                  src: './fpo/components-authorable-ProductCard-image.webp',
                  alt: '',
                  width: '631',
                  height: '474',
                },
              },
              ratingAndReview: {
                value: true,
              },
              secondaryImages: [
                {
                  id: '3a00d9a8-5414-413b-a027-89ffaad91f0a',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-1',
                  name: 'Secondary Image 1',
                  displayName: 'Secondary Image 1',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: 'a8b3858d-44aa-4914-abc4-5d84f19bc6e2',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Video',
                  name: 'Secondary Video',
                  displayName: 'Secondary Video',
                  fields: {
                    videoId: {
                      value: 'hWivRXUUi5U',
                    },
                    videoThumbnail: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/video-thumbnail.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '69b25831-7084-4418-9a7c-2ffa7ef33cf8',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-2',
                  name: 'Secondary Image 2',
                  displayName: 'Secondary Image 2',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '756803cf-7197-4bf7-a1d3-4a5010fef21b',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-3',
                  name: 'Secondary Image 3',
                  displayName: 'Secondary Image 3',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '4e86756f-7e31-467e-a3d6-84274bcc38b0',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-4',
                  name: 'Secondary Image 4',
                  displayName: 'Secondary Image 4',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '3c5f20d8-0315-4254-9a3f-619b1c23cc01',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-5',
                  name: 'Secondary Image 5',
                  displayName: 'Secondary Image 5',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '0f35ac44-f3e0-44f8-a9fd-c322bba7317d',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-6',
                  name: 'Secondary Image 6',
                  displayName: 'Secondary Image 6',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '09504a23-4e74-4596-ab62-11ae9dffea91',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-7',
                  name: 'Secondary Image 7',
                  displayName: 'Secondary Image 7',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
                {
                  id: '75d23d19-9574-4c7d-864a-a4307f8777ec',
                  url: 'https://dart-dev-shared.vercel.app/Data/Product-Informations/Ziploc/Bags/Freezer-Bag-Test-Product/Secondary-Image-8',
                  name: 'Secondary Image 8',
                  displayName: 'Secondary Image 8',
                  fields: {
                    image: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/product-information/fixed-aspect-ratio-spacer.png?h=474&iar=0&w=631',
                        alt: '',
                        width: '631',
                        height: '474',
                      },
                    },
                  },
                },
              ],
              socialShare: {
                value: true,
              },
            },
          },
          whatsInside: {
            value: true,
          },
          badge: {
            id: '6850b886-dfaa-4765-9daf-8d148a9a5304',
            url: '/Data/Product-Badges/Featured',
            name: 'Featured',
            displayName: 'Featured',
            fields: {
              badgeTitle: {
                value: 'Featured',
              },
            },
          },
          ctaLink: {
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
        },
      },
    ],
    primaryCTA: {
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
    title: {
      value: 'Title',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
