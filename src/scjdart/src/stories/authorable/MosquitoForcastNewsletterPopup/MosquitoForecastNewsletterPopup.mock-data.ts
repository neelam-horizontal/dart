import { MosquitoForecastNewsletterPopupProps } from 'components/authorable/MosquitoForcast/MosquitoForecastNewsletterPopup';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: MosquitoForecastNewsletterPopupProps = {
  rendering: { componentName: 'MediaGallery' },
  params: {
    galleryOrientation: 'Default',
  },
  fields: {
    primaryCTA: {
      value: {
        text: 'Sign up now',
        anchor: '',
        linktype: 'internal',
        class: '',
        title: '',
        target: '',
        querystring: '',
        id: '{D25684E3-5E85-4F89-8413-7B3FAD448C31}',
        href: '/en-US/Dev/Off-Cast',
      },
    },
    title: {
      value: 'Get the mosquito forecast delivered to your inbox weekly',
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
