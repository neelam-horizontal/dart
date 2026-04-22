/* eslint-disable  @typescript-eslint/no-explicit-any */
// TODO: Figure out which are the correct types to replace the "any" type definitions in this file.

// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import Label, { ColorTypes, LabelProps } from 'helpers/Label/Label';
import { label, linkLabel, BackgroundColors } from './Label.mock-data';

const meta: Meta<typeof Label> = {
  component: Label,
  parameters: {
    backgrounds: {
      default: 'Dark',
    },
  },
  tags: ['autodocs'],
  title: 'Helpers/General/Label',
};

export default meta;

type Story = StoryObj<typeof Label>;

export const Default: Story = ({ color, ...args }: { color: ColorTypes }) => {
  const backgroundColor: BackgroundColors = color === 'white' ? 'bg-[#ffffff]' : 'bg-[#191b1c]';

  return (
    <Label
      {...(expandObj({ ...args }) as LabelProps)}
      backgroundColor={backgroundColor}
      color={color}
    />
  );
};

Default.args = {
  ...flattenObj(label),
};

Default.argTypes = {
  color: {
    control: {
      type: 'radio',
      options: ['color', 'white'],
    },
  },
  backgroundColor: {
    table: { disable: true },
  },
};

export const LinkLabel: Story = ({ color, ...args }: { color: ColorTypes }) => {
  const backgroundColor: BackgroundColors = color === 'white' ? 'bg-[#ffffff]' : 'bg-[#191b1c]';

  return (
    <Label
      {...(expandObj({ ...args }) as LabelProps)}
      backgroundColor={backgroundColor}
      color={color}
    />
  );
};

LinkLabel.args = {
  ...flattenObj(linkLabel),
  color: 'white',
};

LinkLabel.argTypes = {
  color: {
    control: {
      type: 'radio',
      options: ['color', 'white'],
    },
  },
  backgroundColor: {
    table: { disable: true },
  },
};
