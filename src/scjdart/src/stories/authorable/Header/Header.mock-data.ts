// Local
import { HeaderDesktopProps } from 'components/authorable/Header/HeaderDesktop';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: HeaderDesktopProps = {
  rendering: { componentName: 'Header' },
  params: {},
  staticProps: {
    header: {
      enableSearch: {
        jsonValue: {
          value: true,
        },
      },
      searchPlaceholderText: {
        jsonValue: {
          value: 'Search',
        },
      },
      logoImage: {
        jsonValue: {
          value: {
            src: 'https://placehold.co/115x48',
            alt: 'Brand Logo',
            width: '115',
            height: '48',
          },
        },
      },
      logoUrl: {
        jsonValue: {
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
      title: {
        jsonValue: {
          value: 'Choose your country and language',
        },
      },
      regions: {
        targetItems: [
          {
            name: {
              jsonValue: {
                value: 'Africa',
              },
            },
            countries: {
              targetItems: [
                {
                  flagIcon: {
                    jsonValue: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                        alt: 'Usa flag',
                      },
                    },
                  },
                  languageCode: {
                    jsonValue: {
                      value: 'en-ZA',
                    },
                  },
                  languageName: {
                    jsonValue: {
                      value: 'English',
                    },
                  },
                  link: {
                    jsonValue: {
                      value: {
                        href: '',
                      },
                    },
                  },
                  name: {
                    jsonValue: {
                      value: 'South Africa',
                    },
                  },
                },
              ],
            },
          },
          {
            name: {
              jsonValue: {
                value: 'Asia',
              },
            },
            countries: {
              targetItems: [
                {
                  flagIcon: {
                    jsonValue: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                        alt: 'Usa flag',
                      },
                    },
                  },
                  languageCode: {
                    jsonValue: {
                      value: 'en-IN',
                    },
                  },
                  languageName: {
                    jsonValue: {
                      value: 'English',
                    },
                  },
                  link: {
                    jsonValue: {
                      value: {
                        href: '',
                      },
                    },
                  },
                  name: {
                    jsonValue: {
                      value: 'India',
                    },
                  },
                },
                {
                  flagIcon: {
                    jsonValue: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                        alt: 'Usa flag',
                      },
                    },
                  },
                  languageCode: {
                    jsonValue: {
                      value: 'en-MY',
                    },
                  },
                  languageName: {
                    jsonValue: {
                      value: 'English',
                    },
                  },
                  link: {
                    jsonValue: {
                      value: {
                        href: '',
                      },
                    },
                  },
                  name: {
                    jsonValue: {
                      value: 'Malaysia',
                    },
                  },
                },
              ],
            },
          },
          {
            name: {
              jsonValue: {
                value: 'Europe',
              },
            },
            countries: {
              targetItems: [],
            },
          },
          {
            name: {
              jsonValue: {
                value: 'Latin America',
              },
            },
            countries: {
              targetItems: [],
            },
          },
          {
            name: {
              jsonValue: {
                value: 'North America',
              },
            },
            countries: {
              targetItems: [
                {
                  flagIcon: {
                    jsonValue: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                        alt: 'Usa flag',
                      },
                    },
                  },
                  languageCode: {
                    jsonValue: {
                      value: 'en-CA',
                    },
                  },
                  languageName: {
                    jsonValue: {
                      value: '',
                    },
                  },
                  link: {
                    jsonValue: {
                      value: {
                        href: 'https://ziploc.ca/en',
                        text: 'Canada',
                        linktype: 'external',
                        url: 'https://ziploc.ca/en',
                        anchor: '',
                        target: '',
                      },
                    },
                  },
                  name: {
                    jsonValue: {
                      value: 'Canada',
                    },
                  },
                },
                {
                  flagIcon: {
                    jsonValue: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                        alt: 'Usa flag',
                      },
                    },
                  },
                  languageCode: {
                    jsonValue: {
                      value: 'en',
                    },
                  },
                  languageName: {
                    jsonValue: {
                      value: 'English',
                    },
                  },
                  link: {
                    jsonValue: {
                      value: {
                        href: 'https://ziploc.ca/en',
                        text: 'United States',
                        linktype: 'external',
                        url: 'https://ziploc.ca/en',
                        anchor: '',
                        target: '',
                      },
                    },
                  },
                  name: {
                    jsonValue: {
                      value: 'United States',
                    },
                  },
                },
                {
                  flagIcon: {
                    jsonValue: {
                      value: {
                        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/shared/country-flags/usa-flag-icon.svg?iar=0',
                        alt: 'Usa flag',
                      },
                    },
                  },
                  languageCode: {
                    jsonValue: {
                      value: 'es-US',
                    },
                  },
                  languageName: {
                    jsonValue: {
                      value: 'Español',
                    },
                  },
                  link: {
                    jsonValue: {
                      value: {
                        href: 'https://ziploc.ca/en',
                        text: 'Estados Unidos',
                        linktype: 'external',
                        url: 'https://ziploc.ca/en',
                        anchor: '',
                        target: '',
                      },
                    },
                  },
                  name: {
                    jsonValue: {
                      value: 'Estados Unidos',
                    },
                  },
                },
              ],
            },
          },
        ],
      },
      mainNavigations: {
        targetItems: [
          {
            isDropdown: {
              jsonValue: {
                value: false,
              },
            },
            navigationLink: {
              jsonValue: {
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
            },
            navigationTitle: {
              jsonValue: {
                value: 'Products',
              },
            },
            featuredImage: {
              jsonValue: {
                value: {
                  src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/header/media/featured-article.jpeg?h=214&iar=0&w=380',
                  alt: 'Featured Article',
                  width: '380',
                  height: '214',
                },
              },
            },
            featuredImageLink: {
              jsonValue: {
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
            featuredTitle: {
              jsonValue: {
                value: 'Limited Edition',
              },
            },
            featuredLinks: {
              targetItems: [
                {
                  ctaLink: {
                    jsonValue: {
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
                  ctaLink: {
                    jsonValue: {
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
                  ctaLink: {
                    jsonValue: {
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
            },
            secondaryNavigations: {
              targetItems: [
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Bags',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'Freezer',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
                            value: {
                              text: 'Freezer',
                              anchor: '',
                              linktype: 'internal',
                              class: '',
                              title: '',
                              target: '',
                              querystring: '',
                              id: '{CCB84ED7-5374-4448-BE5B-2064C2496258}',
                              href: '/Products/Bags/Freezer',
                            },
                          },
                        },
                      },
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'Storage',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
                            value: {
                              text: 'Storage',
                              anchor: '',
                              linktype: 'internal',
                              class: '',
                              title: '',
                              target: '',
                              querystring: '',
                              id: '{9E85A368-DE65-4BD0-9A80-FBCEEF053D01}',
                              href: '/Products/Bags/Storage',
                            },
                          },
                        },
                      },
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'Sandwich and Snack',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
                            value: {
                              text: 'Sandwich and Snack',
                              anchor: '',
                              linktype: 'internal',
                              class: '',
                              title: '',
                              target: '',
                              querystring: '',
                              id: '{022A1AFB-167A-4638-85F7-C0A4099EC0A7}',
                              href: '/Products/Bags/Sandwich-and-Snack',
                            },
                          },
                        },
                      },
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'Slider',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
                            value: {
                              text: 'Slider',
                              anchor: '',
                              linktype: 'internal',
                              class: '',
                              title: '',
                              target: '',
                              querystring: '',
                              id: '{CF60652C-42CA-4921-B661-02C991AD69B5}',
                              href: '/Products/Bags/Slider',
                            },
                          },
                        },
                      },
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'Specialty',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
                            value: {
                              text: 'Specialty',
                              anchor: '',
                              linktype: 'internal',
                              class: '',
                              title: '',
                              target: '',
                              querystring: '',
                              id: '{97E686AC-D74D-42C1-8E34-245E8D0DB9B5}',
                              href: '/Products/Bags/Specialty',
                            },
                          },
                        },
                      },
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'View All',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
                            value: {
                              text: 'View All',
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
                        },
                      },
                    ],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Endurables TM',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'Pouches',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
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
                        },
                      },
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'Containers',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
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
                        },
                      },
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: 'View All',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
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
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            isDropdown: {
              jsonValue: {
                value: false,
              },
            },
            navigationLink: {
              jsonValue: {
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
            },
            navigationTitle: {
              jsonValue: {
                value: 'Recipes',
              },
            },
            featuredImage: {
              jsonValue: {
                value: {
                  src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/ziploc/dev/header/media/featured-article.jpeg?h=214&iar=0&w=380',
                  alt: 'Featured Article',
                  width: '380',
                  height: '214',
                },
              },
            },
            featuredImageLink: {
              jsonValue: {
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
            featuredTitle: {
              jsonValue: {
                value: 'Endurables™ Recipes',
              },
            },
            featuredLinks: {
              targetItems: [
                {
                  ctaLink: {
                    jsonValue: {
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
                  ctaLink: {
                    jsonValue: {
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
            },
            secondaryNavigations: {
              targetItems: [
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Endurables',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  navigations: {
                    targetItems: [
                      {
                        navigationTitle: {
                          jsonValue: {
                            value: '100+ Ways to Use Endurable',
                          },
                        },
                        navigationLink: {
                          jsonValue: {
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
                        },
                      },
                    ],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Breakfast',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Lunch',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Dinner',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Sweets and Dessert',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
              ],
            },
          },
          {
            isDropdown: {
              jsonValue: {
                value: false,
              },
            },
            navigationLink: {
              jsonValue: {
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
            },
            navigationTitle: {
              jsonValue: {
                value: 'Our Story',
              },
            },
            featuredImage: {
              jsonValue: {
                value: {},
              },
            },
            featuredImageLink: {
              jsonValue: {
                value: {
                  href: '',
                },
              },
            },
            featuredTitle: {
              jsonValue: {
                value: '',
              },
            },
            featuredLinks: {
              targetItems: [],
            },
            secondaryNavigations: {
              targetItems: [],
            },
          },
          {
            isDropdown: {
              jsonValue: {
                value: true,
              },
            },
            navigationLink: {
              jsonValue: {
                value: {
                  href: '',
                },
              },
            },
            navigationTitle: {
              jsonValue: {
                value: 'Support',
              },
            },
            featuredImage: {
              jsonValue: {
                value: {},
              },
            },
            featuredImageLink: {
              jsonValue: {
                value: {
                  href: '',
                },
              },
            },
            featuredTitle: {
              jsonValue: {
                value: '',
              },
            },
            featuredLinks: {
              targetItems: [],
            },
            secondaryNavigations: {
              targetItems: [
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'FAQs',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Contact Us',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
                      value: {
                        href: 'https://contact.scjbrands.com/en-us',
                        text: 'Contact Us',
                        linktype: 'external',
                        url: 'https://contact.scjbrands.com/en-us',
                        anchor: '',
                        target: '_blank',
                      },
                    },
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Find a Retailer',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
                {
                  navigationTitle: {
                    jsonValue: {
                      value: 'Money Back Guarantee',
                    },
                  },
                  navigationLink: {
                    jsonValue: {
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
                  },
                  navigations: {
                    targetItems: [],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
