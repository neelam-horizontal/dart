// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData from './PullQuote.mock-data';
import PullQuote, { PullQuoteProps } from 'components/authorable/PullQuote/PullQuote';

const meta: Meta<typeof PullQuote> = {
  argTypes: {},
  component: PullQuote,
  title: 'Authorable/Pull Quote',
};

export default meta;

type Story = StoryObj<typeof PullQuote>;

export const Default: Story = {
  render: (args) => {
    return <PullQuote {...(expandObj({ ...args }) as PullQuoteProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
