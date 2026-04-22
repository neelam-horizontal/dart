import { MosquitoForecastNewsletterProps } from 'components/authorable/MosquitoForcast/MosquitoForecastNewsletter';
// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: MosquitoForecastNewsletterProps = {
  rendering: { componentName: 'MediaGallery' },
  params: {
    galleryOrientation: 'Default',
  },
  fields: {
    locationPlaceholderText: {
      value: 'Enter Location',
    },
    newsletterAcceptanceText: {
      value:
        'I would like to receive my local mosquito forecast and confirm that I am 18 years or older and have read the privacy notice.',
    },
    backgroundImage: {
      value: {
        src: 'https://edge.sitecorecloud.io/scjohnsonan1996-dart-dev-0055/media/project/dart/off/dev/forecast/offcast-promo-bg.gif?h=861&iar=0&w=1440',
        alt: 'Background Image',
        width: '1440',
        height: '861',
        extension: 'gif',
      },
    },
    disableCaptcha: {
      value: true,
    },
    emailPlaceholderText: {
      value: 'Enter Email Address',
    },
    primaryCTA: {
      value: {
        text: 'Subscribe now',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: '',
        target: '',
        querystring: '',
        id: '{69BB2FF7-2C90-4294-96C2-55F10E07CACD}',
        href: '/en-US/Dev/Off-Cast-Thank-You',
      },
    },
    title: {
      value: 'Get your local 7-day mosquito forecast weekly',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
