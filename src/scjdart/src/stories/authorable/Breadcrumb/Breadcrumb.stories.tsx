// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData from './Breadcrumb.mock-data';
import Breadcrumb from 'components/authorable/Breadcrumb/Breadcrumb';
import { BreadcrumbDataType } from 'components/authorable/Breadcrumb/Breadcrumb.types';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Authorable/Landmarks/Breadcrumb',
  component: Breadcrumb,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
  render: (args) => {
    return <Breadcrumb {...(expandObj({ ...args }) as BreadcrumbDataType)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
