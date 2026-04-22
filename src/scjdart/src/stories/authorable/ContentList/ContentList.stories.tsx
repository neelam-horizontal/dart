// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import ContentList, { ContentListProps } from 'components/authorable/ContentList/ContentList';
import defaultData from './ContentList.mock-data';

const meta: Meta<typeof ContentList> = {
  title: 'Authorable/ContentList',
  component: ContentList,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof ContentList>;

export const Default: Story = {
  render: (args) => {
    return <ContentList {...(expandObj({ ...args }) as ContentListProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
