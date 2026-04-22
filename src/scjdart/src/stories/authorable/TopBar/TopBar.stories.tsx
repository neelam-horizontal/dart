// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData from './TopBar.mock-data';
import TopBar, { TopBarProps } from 'components/authorable/TopBar/TopBar';
const THEME_OPTION = ['Light', 'Dark'];

const meta: Meta<typeof TopBar> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'params.theme': {
      control: 'select',
      description: 'themes',
      options: THEME_OPTION,
    },
  },
  component: TopBar,
  title: 'Authorable/Top Bar',
};

export default meta;

type Story = StoryObj<typeof TopBar>;

export const Default: Story = {
  render: (args) => {
    return <TopBar {...(expandObj({ ...args }) as TopBarProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
