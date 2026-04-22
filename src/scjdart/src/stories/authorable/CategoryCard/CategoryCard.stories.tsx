// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local

import defaultData from './CategoryCard.mock-data';
import CategoryCard, { CategoryCardProps } from 'components/authorable/CategoryCard/CategoryCard';

const GRID_OPTIONS = ['2column', '3column', '4column'];
const LAYOUT_OPTIONS = ['Stacked', 'SidebySide'];

const meta: Meta<typeof CategoryCard> = {
  component: CategoryCard,

  title: 'Authorable/Cards/Category Card',
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'params.grid': {
      control: 'select',
      description: 'Specifies grid column',
      options: GRID_OPTIONS,
    },
    'params.alignContent': {
      control: 'select',
      description: 'Specifies stacked or side by side layout',
      options: LAYOUT_OPTIONS,
    },
  },
};

export default meta;

type Story = StoryObj<typeof CategoryCard>;

export const Default: Story = {
  render: (args) => {
    return <CategoryCard {...(expandObj({ ...args }) as CategoryCardProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
