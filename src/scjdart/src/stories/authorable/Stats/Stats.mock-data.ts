// Local
import { StatsListProps } from 'components/authorable/Stats/Stats';

// Realistically this is going to have a lot more data from Sitecore or XM Cloud, but this is a good example mock data set.
const defaultData: StatsListProps = {
  rendering: { componentName: 'Stats' },
  params: {
    theme: 'Dark',
    DynamicPlaceholderId: '1',
    FieldNames: 'Default',
  },
  fields: {
    backgroundImage: {
      value: {
        src: './fpo/components-authorable-Stats Brand=Off.png',
        alt: 'Stats Background Image',
        width: '1440',
        height: '237',
        extension: 'png',
      },
    },
    description: {
      value:
        'Brief description text. Amet illo nemo quaerat delectus rerum corrupti laudantium accusantium.',
    },
    invertStyling: {
      value: false,
    },
    stats: [
      {
        id: 'f3fcb52d-668c-47cb-8c3c-f95c2a740cbe',
        url: '/Data/Stats/Stats-List-1/Stats-1',
        name: 'Stats 1',
        displayName: 'Stats 1',
        fields: {
          statCallout: {
            value: 'Stat Callout',
          },
          statLabel: {
            value: '00%',
          },
        },
      },
      {
        id: '2682bec3-fb2b-4d3e-a8fa-544558263973',
        url: '/Data/Stats/Stats-List-1/Stats-2',
        name: 'Stats 2',
        displayName: 'Stats 2',
        fields: {
          statCallout: {
            value: 'Stat Callout',
          },
          statLabel: {
            value: '00%',
          },
        },
      },
      {
        id: '7404617a-caca-4cf4-b0f7-8589405c973e',
        url: '/Data/Stats/Stats-List-1/Stats-3',
        name: 'Stats 3',
        displayName: 'Stats 3',
        fields: {
          statCallout: {
            value: 'Stat Callout',
          },
          statLabel: {
            value: '00%',
          },
        },
      },
      {
        id: 'dc88882e-c838-4be3-893e-eeeac77adeec',
        url: '/Data/Stats/Stats-List-1/Stats-4',
        name: 'Stats 4',
        displayName: 'Stats 4',
        fields: {
          statCallout: {
            value: 'Stat Callout',
          },
          statLabel: {
            value: '00%',
          },
        },
      },
      {
        id: '5ab4e8b2-859e-44e7-97bf-b8015ed6c359',
        url: '/Data/Stats/Stats-List-1/Stats-5',
        name: 'Stats 5',
        displayName: 'Stats 5',
        fields: {
          statCallout: {
            value: 'Stat Callout',
          },
          statLabel: {
            value: '00%',
          },
        },
      },
      {
        id: '47ed6e5f-2d82-4452-96dc-e4cc3e1ae305',
        url: '/Data/Stats/Stats-List-1/Stats-6',
        name: 'Stats 6',
        displayName: 'Stats 6',
        fields: {
          statCallout: {
            value: 'Stat Callout',
          },
          statLabel: {
            value: '00%',
          },
        },
      },
    ],
    title: {
      value: 'Stat Section',
    },
    enablePattern: {
      value: true,
    },
  },
};

export const noData = {
  rnder: {},
  params: [],
};

export default defaultData;
