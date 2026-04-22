import { LayoutServiceData } from '@sitecore-jss/sitecore-jss-nextjs';

const defaultData: LayoutServiceData = {
  sitecore: {
    context: {
      youTubeURL: {
        youTubeURL: 'https://www.youtube-nocookie.com/',
      },
      shareList: [
        {
          shareDomain: 'http://www.facebook.com',
          shareIcon: './assets/social-icons/facebook.svg',
          displayText: 'Facebook',
          clickedText: '',
        },
        {
          shareDomain: 'http://www.pinterest.com',
          shareIcon: './assets/social-icons/pinterest.svg',
          displayText: 'Pinterest',
          clickedText: '',
        },
        {
          shareDomain: 'http://www.twitter.com',
          shareIcon: './assets/social-icons/x.svg',
          displayText: 'Twitter',
          clickedText: '',
        },
        {
          shareDomain: '',
          shareIcon: './assets/social-icons/email.svg',
          displayText: 'Email',
          clickedText: '',
        },
        {
          shareDomain: '',
          shareIcon: './assets/social-icons/print.svg',
          displayText: 'Print',
          clickedText: '',
        },
        {
          shareDomain: '',
          shareIcon: './assets/social-icons/link.svg',
          displayText: 'Copy Link',
          clickedText: 'Link Copied',
        },
      ],
      route: {
        name: 'ProductDetail1',
        displayName: 'ProductDetail1',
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
                  title: {
                    value: 'Bags',
                  },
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
                },
              },
              primaryImage: {
                value: {
                  src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
                        src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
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
          badge: {
            id: 'd206cea6-cd1f-4b2b-b7bb-c4743b04fab7',
            url: '/Data/Product-Badges/Top-Rated',
            name: 'Top Rated',
            displayName: 'Top Rated',
            fields: {
              badgeTitle: {
                value: 'Top Rated',
              },
            },
          },
          breadcrumbTitle: {
            value: 'ProductDetail1',
          },
          browserTitle: {
            value: 'ProductDetail1',
          },
          metaDescription: {
            value: 'Lorem Ipsum',
          },
          metaImage: {
            value: {},
          },
          metaKeywords: {
            value: '',
          },
          metaTitle: {
            value: 'ProductDetail1',
          },
          canonicalUrl: {
            value: 'https://ziploc.com/Dev/ProductDetail1',
          },
          ogTitle: {
            value: 'ProductDetail1',
          },
          ogDescription: {
            value: 'Lorem Ipsum',
          },
          ogImage: {
            value: {
              src: './fpo/components-authorable-ProductInformation-primaryImage.svg',
              alt: '',
              width: '631',
              height: '474',
            },
          },
          robotsText: [],
          headlineDescription: {
            value: '',
          },
          headlineTitle: {
            value: '',
          },
          hideFromSearch: {
            value: false,
          },
          pageType: {
            value: 'Product',
          },
          'Page Design': null,
        },
        databaseName: 'master',
        deviceId: 'fe5d7fdf-89c0-4d99-9aa3-b5fbd009c9f3',
        itemId: '8352963f-d28a-41d6-8b04-cc1e14b4ed26',
        itemLanguage: 'en',
        itemVersion: 1,
        layoutId: '96e5f4ba-a2cf-4a4c-a4e7-64da88226362',
        templateId: 'e3396219-cdfa-4f7b-b6e8-08ec87ed410b',
        templateName: 'Product Detail Page',
        placeholders: {
          'dart-header': [
            {
              uid: '710f88bb-f473-4ccd-821e-4b82cb868038',
              componentName: 'PartialDesignDynamicPlaceholder',
              dataSource: '',
              params: {
                sid: '{1B70A05F-2104-4692-8C15-A689958AA4AC}',
                ph: 'dart-header',
                sig: 'sxa-header',
              },
              placeholders: {
                'sxa-header': [
                  {
                    uid: '5389bd4b-ced4-4e88-8c51-2d770a85d40f',
                    componentName: 'Header',
                    dataSource: '{70797BCB-8B82-4F5C-B476-276249956292}',
                    params: {
                      DynamicPlaceholderId: '2',
                      FieldNames: 'Default',
                    },
                    fields: {
                      mainNavigations: [
                        {
                          id: 'db8727cc-fd82-4804-868c-1e333812596e',
                          url: '/Data/Header/Header/Products',
                          name: 'Products',
                          displayName: 'Products',
                          fields: {
                            isDropdown: {
                              value: false,
                            },
                            navigationLink: {
                              value: {
                                text: 'Products',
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
                            navigationTitle: {
                              value: 'Products',
                            },
                            secondaryNavigations: [
                              {
                                id: '3c0f4490-f1d5-485b-9f12-039982d043c9',
                                url: '/Data/Header/Header/Products/Bags',
                                name: 'Bags',
                                displayName: 'Bags',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Bags',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                                      href: '/Products/Bags-QA',
                                    },
                                  },
                                  navigations: [
                                    {
                                      id: '1aec8fc2-e414-4526-a278-a4119a8a7d70',
                                      url: '/Data/Header/Header/Products/Bags/Freezer',
                                      name: 'Freezer',
                                      displayName: 'Freezer',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Freezer',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{CCB84ED7-5374-4448-BE5B-2064C2496258}',
                                            href: '/Products/Bags-QA/Freezer',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Freezer',
                                        },
                                      },
                                    },
                                    {
                                      id: '5fdb20d5-d3ef-4378-bce2-ea565c70d0c9',
                                      url: '/Data/Header/Header/Products/Bags/Storage',
                                      name: 'Storage',
                                      displayName: 'Storage',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Storage',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{9E85A368-DE65-4BD0-9A80-FBCEEF053D01}',
                                            href: '/Products/Bags-QA/Storage',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Storage',
                                        },
                                      },
                                    },
                                    {
                                      id: '222a650a-2f1a-4f93-a687-8c69143ffa42',
                                      url: '/Data/Header/Header/Products/Bags/Sandwich-and-Snack',
                                      name: 'Sandwich and Snack',
                                      displayName: 'Sandwich and Snack',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Sandwich and Snack',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{022A1AFB-167A-4638-85F7-C0A4099EC0A7}',
                                            href: '/Products/Bags-QA/Sandwich-and-Snack',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Sandwich and Snack',
                                        },
                                      },
                                    },
                                    {
                                      id: 'd3a664c6-7ed4-47c1-ad4b-8fac7948152c',
                                      url: '/Data/Header/Header/Products/Bags/Slider',
                                      name: 'Slider',
                                      displayName: 'Slider',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Slider',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{CF60652C-42CA-4921-B661-02C991AD69B5}',
                                            href: '/Products/Bags-QA/Slider',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Slider',
                                        },
                                      },
                                    },
                                    {
                                      id: '84f429eb-aef5-40ee-94df-d2e756b99a59',
                                      url: '/Data/Header/Header/Products/Bags/Specialty',
                                      name: 'Specialty',
                                      displayName: 'Specialty',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Specialty',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{97E686AC-D74D-42C1-8E34-245E8D0DB9B5}',
                                            href: '/Products/Bags-QA/Specialty',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Specialty',
                                        },
                                      },
                                    },
                                    {
                                      id: '4f5acdd9-76eb-46e3-b5d4-b9eb8da99cd2',
                                      url: '/Data/Header/Header/Products/Bags/View-All',
                                      name: 'View All',
                                      displayName: 'View All',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'View All',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                                            href: '/Products/Bags-QA',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'View All',
                                        },
                                      },
                                    },
                                  ],
                                  navigationTitle: {
                                    value: 'Bags',
                                  },
                                },
                              },
                              {
                                id: 'e55ceab4-48c4-407a-8716-44d361e42c2c',
                                url: '/Data/Header/Header/Products/Endurables-TM',
                                name: 'Endurables TM',
                                displayName: 'Endurables TM',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Endurables',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{A2B7717E-EEC2-40FF-B31F-A106785B3EE2}',
                                      href: '/Products/Endurables',
                                    },
                                  },
                                  navigations: [
                                    {
                                      id: 'fc7f1abc-a6dc-4364-9873-35f2584773fd',
                                      url: '/Data/Header/Header/Products/Endurables-TM/Pouches',
                                      name: 'Pouches',
                                      displayName: 'Pouches',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Pouches',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{AE688029-CAD4-4631-B8EC-82CEF174E721}',
                                            href: '/Products/Endurables/Pouches',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Pouches',
                                        },
                                      },
                                    },
                                    {
                                      id: 'a59169bf-598e-47dc-afa4-6fbd977c8710',
                                      url: '/Data/Header/Header/Products/Endurables-TM/Containers',
                                      name: 'Containers',
                                      displayName: 'Containers',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Containers',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{2B09078C-58C4-43BF-BBF4-4C3F1032A020}',
                                            href: '/Products/Endurables/Containers',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Containers',
                                        },
                                      },
                                    },
                                    {
                                      id: '39bd9dc6-f7ce-4164-ba21-37ee11dc656b',
                                      url: '/Data/Header/Header/Products/Endurables-TM/View-All',
                                      name: 'View All',
                                      displayName: 'View All',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'View All',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{A2B7717E-EEC2-40FF-B31F-A106785B3EE2}',
                                            href: '/Products/Endurables',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'View All',
                                        },
                                      },
                                    },
                                  ],
                                  navigationTitle: {
                                    value: 'Endurables TM',
                                  },
                                },
                              },
                            ],
                            featuredLinks: [
                              {
                                id: '5528c847-a993-4987-98d7-efacd551e882',
                                url: '/Data/Header/Header/Products/Product-Featured-Links/Accessory-Bags',
                                name: 'Accessory Bags',
                                displayName: 'Accessory Bags',
                                fields: {
                                  rawHtml: {
                                    value: '',
                                  },
                                  ctaLink: {
                                    value: {
                                      text: 'Accessory Bags',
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
                              },
                              {
                                id: '2c4d5e47-d53f-46ac-8ec6-f30d32233341',
                                url: '/Data/Header/Header/Products/Product-Featured-Links/Holiday',
                                name: 'Holiday',
                                displayName: 'Holiday',
                                fields: {
                                  rawHtml: {
                                    value: '',
                                  },
                                  ctaLink: {
                                    value: {
                                      text: 'Holiday',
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
                              },
                              {
                                id: 'e9b0be50-704d-4ff8-bcb7-89d94ecb6cd0',
                                url: '/Data/Header/Header/Products/Product-Featured-Links/View-All',
                                name: 'View All',
                                displayName: 'View All',
                                fields: {
                                  rawHtml: {
                                    value: '',
                                  },
                                  ctaLink: {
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
                              },
                            ],
                            featuredTitle: {
                              value: 'Limited Edition',
                            },
                            featuredImage: {
                              value: {
                                src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/header/media/featured-article.jpeg?h=214&iar=0&w=380',
                                alt: 'Featured Article',
                                width: '380',
                                height: '214',
                              },
                            },
                            featuredImageLink: {
                              value: {
                                text: '',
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
                        },
                        {
                          id: '63750127-50c0-434e-8ddb-5030722f4c29',
                          url: '/Data/Header/Header/Recipes',
                          name: 'Recipes',
                          displayName: 'Recipes',
                          fields: {
                            isDropdown: {
                              value: false,
                            },
                            navigationLink: {
                              value: {
                                text: 'Recipes',
                                anchor: '',
                                linktype: 'internal',
                                class: '',
                                title: '',
                                target: '',
                                querystring: '',
                                id: '{C903ADBA-4FB9-467C-8026-70CD44D63351}',
                                href: '/Recipes',
                              },
                            },
                            navigationTitle: {
                              value: 'Recipes',
                            },
                            secondaryNavigations: [
                              {
                                id: '867863b1-6e1c-47ef-a020-2f2098d2dfd6',
                                url: '/Data/Header/Header/Recipes/Endurables',
                                name: 'Endurables',
                                displayName: 'Endurables',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Endurables',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{C4EAB6DE-64D4-4B00-B6FE-D06555792733}',
                                      href: '/Recipes/Endurables',
                                    },
                                  },
                                  navigations: [
                                    {
                                      id: '2ffd0f34-9df4-4d4a-95bb-333fc5da0b29',
                                      url: '/Data/Header/Header/Recipes/Endurables/100-Ways-to-Use-Endurable',
                                      name: '100 Ways to Use Endurable',
                                      displayName: '100 Ways to Use Endurable',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: '100+ Ways to Use Endurable',
                                            anchor: '',
                                            linktype: 'internal',
                                            class: '',
                                            title: '',
                                            target: '',
                                            querystring: '',
                                            id: '{3B079152-93FC-4082-81E9-66F66C2E16B6}',
                                            href: '/Recipes/Endurables/100-Ways-to-Use-Endurable',
                                          },
                                        },
                                        navigationTitle: {
                                          value: '100+ Ways to Use Endurable',
                                        },
                                      },
                                    },
                                  ],
                                  navigationTitle: {
                                    value: 'Endurables',
                                  },
                                },
                              },
                              {
                                id: '9cad3b2e-7c2d-4387-9e63-9a04a2378dd2',
                                url: '/Data/Header/Header/Recipes/Breakfast',
                                name: 'Breakfast',
                                displayName: 'Breakfast',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Breakfast',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{82076F55-FB62-4C3F-968E-3CEB908C733A}',
                                      href: '/Recipes/Breakfast',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Breakfast',
                                  },
                                },
                              },
                              {
                                id: 'bb43f2dc-6929-4d98-aba2-2e635c98e287',
                                url: '/Data/Header/Header/Recipes/Lunch',
                                name: 'Lunch',
                                displayName: 'Lunch',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Lunch',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{2D00DC00-14F8-462F-8D6A-D7C1F98FFA2C}',
                                      href: '/Recipes/Lunch',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Lunch',
                                  },
                                },
                              },
                              {
                                id: '0ff99dfa-3cd2-4a1c-8199-8101b1ce18c3',
                                url: '/Data/Header/Header/Recipes/Dinner',
                                name: 'Dinner',
                                displayName: 'Dinner',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Dinner',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{7E6B807C-6438-4FEB-98B7-5104955EE37F}',
                                      href: '/Recipes/Dinner',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Dinner',
                                  },
                                },
                              },
                              {
                                id: '951e712b-de94-42e8-ba63-841f626f9321',
                                url: '/Data/Header/Header/Recipes/Sweets-and-Dessert',
                                name: 'Sweets and Dessert',
                                displayName: 'Sweets and Dessert',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      class: '',
                                      id: '{A38EB227-78F0-4A50-A0DF-4E0380CA63ED}',
                                      querystring: '',
                                      anchor: '',
                                      target: '',
                                      title: '',
                                      linktype: 'internal',
                                      text: 'Sweats and Dessert',
                                      url: '/Dart/Ziploc/Home/Recipes/Sweets and Dessert',
                                      href: '/Recipes/Sweets-and-Dessert',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Sweets and Dessert',
                                  },
                                },
                              },
                            ],
                            featuredLinks: [
                              {
                                id: '26ae0e50-eed6-4ebb-a2e9-5d9ea7e5d36b',
                                url: '/Data/Header/Header/Recipes/Endurables-Recipes/Bistro-Chicken-Breast-With-Basmati-Rice',
                                name: 'Bistro Chicken Breast With Basmati Rice',
                                displayName: 'Bistro Chicken Breast With Basmati Rice',
                                fields: {
                                  rawHtml: {
                                    value: '',
                                  },
                                  ctaLink: {
                                    value: {
                                      text: 'Bistro Chicken Breast With Basmati Rice',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{3B079152-93FC-4082-81E9-66F66C2E16B6}',
                                      href: '/Recipes/Endurables/100-Ways-to-Use-Endurable',
                                    },
                                  },
                                },
                              },
                              {
                                id: 'aef7190b-08c6-4093-a742-6aebd0c9bbe4',
                                url: '/Data/Header/Header/Recipes/Endurables-Recipes/Salmon-Nicoise-Salad-style-with-Asparagus',
                                name: 'Salmon Nicoise Salad style with Asparagus',
                                displayName: 'Salmon Nicoise Salad style with Asparagus',
                                fields: {
                                  rawHtml: {
                                    value: '',
                                  },
                                  ctaLink: {
                                    value: {
                                      text: 'Salmon Niçoise Salad style with Asparagus',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{3B079152-93FC-4082-81E9-66F66C2E16B6}',
                                      href: '/Recipes/Endurables/100-Ways-to-Use-Endurable',
                                    },
                                  },
                                },
                              },
                            ],
                            featuredTitle: {
                              value: 'Endurables™ Recipes',
                            },
                            featuredImage: {
                              value: {
                                src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/header/media/featured-article.jpeg?h=214&iar=0&w=380',
                                alt: 'Featured Article',
                                width: '380',
                                height: '214',
                              },
                            },
                            featuredImageLink: {
                              value: {
                                text: 'Endurables',
                                anchor: '',
                                linktype: 'internal',
                                class: '',
                                title: '',
                                target: '',
                                querystring: '',
                                id: '{C4EAB6DE-64D4-4B00-B6FE-D06555792733}',
                                href: '/Recipes/Endurables',
                              },
                            },
                          },
                        },
                        {
                          id: '9880bb5c-5227-4e21-a2a3-718c880567ed',
                          url: '/Data/Header/Header/Our-Story',
                          name: 'Our Story',
                          displayName: 'Our Story',
                          fields: {
                            isDropdown: {
                              value: false,
                            },
                            navigationLink: {
                              value: {
                                text: 'Our Story',
                                anchor: '',
                                linktype: 'internal',
                                class: '',
                                title: '',
                                target: '',
                                querystring: '',
                                id: '{546D679A-6AEF-4AA6-8720-C28765DA6D84}',
                                href: '/Our-Story',
                              },
                            },
                            navigationTitle: {
                              value: 'Our Story',
                            },
                            secondaryNavigations: [],
                            featuredLinks: [],
                            featuredTitle: {
                              value: '',
                            },
                            featuredImage: {
                              value: {},
                            },
                            featuredImageLink: {
                              value: {
                                href: '',
                              },
                            },
                          },
                        },
                        {
                          id: '58f18724-5b52-4337-a28d-e6a4d076d28e',
                          url: '/Data/Header/Header/Support',
                          name: 'Support',
                          displayName: 'Support',
                          fields: {
                            isDropdown: {
                              value: true,
                            },
                            navigationLink: {
                              value: {
                                href: '',
                              },
                            },
                            navigationTitle: {
                              value: 'Support',
                            },
                            secondaryNavigations: [
                              {
                                id: '0ade6163-66e5-4991-99b3-aab41c0d43c2',
                                url: '/Data/Header/Header/Support/FAQs',
                                name: 'FAQs',
                                displayName: 'FAQs',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'FAQs',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{8944AE21-7C77-45CD-9BB3-D176303F4B04}',
                                      href: '/Support/FAQs',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'FAQs',
                                  },
                                },
                              },
                              {
                                id: 'b0c91222-77e2-4881-ac80-d3dc5d541e95',
                                url: '/Data/Header/Header/Support/Contact-Us',
                                name: 'Contact Us',
                                displayName: 'Contact Us',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      href: 'https://contact.scjbrands.com/en-us',
                                      text: 'Contact Us',
                                      linktype: 'external',
                                      url: 'https://contact.scjbrands.com/en-us',
                                      anchor: '',
                                      target: '_blank',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Contact Us',
                                  },
                                },
                              },
                              {
                                id: '6fc4175d-0704-444c-b2ec-7148f2c7ce44',
                                url: '/Data/Header/Header/Support/Find-a-Retailer',
                                name: 'Find a Retailer',
                                displayName: 'Find a Retailer',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Find a Retailer',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{A9624D94-CD2E-4550-87B3-BB59EEF3D857}',
                                      href: '/Support/Find-a-Retailer',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Find a Retailer',
                                  },
                                },
                              },
                              {
                                id: '319f86ce-c916-4a07-bd60-81b21655a62c',
                                url: '/Data/Header/Header/Support/Money-Back-Guarantee',
                                name: 'Money Back Guarantee',
                                displayName: 'Money Back Guarantee',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Money Back Guarantee',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{91FE7894-1E83-42A2-839B-4F59CF65DFEA}',
                                      href: '/Support/Money-Back-Guarantee',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Money Back Guarantee',
                                  },
                                },
                              },
                            ],
                            featuredLinks: [],
                            featuredTitle: {
                              value: '',
                            },
                            featuredImage: {
                              value: {},
                            },
                            featuredImageLink: {
                              value: {
                                href: '',
                              },
                            },
                          },
                        },
                      ],
                      regions: [
                        {
                          id: '81d2a285-f98e-46a8-b692-c0d88be94cc1',
                          url: '/Data/Header/Header/Regions/Africa',
                          name: 'Africa',
                          displayName: 'Africa',
                          fields: {
                            countries: [
                              {
                                id: '14545a0d-7f50-4bd1-8801-537caf9c8e24',
                                url: '/Data/Header/Header/Regions/Africa/South-Africa',
                                name: 'South Africa',
                                displayName: 'South Africa',
                                fields: {
                                  languageCode: {
                                    value: 'en-ZA',
                                  },
                                  languageName: {
                                    value: 'English',
                                  },
                                  link: {
                                    value: {
                                      href: '',
                                    },
                                  },
                                  name: {
                                    value: 'South Africa',
                                  },
                                  flagIcon: {
                                    value: {
                                      src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                                      alt: 'Usa flag',
                                    },
                                  },
                                },
                              },
                            ],
                            name: {
                              value: 'Africa',
                            },
                          },
                        },
                        {
                          id: '71acf473-8fe6-4ee9-9f6f-5b0b9bf4824a',
                          url: '/Data/Header/Header/Regions/Asia',
                          name: 'Asia',
                          displayName: 'Asia',
                          fields: {
                            countries: [
                              {
                                id: '53f3d183-4c28-47d5-95c0-573fcfcb9a41',
                                url: '/Data/Header/Header/Regions/Asia/India',
                                name: 'India',
                                displayName: 'India',
                                fields: {
                                  languageCode: {
                                    value: 'en-IN',
                                  },
                                  languageName: {
                                    value: 'English',
                                  },
                                  link: {
                                    value: {
                                      href: '',
                                    },
                                  },
                                  name: {
                                    value: 'India',
                                  },
                                  flagIcon: {
                                    value: {
                                      src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                                      alt: 'Usa flag',
                                    },
                                  },
                                },
                              },
                              {
                                id: '140bca60-9010-4da9-b477-440a65f4963f',
                                url: '/Data/Header/Header/Regions/Asia/Malaysia',
                                name: 'Malaysia',
                                displayName: 'Malaysia',
                                fields: {
                                  languageCode: {
                                    value: 'en-MY',
                                  },
                                  languageName: {
                                    value: 'English',
                                  },
                                  link: {
                                    value: {
                                      href: '',
                                    },
                                  },
                                  name: {
                                    value: 'Malaysia',
                                  },
                                  flagIcon: {
                                    value: {
                                      src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                                      alt: 'Usa flag',
                                    },
                                  },
                                },
                              },
                            ],
                            name: {
                              value: 'Asia',
                            },
                          },
                        },
                        {
                          id: 'd4441f27-f345-4740-9715-19c8c5c567b0',
                          url: '/Data/Header/Header/Regions/Europe',
                          name: 'Europe',
                          displayName: 'Europe',
                          fields: {
                            countries: [],
                            name: {
                              value: 'Europe',
                            },
                          },
                        },
                        {
                          id: '7e5b6f9b-bd5d-4023-834f-cc39686f57fa',
                          url: '/Data/Header/Header/Regions/Latin-America',
                          name: 'Latin America',
                          displayName: 'Latin America',
                          fields: {
                            countries: [],
                            name: {
                              value: 'Latin America',
                            },
                          },
                        },
                        {
                          id: 'ee524a27-ff6e-4c4b-bb18-7a66367f50d3',
                          url: '/Data/Header/Header/Regions/North-America',
                          name: 'North America',
                          displayName: 'North America',
                          fields: {
                            countries: [
                              {
                                id: 'c881e739-df5b-4b87-8562-3e2fcf30505e',
                                url: '/Data/Header/Header/Regions/North-America/Canada',
                                name: 'Canada',
                                displayName: 'Canada',
                                fields: {
                                  languageCode: {
                                    value: 'en-CA',
                                  },
                                  languageName: {
                                    value: '',
                                  },
                                  link: {
                                    value: {
                                      href: 'https://ziploc.ca/en',
                                      text: 'Canada',
                                      linktype: 'external',
                                      url: 'https://ziploc.ca/en',
                                      anchor: '',
                                      target: '',
                                    },
                                  },
                                  name: {
                                    value: 'Canada',
                                  },
                                  flagIcon: {
                                    value: {
                                      src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                                      alt: 'Usa flag',
                                    },
                                  },
                                },
                              },
                              {
                                id: '13dd2bdd-ac5a-416a-9c8c-cd4f9803460c',
                                url: '/Data/Header/Header/Regions/North-America/United-States---English',
                                name: 'United States - English',
                                displayName: 'United States - English',
                                fields: {
                                  languageCode: {
                                    value: 'en',
                                  },
                                  languageName: {
                                    value: 'English',
                                  },
                                  link: {
                                    value: {
                                      href: 'https://ziploc.ca/en',
                                      text: 'United States',
                                      linktype: 'external',
                                      url: 'https://ziploc.ca/en',
                                      anchor: '',
                                      target: '',
                                    },
                                  },
                                  name: {
                                    value: 'United States',
                                  },
                                  flagIcon: {
                                    value: {
                                      src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                                      alt: 'Usa flag',
                                    },
                                  },
                                },
                              },
                              {
                                id: '6c296659-85b7-410f-be5e-bff0a90eabc2',
                                url: '/Data/Header/Header/Regions/North-America/Estados-Unidos---Espanol',
                                name: 'Estados Unidos - Espanol',
                                displayName: 'Estados Unidos - Espanol',
                                fields: {
                                  languageCode: {
                                    value: 'es-US',
                                  },
                                  languageName: {
                                    value: 'Español',
                                  },
                                  link: {
                                    value: {
                                      href: 'https://ziploc.ca/en',
                                      text: 'Estados Unidos',
                                      linktype: 'external',
                                      url: 'https://ziploc.ca/en',
                                      anchor: '',
                                      target: '',
                                    },
                                  },
                                  name: {
                                    value: 'Estados Unidos',
                                  },
                                  flagIcon: {
                                    value: {
                                      src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                                      alt: 'Usa flag',
                                    },
                                  },
                                },
                              },
                            ],
                            name: {
                              value: 'North America',
                            },
                          },
                        },
                      ],
                      title: {
                        value: 'Choose your country and language',
                      },
                      enableSearch: {
                        value: true,
                      },
                      searchPlaceholderText: {
                        value: 'Search',
                      },
                      logoImage: {
                        value: {
                          src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/header/logo.svg?h=48&iar=0&w=115',
                          alt: 'Ziploc Logo',
                          width: '115',
                          height: '48',
                        },
                      },
                      logoUrl: {
                        value: {
                          text: '',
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
                  },
                ],
              },
            },
          ],
          'dart-breadcrumb': [
            {
              uid: 'b3880a2e-6577-45cb-a437-78f804f1fd33',
              componentName: 'PartialDesignDynamicPlaceholder',
              dataSource: '',
              params: {
                sid: '{3D34B6D8-AB64-45E0-B3E9-4421B7F965CD}',
                ph: 'dart-breadcrumb',
                sig: 'sxa-breadcrumb',
              },
              placeholders: {
                'sxa-breadcrumb': [
                  {
                    uid: 'bdc9b4c7-a2e7-495c-aee4-aa23e85c0d2d',
                    componentName: 'Breadcrumb',
                    dataSource: '',
                    params: {
                      CacheClearingBehavior: 'Clear on publish',
                      DynamicPlaceholderId: '3',
                      FieldNames: 'Default',
                    },
                  },
                ],
              },
            },
          ],
          'dart-hero': [],
          'dart-main': [
            {
              uid: '0e2bc4b5-6b48-4498-b06a-2cdaa2fb8afd',
              componentName: 'ProductInformation',
              dataSource: '',
            },
          ],
          'dart-footer': [
            {
              uid: '90a34c34-8b58-4f2b-9bd3-488826ad91db',
              componentName: 'PartialDesignDynamicPlaceholder',
              dataSource: '',
              params: {
                sid: '{A5084361-96FC-452C-BA39-3DD6804A1E97}',
                ph: 'dart-footer',
                sig: 'sxa-footer',
              },
              placeholders: {
                'sxa-footer': [
                  {
                    uid: 'c9099631-8dbe-4252-a562-f1f16dfcfcd8',
                    componentName: 'Footer',
                    dataSource: '{50504EE4-7473-4BD3-96F2-A9F8EADF3E22}',
                    params: {
                      DynamicPlaceholderId: '2',
                      FieldNames: 'Default',
                    },
                    fields: {
                      enableSocial: {
                        value: true,
                      },
                      socialLinks: [
                        {
                          id: 'f14c6de4-49f9-4f3f-9be7-2e4a33a1945b',
                          url: '/Data/Footer/Footer/Social-Links/Facebook',
                          name: 'Facebook',
                          displayName: 'Facebook',
                          fields: {
                            socialIcon: {
                              value: {
                                src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/social-media-icons/facebook.svg?h=24&iar=0&w=24',
                                alt: 'Facebook',
                                width: '24',
                                height: '24',
                              },
                            },
                            socialUrl: {
                              value: {
                                href: 'http://facebook.com/Ziploc',
                                linktype: 'external',
                                url: 'http://facebook.com/Ziploc',
                                anchor: '',
                                title: 'Ziploc Facebook',
                                target: '',
                              },
                            },
                          },
                        },
                        {
                          id: 'f285fa6d-c094-419a-bc18-e28f2b5e92e9',
                          url: '/Data/Footer/Footer/Social-Links/Youtube',
                          name: 'Youtube',
                          displayName: 'Youtube',
                          fields: {
                            socialIcon: {
                              value: {
                                src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/social-media-icons/youtube.svg?h=24&iar=0&w=24',
                                alt: 'Youtube',
                                width: '24',
                                height: '24',
                              },
                            },
                            socialUrl: {
                              value: {
                                href: 'https://www.youtube.com/@ziploc',
                                linktype: 'external',
                                url: 'https://www.youtube.com/@ziploc',
                              },
                            },
                          },
                        },
                        {
                          id: '4f215a1e-1316-43ae-b95c-789f3b4b0847',
                          url: '/Data/Footer/Footer/Social-Links/Snapchat',
                          name: 'Snapchat',
                          displayName: 'Snapchat',
                          fields: {
                            socialIcon: {
                              value: {
                                src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/social-media-icons/snapchat.svg?h=24&iar=0&w=24',
                                alt: 'Snapchat',
                                width: '24',
                                height: '24',
                              },
                            },
                            socialUrl: {
                              value: {
                                href: 'https://www.snapchat.com',
                                linktype: 'external',
                                url: 'https://www.snapchat.com',
                              },
                            },
                          },
                        },
                      ],
                      socialTitle: {
                        value: 'Give us a follow',
                      },
                      footerLinks: [
                        {
                          id: 'd5d34f42-6810-4105-a10c-e6104b937e5b',
                          url: '/Data/Footer/Footer/Footer-Links/Our-Company',
                          name: 'Our Company',
                          displayName: 'Our Company',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            ctaLink: {
                              value: {
                                text: 'Our Company',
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
                        },
                        {
                          id: '1ba2a1ab-e550-4131-9e14-d616ce186358',
                          url: '/Data/Footer/Footer/Footer-Links/Our-Ingredients',
                          name: 'Our Ingredients',
                          displayName: 'Our Ingredients',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            ctaLink: {
                              value: {
                                text: 'Our Ingredients',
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
                        },
                        {
                          id: 'bada4cad-5e84-4bfa-9f69-8528188d1563',
                          url: '/Data/Footer/Footer/Footer-Links/Terms-of-use',
                          name: 'Terms of use',
                          displayName: 'Terms of use',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            ctaLink: {
                              value: {
                                text: 'Terms of use',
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
                        },
                        {
                          id: 'b3f23e54-b793-467a-bffb-b503d6323b67',
                          url: '/Data/Footer/Footer/Footer-Links/Contact-us',
                          name: 'Contact us',
                          displayName: 'Contact us',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            ctaLink: {
                              value: {
                                text: 'Contact Us',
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
                        },
                        {
                          id: 'd7d7ac20-424a-4d80-9bef-80d5b0999e0b',
                          url: '/Data/Footer/Footer/Footer-Links/Privacy-notice',
                          name: 'Privacy notice',
                          displayName: 'Privacy notice',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            ctaLink: {
                              value: {
                                text: 'Privacy Notice',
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
                        },
                        {
                          id: 'd8500692-72cc-4869-a36d-806bdc726d4e',
                          url: '/Data/Footer/Footer/Footer-Links/Statement-of-slavery-and-human-trafficking',
                          name: 'Statement of slavery and human trafficking',
                          displayName: 'Statement of slavery and human trafficking',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            ctaLink: {
                              value: {
                                text: 'Statement of slavery and human trafficking',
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
                        },
                      ],
                      mainNavigations: [
                        {
                          id: '3f39b939-d8b5-4b6b-92cf-f15d45394d83',
                          url: '/Data/Footer/Footer/Products',
                          name: 'Products',
                          displayName: 'Products',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            navigationLink: {
                              value: {
                                text: 'Products',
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
                            navigationTitle: {
                              value: 'Products',
                            },
                            secondaryNavigations: [
                              {
                                id: 'e98b9c11-386f-440d-9e37-811e16baab55',
                                url: '/Data/Footer/Footer/Products/Bags',
                                name: 'Bags',
                                displayName: 'Bags',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Bags',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{17FABF54-EEFE-4A0F-BA0B-A859F23DFD09}',
                                      href: '/Products/Bags-QA',
                                    },
                                  },
                                  navigations: [
                                    {
                                      id: '10990591-6007-4a38-a58f-02433d7c3b5a',
                                      url: '/Data/Footer/Footer/Products/Bags/Freezer',
                                      name: 'Freezer',
                                      displayName: 'Freezer',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Freezer',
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
                                        navigationTitle: {
                                          value: 'Freezer',
                                        },
                                      },
                                    },
                                    {
                                      id: 'f6923e8e-a6a8-4c53-8899-3c2c52587b93',
                                      url: '/Data/Footer/Footer/Products/Bags/Sandwich-and-Snack',
                                      name: 'Sandwich and Snack',
                                      displayName: 'Sandwich and Snack',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            href: '',
                                          },
                                        },
                                        navigationTitle: {
                                          value: 'Sandwich & Snack',
                                        },
                                      },
                                    },
                                    {
                                      id: 'c0e7fc4b-be51-4c2b-8aa1-ad8a753e14d9',
                                      url: '/Data/Footer/Footer/Products/Bags/Slider',
                                      name: 'Slider',
                                      displayName: 'Slider',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Slider',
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
                                        navigationTitle: {
                                          value: 'Slider',
                                        },
                                      },
                                    },
                                    {
                                      id: '5b01d63c-4458-43db-aca7-222c9127674a',
                                      url: '/Data/Footer/Footer/Products/Bags/Specialty',
                                      name: 'Specialty',
                                      displayName: 'Specialty',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Specialty',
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
                                        navigationTitle: {
                                          value: 'Specialty',
                                        },
                                      },
                                    },
                                    {
                                      id: '5599389f-5cfd-409c-a51e-ae5adf270aba',
                                      url: '/Data/Footer/Footer/Products/Bags/Storage',
                                      name: 'Storage',
                                      displayName: 'Storage',
                                      fields: {
                                        navigationLink: {
                                          value: {
                                            text: 'Storage',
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
                                        navigationTitle: {
                                          value: 'Storage',
                                        },
                                      },
                                    },
                                    {
                                      id: 'f554aaf6-b0f7-44d7-81ad-9d9752c70a4f',
                                      url: '/Data/Footer/Footer/Products/Bags/View-All',
                                      name: 'View All',
                                      displayName: 'View All',
                                      fields: {
                                        navigationLink: {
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
                                        navigationTitle: {
                                          value: 'View All',
                                        },
                                      },
                                    },
                                  ],
                                  navigationTitle: {
                                    value: 'Bags',
                                  },
                                },
                              },
                              {
                                id: 'cd64ebc0-bcbb-4db5-ae6a-66cb4300de43',
                                url: '/Data/Footer/Footer/Products/Endurables-TM',
                                name: 'Endurables TM',
                                displayName: 'Endurables TM',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Endurables™',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{A2B7717E-EEC2-40FF-B31F-A106785B3EE2}',
                                      href: '/Products/Endurables',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Endurables™',
                                  },
                                },
                              },
                              {
                                id: 'ac50a082-8fec-4040-b1cd-8e5988dbeb2e',
                                url: '/Data/Footer/Footer/Products/Limited-Edition',
                                name: 'Limited Edition',
                                displayName: 'Limited Edition',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Limited Edition',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      querystring: '',
                                      id: '{230889E2-0D3B-41B3-AD4E-EA6B926B4855}',
                                      href: '/Products',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Limited Edition',
                                  },
                                },
                              },
                              {
                                id: '287ad0a2-0a8f-4474-8686-4253008ffa4a',
                                url: '/Data/Footer/Footer/Products/View-All',
                                name: 'View All',
                                displayName: 'View All',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'View All',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      querystring: '',
                                      id: '{230889E2-0D3B-41B3-AD4E-EA6B926B4855}',
                                      href: '/Products',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'View All',
                                  },
                                },
                              },
                            ],
                          },
                        },
                        {
                          id: 'e1842af6-23e6-4f30-8b27-a02545f76581',
                          url: '/Data/Footer/Footer/Inspiration',
                          name: 'Inspiration',
                          displayName: 'Inspiration',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            navigationLink: {
                              value: {
                                text: 'Inspiration',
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
                            navigationTitle: {
                              value: 'Inspiration',
                            },
                            secondaryNavigations: [
                              {
                                id: 'b5799917-fe3b-4b52-a2d3-6e4bcd65c90d',
                                url: '/Data/Footer/Footer/Inspiration/Activities-And-Crafts',
                                name: 'Activities And Crafts',
                                displayName: 'Activities And Crafts',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Activities & Crafts',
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
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Activities & Crafts',
                                  },
                                },
                              },
                              {
                                id: 'df9c3544-f3df-4141-ab13-18de13fbc5d2',
                                url: '/Data/Footer/Footer/Inspiration/Recipes',
                                name: 'Recipes',
                                displayName: 'Recipes',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Recipes',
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
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Recipes',
                                  },
                                },
                              },
                              {
                                id: '11cf7255-a204-4cf5-9725-fa2165e66f20',
                                url: '/Data/Footer/Footer/Inspiration/View-All',
                                name: 'View All',
                                displayName: 'View All',
                                fields: {
                                  navigationLink: {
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
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'View All',
                                  },
                                },
                              },
                            ],
                          },
                        },
                        {
                          id: '686e9e62-fc13-45ea-8083-03c6086df52b',
                          url: '/Data/Footer/Footer/Support',
                          name: 'Support',
                          displayName: 'Support',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            navigationLink: {
                              value: {
                                text: 'Support',
                                anchor: '',
                                linktype: 'internal',
                                class: '',
                                title: '',
                                target: '',
                                querystring: '',
                                id: '{A71AFC85-E560-48C4-B8F3-B71AE3F9C82D}',
                                href: '/Support',
                              },
                            },
                            navigationTitle: {
                              value: 'Support',
                            },
                            secondaryNavigations: [
                              {
                                id: 'db0af764-2e30-42e8-9db5-beae4fe17085',
                                url: '/Data/Footer/Footer/Support/Contact-Us',
                                name: 'Contact Us',
                                displayName: 'Contact Us',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      href: 'https://contact.scjbrands.com/en-us',
                                      text: 'Contact Us',
                                      linktype: 'external',
                                      url: 'https://contact.scjbrands.com/en-us',
                                      anchor: '',
                                      target: '_blank',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Contact Us',
                                  },
                                },
                              },
                              {
                                id: '3c6d0424-97bf-4dbe-a8c6-981f61cbfbff',
                                url: '/Data/Footer/Footer/Support/FAQs',
                                name: 'FAQs',
                                displayName: 'FAQs',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'FAQs',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{8944AE21-7C77-45CD-9BB3-D176303F4B04}',
                                      href: '/Support/FAQs',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'FAQs',
                                  },
                                },
                              },
                              {
                                id: '4c0e4556-b5ea-47a6-9800-54824d23f68f',
                                url: '/Data/Footer/Footer/Support/Find-a-Retailer',
                                name: 'Find a Retailer',
                                displayName: 'Find a Retailer',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Find a Retailer',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{A9624D94-CD2E-4550-87B3-BB59EEF3D857}',
                                      href: '/Support/Find-a-Retailer',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Find a Retailer',
                                  },
                                },
                              },
                              {
                                id: 'dcffdb41-6451-40b7-ab9d-8ed5627edcbd',
                                url: '/Data/Footer/Footer/Support/Money-Back-Guarantee',
                                name: 'Money Back Guarantee',
                                displayName: 'Money Back Guarantee',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Money Back Guarantee',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{91FE7894-1E83-42A2-839B-4F59CF65DFEA}',
                                      href: '/Support/Money-Back-Guarantee',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Money Back Guarantee',
                                  },
                                },
                              },
                            ],
                          },
                        },
                        {
                          id: 'd4eea7af-10be-480f-a134-60786e9ae12b',
                          url: '/Data/Footer/Footer/About-Us',
                          name: 'About Us',
                          displayName: 'About Us',
                          fields: {
                            rawHtml: {
                              value: '',
                            },
                            navigationLink: {
                              value: {
                                text: 'About Us',
                                anchor: '',
                                linktype: 'internal',
                                class: '',
                                title: '',
                                target: '',
                                querystring: '',
                                id: '{29919AA5-6B2E-420A-9E40-3E2CDB568B65}',
                                href: '/Dev',
                              },
                            },
                            navigationTitle: {
                              value: 'About Us',
                            },
                            secondaryNavigations: [
                              {
                                id: '9a8f12fe-5319-4e81-8a96-d4a61147f1a5',
                                url: '/Data/Footer/Footer/About-Us/Our-Story',
                                name: 'Our Story',
                                displayName: 'Our Story',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Our Story',
                                      anchor: '',
                                      linktype: 'internal',
                                      class: '',
                                      title: '',
                                      target: '',
                                      querystring: '',
                                      id: '{546D679A-6AEF-4AA6-8720-C28765DA6D84}',
                                      href: '/Our-Story',
                                    },
                                  },
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Our Story',
                                  },
                                },
                              },
                              {
                                id: 'bc678899-7dbe-4f46-bc2b-9abf9780b6c0',
                                url: '/Data/Footer/Footer/About-Us/Sustainability-And-Safety',
                                name: 'Sustainability And Safety',
                                displayName: 'Sustainability And Safety',
                                fields: {
                                  navigationLink: {
                                    value: {
                                      text: 'Sustainability & Safety',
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
                                  navigations: [],
                                  navigationTitle: {
                                    value: 'Sustainability & Safety',
                                  },
                                },
                              },
                            ],
                          },
                        },
                      ],
                      copyRightText: {
                        value: '©{year} S.C. Johnson & Son, Inc. All Rights Reserved',
                      },
                      logoImage: {
                        value: {
                          src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/header/logo.svg?h=48&iar=0&w=115',
                          alt: 'Ziploc Logo',
                          width: '115',
                          height: '48',
                        },
                      },
                      logoUrl: {
                        value: {
                          text: '',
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
                  },
                  {
                    uid: 'fddef42d-0601-45e3-bb0f-470700a7554f',
                    componentName: 'BackToTop',
                    dataSource: '',
                    params: {
                      DynamicPlaceholderId: '3',
                      Label: 'Back to Top',
                      FieldNames: 'Default',
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    },
    route: {
      name: '',
      placeholders: {},
      fields: {
        ogImage: {
          value: '',
        },
        ogDescription: {
          value: 'Lorem ipsum dolor',
        },
        ogTitle: {
          value: 'Lorem ipsum dolor',
        },
        canonicalUrl: {
          value: 'https://www.google.com',
        },
      },
    },
  },
};

export default defaultData;
