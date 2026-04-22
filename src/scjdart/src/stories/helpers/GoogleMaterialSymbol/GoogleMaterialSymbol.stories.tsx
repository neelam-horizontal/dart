// Global
import iconData from '../../../../public/assets/google-material-symbols/icons.json';
import type { Meta, StoryObj } from '@storybook/react';

// Local
import GoogleMaterialSymbol from 'helpers/GoogleMaterialSymbol/GoogleMaterialSymbol';
import defaultData from './GoogleMaterialSymbol.mock-data';

const icons = iconData;
const styles = ['outlined', 'rounded', 'sharp'];

const meta: Meta<typeof GoogleMaterialSymbol> = {
  argTypes: {
    className: {
      description: 'CSS classes to be applied to the icon.',
    },
    fill: {
      control: 'radio',
      defaultValue: false,
      description: 'To fill or not to fill',
      options: [true, false],
    },
    icon: {
      control: 'select',
      defaultValue: 'cached',
      description: 'The icon to be displayed.',
      options: icons,
    },
    variant: {
      control: 'select',
      defaultValue: 'sharp',
      description: 'The icon variant to be displayed.',
      options: styles,
    },
  },
  component: GoogleMaterialSymbol,
  tags: ['autodocs'],
  title: 'Helpers/General/Google Material Symbol',
};

export default meta;

type Story = StoryObj<typeof GoogleMaterialSymbol>;

export const Default: Story = {
  args: {
    ...defaultData,
  },
};
