import { ContentListProps } from 'components/authorable/ContentList/ContentList';

const defaultData: ContentListProps = {
  params: { styles: 'col-12 ' },
  rendering: { componentName: 'ContentList' },
  fields: {
    contentListItems: [
      {
        name: 'Content List Item',
        fields: {
          description: {
            value:
              'Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum.',
          },
          icon: {
            value: 'done',
          },
          title: {
            value: 'Content 1',
          },
        },
      },
      {
        name: 'Content List Item',
        fields: {
          description: {
            value:
              'Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum.',
          },
          icon: {
            value: 'done',
          },
          title: {
            value: 'Content 2',
          },
        },
      },
      {
        name: 'Content List Item',
        fields: {
          description: {
            value:
              'Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum.',
          },
          icon: {
            value: 'done',
          },
          title: {
            value: 'Content 3',
          },
        },
      },
      {
        name: 'Content List Item',
        fields: {
          description: {
            value:
              'Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum.',
          },
          icon: {
            value: 'done',
          },
          title: {
            value: 'Content 4',
          },
        },
      },
      {
        name: 'Content List Item',
        fields: {
          description: {
            value:
              'Corem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum.',
          },
          icon: {
            value: 'done',
          },
          title: {
            value: 'Content 5',
          },
        },
      },
    ],
    description: {
      value:
        'Lorem ipsum dolor sit amet consectetur. Consequat at morbi nunc nec tortor nunc.\r\nBorem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
    header: {
      value: 'Category Content List',
    },
    subHeader: {
      value: 'Borem ipsum dolor sit amet, consectetur adipiscing elit.',
    },
  },
};

export default defaultData;
