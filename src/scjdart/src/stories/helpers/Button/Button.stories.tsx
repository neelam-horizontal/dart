// Global
import iconData from '../../../../public/assets/google-material-symbols/icons.json';
import type { Meta, StoryObj } from '@storybook/react';

// Local
import Button from 'helpers/Button/Button';
import defaultData, {
  disabled,
  iconLeft,
  iconOnly,
  iconRight,
  loading,
  outline,
  text,
} from './Button.mock-data';

const BUTTON_COLORS = ['brand', 'tonal', 'white'];

const BUTTON_SIZES = ['large', 'compressed'];

const BUTTON_TYPES = ['filled', 'outline', 'text'];

const TARGETS = ['_blank', '_self', '_parent', '_top'];

const iconOptions = iconData;

const meta: Meta<typeof Button> = {
  argTypes: {
    auto: {
      control: 'boolean',
      defaultValue: false,
      description: 'Determines if the button has a minimum width or sizes to fit its content.',
    },
    color: {
      control: 'select',
      defaultValue: 'brand',
      description: 'The display color of the button.',
      options: BUTTON_COLORS,
    },
    disabled: {
      control: 'boolean',
      defaultValue: false,
      description: 'A flag indicated the enabled/disabled state of the button.',
    },
    href: {
      description: 'A URL to be used as the destination when the button is used as an anchor tag.',
    },
    iconLeft: {
      control: 'select',
      description: "Specifies an icon to appear to the left of the button's label.",
      options: iconOptions,
    },
    iconRight: {
      control: 'select',
      description: "Specifies an icon to appear to the right of the button's label.",
      options: iconOptions,
    },
    id: {
      description: 'The value of the "id" attribute to be added to the rendered element.',
    },
    label: {
      defaultValue: 'Button',
      description: "The button's label.",
    },
    loading: {
      control: 'boolean',
      defaultValue: false,
      description: 'A flag indicated the not loading/loading state of the button.',
    },
    onClick: {
      description: 'A function defining a click handler for the button.',
    },
    ref: {
      description: 'A React hook to be assigned to the button.',
    },
    size: {
      control: 'select',
      defaultValue: 'large',
      description: 'The display size of the button.',
      options: BUTTON_SIZES,
    },
    tag: {
      control: 'select',
      defaultValue: 'button',
      description: 'The HTML tag as which the button will be rendered.',
      options: ['a', 'button'],
    },
    target: {
      control: 'select',
      description: '',
      options: TARGETS,
    },
    title: {
      description: 'The value of the "title" attribute to be added to the rendered element.',
    },
    type: {
      control: 'select',
      defaultValue: 'filled',
      description: 'The display type of the button.',
      options: BUTTON_TYPES,
    },
  },
  component: Button,
  parameters: {
    backgrounds: {
      default: 'Dark',
    },
  },
  tags: ['autodocs'],
  title: 'Helpers/General/Button',
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Filled: Story = {
  args: {
    ...defaultData,
  },
};

export const Disabled: Story = {
  args: {
    ...disabled,
  },
};

export const IconLeft: Story = {
  args: {
    ...iconLeft,
  },
};

export const IconOnly: Story = {
  args: {
    ...iconOnly,
  },
};

export const IconRight: Story = {
  args: {
    ...iconRight,
  },
};

export const Loading: Story = {
  args: {
    ...loading,
  },
};

export const Outline: Story = {
  args: {
    ...outline,
  },
};

export const Text: Story = {
  args: {
    ...text,
  },
};
