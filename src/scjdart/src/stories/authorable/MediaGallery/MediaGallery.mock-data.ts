import { MediaGalleryProps } from 'components/authorable/MediaGallery/MediaGallery';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: MediaGalleryProps = {
  rendering: { componentName: 'MediaGallery' },
  params: {
    galleryOrientation: 'Default',
  },
  fields: {
    mediaGallerySlides: [
      {
        id: '0f99f4ed-b684-44c5-971e-b320be66ebb4',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-1',
        name: 'Media Gallery Slide 1',
        displayName: 'Media Gallery Slide 1',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-1.jpg',
              alt: 'Hero-Image-Ziploc',
              width: '1440',
              height: '1920',
              extension: 'jpg',
            },
          },
          description: {
            value:
              'Is your child excited about Ziploc? We understand, click the link to join in on the excitement!',
          },
          primaryCTA: {
            value: {
              text: 'Get Excited',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Excited About Ziploc',
          },
        },
      },
      {
        id: '25f56e9e-26fd-428d-97e8-ad8ea3e12ccc',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-2',
        name: 'Media Gallery Slide 2',
        displayName: 'Media Gallery Slide 2',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-2.jpg',
              alt: 'sdd',
              width: '1920',
              height: '1440',
              extension: 'jpg',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'Sign Up Today!',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Join Our Underwater Bag Catching Tournament',
          },
        },
      },
      {
        id: 'fa987083-3436-4d4b-a506-36f9c2c8703b',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-3',
        name: 'Media Gallery Slide 3',
        displayName: 'Media Gallery Slide 3',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-3.jpg',
              alt: 'DART LOGO',
              title: 'DART LOGO',
              extension: 'jpg',
              height: '1920',
              width: '1440',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'View The Gallery',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Check Out Our Ocean Installation',
          },
        },
      },
      {
        id: '178e6b74-504c-45ac-ae82-5898e4ca9f83',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-4',
        name: 'Media Gallery Slide 4',
        displayName: 'Media Gallery Slide 4',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-4.jpg',
              alt: 'Hero-Image-Ziploc',
              width: '1920',
              height: '1080',
              extension: 'jpg',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'Learn More About Better Bags',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Our Bags Are Better Than Yours',
          },
        },
      },
      {
        id: '59f020d9-9237-4d8e-9dcb-93aa5563db04',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-5',
        name: 'Media Gallery Slide 5',
        displayName: 'Media Gallery Slide 5',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-5.jpg',
              alt: 'ZIPLOC 1',
              width: '1280',
              height: '1920',
              extension: 'jpg',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'Learn More',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Marinade Meats in Ziploc Bags',
          },
        },
      },
      {
        id: '740a5308-81d3-403a-a9ba-1e8faf1c9159',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-6',
        name: 'Media Gallery Slide 6',
        displayName: 'Media Gallery Slide 6',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-6.jpg',
              alt: 'Category1',
              width: '1920',
              height: '1440',
              extension: 'jpg',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'Get The Details',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Biodegradable Bags?',
          },
        },
      },
      {
        id: '56012c4a-24b1-415a-b233-866085a7d710',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-7',
        name: 'Media Gallery Slide 7',
        displayName: 'Media Gallery Slide 7',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-7.jpg',
              alt: '',
              width: '1280',
              height: '1920',
              extension: 'jpg',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'Learn More About Recycling',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Recycle Your Used Bags',
          },
        },
      },
      {
        id: '9c0ae91c-a86d-4428-b775-25e0c843f71b',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-8',
        name: 'Media Gallery Slide 8',
        displayName: 'Media Gallery Slide 8',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-8.jpg',
              alt: 'Media Gallery',
              width: '1920',
              height: '1280',
              extension: 'jpg',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'Click Here For More Cool Facts',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Did You Know That Clear Bags Are Transparent?',
          },
        },
      },
      {
        id: '4f3629d3-e9b4-4bec-bb6d-4eea125f3245',
        url: '/Data/Media-Gallery/Media-Gallery-Slides/Media-Gallery-Page/Media-Gallery-Slide-9',
        name: 'Media Gallery Slide 9',
        displayName: 'Media Gallery Slide 9',
        fields: {
          image: {
            value: {
              src: './fpo/components-authorable-MediaGallery-9.jpg',
              alt: 'Test',
              width: '1280',
              height: '1920',
              extension: 'jpg',
            },
          },
          description: {
            value: '',
          },
          primaryCTA: {
            value: {
              text: 'Order Here',
              anchor: '',
              linktype: 'internal',
              class: '',
              title: '',
              target: '',
              querystring: '',
              id: '{0C2B19E5-9D2A-43AE-8923-4A05BAA14015}',
              href: '/Products/Bags/Freezer/two-gallon',
            },
          },
          title: {
            value: 'Thank You Bags',
          },
        },
      },
    ],
    enablePattern: {
      value: true,
    },
    description: {
      value:
        'Brief description text. Amet illo nemo quaerat delectus rerum corrupti laudantium accusantium.',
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
      value: 'Title',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
