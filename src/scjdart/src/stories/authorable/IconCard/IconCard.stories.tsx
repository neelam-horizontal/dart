// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData from './IconCard.mock-data';
import IconCard, { IconCardListProps } from 'components/authorable/IconCard/IconCard';

const THEME_OPTION = ['Light', 'Dark'];

const meta: Meta<typeof IconCard> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'fields.disclaimerText.value': {
      control: 'text',
    },
    'fields.iconCards': {
      description: 'An array of Card objects to be presented to the user.',
    },
    'fields.description.value': {
      description: 'The description for the component.',
    },
    'fields.primaryCTA.value.anchor': {
      description: "The target anchor for the link that is the component's primary CTA.",
    },
    'fields.primaryCTA.value.class': {
      table: {
        disable: true,
      },
    },
    'fields.primaryCTA.value.href': {
      description: "The destination URL for the link that is the component's primary CTA.",
    },
    'fields.primaryCTA.value.id': {
      description: "The ID for the link that is the component's primary CTA.",
    },
    'fields.primaryCTA.value.target': {
      control: 'select',
      defaultValue: '_self',
      description: "The target of the link that is the component's primary CTA.",
      options: ['_blank', '_self', '_parent', '_top'],
    },
    'fields.primaryCTA.value.text': {
      description: "The text for the link that is the component's primary CTA.",
    },
    'fields.primaryCTA.value.title': {
      description: "The title for the link that is the component's primary CTA.",
    },
    'fields.title.value': {
      description: 'The title for the component.',
    },
    'params.alignCTA': {
      control: 'select',
      defaultValue: 'TopRight',
      description: 'The position of the components primary CTA.',
      options: ['BottomCenter', 'TopRight'],
    },
    'params.alignIcon': {
      control: 'select',
      defaultValue: 'TopLeft',
      description: "The position of the each card's icon.",
      options: ['SideLeft', 'TopLeft', 'TopCenter'],
    },
    'params.grid': {
      control: 'select',
      defaultValue: '4column',
      description: 'The number of columns used when rendering content.',
      options: ['2column', '3column', '4column'],
    },
    'params.theme': {
      control: 'select',
      description: 'themes',
      options: THEME_OPTION,
    },
  },
  component: IconCard,
  parameters: {},
  tags: ['autodocs'],
  title: 'Authorable/Cards/Icon Card',
};

export default meta;

type Story = StoryObj<typeof IconCard>;

export const Default: Story = {
  render: (args) => {
    return <IconCard {...(expandObj({ ...args }) as IconCardListProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
