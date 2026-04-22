import { BreadcrumbDataType } from 'components/authorable/Breadcrumb/Breadcrumb.types';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: BreadcrumbDataType = {
  staticProps: {
    currentPage: {
      breadcrumbTitle: {
        jsonValue: {
          value: 'Vanilla Dev Accordion',
        },
      },
      pageUrl: {
        link: '/dev/accordion',
      },
      disabledLinkNames: {
        names: [],
        pageUrl: {
          link: '',
        },
      },
      ancestors: [
        {
          breadcrumbTitle: {
            jsonValue: {
              value: 'Dev',
            },
          },
          pageUrl: {
            link: '/dev',
          },
          disabledLinkNames: {
            names: [],
            pageUrl: {
              link: '',
            },
          },
        },
        {
          breadcrumbTitle: {
            jsonValue: {
              value: 'Home',
            },
          },
          pageUrl: {
            link: '/',
          },
          disabledLinkNames: {
            names: [],
            pageUrl: {
              link: '',
            },
          },
        },
      ],
    },
  },
  rendering: {
    componentName: 'Breadcrumb',
    dataSource: '',
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
