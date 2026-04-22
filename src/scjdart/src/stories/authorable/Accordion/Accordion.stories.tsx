// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import Accordion, { AccordionListProps } from 'components/authorable/Accordion/Accordion';

import defaultData from './Accordion.mock-data';

const ALIGNMENT_OPTIONS = ['Left', 'Right'];

const meta = {
  title: 'Authorable/Accordion',
  component: Accordion,
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'params.alignment': {
      control: 'select',
      description: "Specifies an icon to appear to the right of the button's label.",
      options: ALIGNMENT_OPTIONS,
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args) => {
    return <Accordion {...(expandObj({ ...args }) as AccordionListProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
