import { LayoutServiceData } from '@sitecore-jss/sitecore-jss-nextjs';

const defaultData: LayoutServiceData = {
  sitecore: {
    context: {
      shareList: {
        shareOptions: [
          {
            shareFunction: {
              shareUrl: 'https://www.facebook.com/sharer/sharer.php?u=',
            },
            shareIcon: './fpo/Facebook.svg',
            displayText: 'Facebook',
            clickedText: '',
          },
          {
            shareFunction: {
              shareUrl: 'http://pinterest.com/pin/create/button/?url=',
            },
            shareIcon: './fpo/Pinterest.svg',
            displayText: 'Pinterest',
            clickedText: '',
          },
          {
            shareFunction: {
              shareUrl: 'http://twitter.com/share?url=',
            },
            shareIcon: './fpo/Twitter.svg',
            displayText: 'Twitter',
            clickedText: '',
          },
          {
            shareFunction: {
              shareUrl: 'email',
            },
            shareIcon: './fpo/Email.svg',
            displayText: 'Email',
            clickedText: '',
          },
          {
            shareFunction: {
              shareUrl: 'print',
            },
            shareIcon: './fpo/Print.svg',
            displayText: 'Print',
            clickedText: '',
          },
          {
            shareFunction: {
              shareUrl: 'copy',
            },
            shareIcon: './fpo/Link.svg',
            displayText: 'Copy Link',
            clickedText: 'Link Copied',
          },
        ],
        heading: 'Share',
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
