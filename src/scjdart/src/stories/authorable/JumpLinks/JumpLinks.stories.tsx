// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local

import defaultData from './JumpLinks.mock-data';
import JumpLinks, { JumpLinksProps } from 'components/authorable/JumpLinks/JumpLinks';

const ALIGNMENT_OPTIONS = ['Left', 'Right'];

const meta = {
  title: 'Authorable/Jump Links',
  component: JumpLinks,
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'params.alignment': {
      control: 'select',
      description: "Specifies an icon to appear to the right of the button's label.",
      options: ALIGNMENT_OPTIONS,
    },
  },
} satisfies Meta<typeof JumpLinks>;

export default meta;

type Story = StoryObj<typeof JumpLinks>;

export const Default: Story = {
  render: (args) => {
    return <JumpLinks {...(expandObj({ ...args }) as JumpLinksProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
