// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import Headline, { HeadlineProps } from 'components/authorable/Headline/Headline';

import defaultData from './Headline.mock-data';

const meta: Meta<typeof Headline> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'fields.headlineDescription.value': {
      description: "The component's body text.",
      name: 'Body Text',
    },
    'fields.headlineTitle.value': {
      description: "The component's headline text.",
      name: 'Headline',
    },
    'params.alignContent': {
      control: 'select',
      defaultValue: 'Left',
      description: 'The text alignment for the component.',
      name: 'Alignment',
      options: ['Center', 'Left'],
    },
    'params.backgroundColor': {
      control: 'select',
      defaultValue: 'Default',
      description: 'The color variant for the component.',
      name: 'Color Variant',
      options: ['BrandColor', 'Default', 'Light'],
    },
    'rendering.componentName': {
      table: {
        disable: true,
      },
    },
  },
  component: Headline,
  title: 'Authorable/Headline',
};

export default meta;

type Story = StoryObj<typeof Headline>;

export const Default: Story = {
  render: (args) => {
    return <Headline {...(expandObj({ ...args }) as HeadlineProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
