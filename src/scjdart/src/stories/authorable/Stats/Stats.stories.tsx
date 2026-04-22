// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData from './Stats.mock-data';
import Stats, { StatsListProps } from 'components/authorable/Stats/Stats';

const THEME_OPTION = ['Light', 'Dark'];

const meta: Meta<typeof Stats> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'params.theme': {
      control: 'select',
      description: 'themes',
      options: THEME_OPTION,
    },
  },
  component: Stats,
  title: 'Authorable/Stats',
};

export default meta;

type Story = StoryObj<typeof Stats>;

export const Default: Story = {
  render: (args) => {
    return <Stats {...(expandObj({ ...args }) as StatsListProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
