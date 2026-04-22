import type { Meta, StoryObj } from '@storybook/react';

import { Default as RTE, RTEProps } from 'components/authorable/RTE/RTE';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

import defaultData from './RTE.mock-data';

const meta: Meta<typeof RTE> = {
  title: 'Authorable/RTE',
  component: RTE,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof RTE>;

export const Default: Story = {
  render: (args) => {
    return <RTE {...(expandObj({ ...args }) as RTEProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
