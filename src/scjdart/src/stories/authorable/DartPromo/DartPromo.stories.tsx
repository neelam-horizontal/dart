// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData from './DartPromo.mock-data';
import DartPromo, { PromoProps } from 'components/authorable/DartPromo/DartPromo';

const meta: Meta<typeof DartPromo> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'fields.description.value': {
      description: "The component's descriptive text.",
      name: 'Description',
    },
    'fields.headline.value': {
      description: "The component's headline text.",
      name: 'Headline',
    },
    'fields.image.value.alt': {
      description: 'The alt text for the optional image.',
      name: 'Image Alt Text',
    },
    'fields.image.value.height': {
      description: 'The height in pixels for the optional image.',
      name: 'Image Height (px)',
    },
    'fields.image.value.src': {
      description: 'The URI for the optional image.',
      name: 'Image URI',
    },
    'fields.image.value.width': {
      description: 'The width in pixels for the optional image.',
      name: 'Image Width (px)',
    },
    'fields.label.id': {
      table: {
        disable: true,
      },
    },
    'fields.label.displayName': {
      table: {
        disable: true,
      },
    },
    'fields.label.fields.link.value.href': {
      table: {
        disable: true,
      },
    },
    'fields.label.fields.title.value': {
      description: "The text for the component's label.",
      name: 'Label Text',
    },
    'fields.label.name': {
      table: {
        disable: true,
      },
    },
    'fields.label.url': {
      table: {
        disable: true,
      },
    },
    'fields.primaryCTA.value.anchor': {
      control: 'text',
      description: "The named anchor for the component's primary CTA when used as an anchor link.",
      name: 'Primary CTA Anchor',
    },
    'fields.primaryCTA.value.class': {
      table: {
        disable: true,
      },
    },
    'fields.primaryCTA.value.href': {
      control: 'text',
      description:
        'A URL to be used as the destination when the primary CTA is used as an anchor tag.',
      name: 'Primary CTA Href',
    },
    'fields.primaryCTA.value.id': {
      control: 'text',
      description: 'The value of the "id" attribute to be added to the primary CTA.',
      name: 'Primary CTA ID',
    },
    'fields.primaryCTA.value.linktype': {
      table: {
        disable: true,
      },
    },
    'fields.primaryCTA.value.querystring': {
      table: {
        disable: true,
      },
    },
    'fields.primaryCTA.value.target': {
      control: 'select',
      default: '_blank',
      description: "The target window for the component's primary CTA when used as an anchor link.",
      name: 'Primary CTA Target',
      options: ['_blank', '_self', '_parent', '_top'],
    },
    'fields.primaryCTA.value.text': {
      control: 'text',
      description: "The display text for the component's primary CTA.",
      name: 'Primary CTA Text',
    },
    'fields.primaryCTA.value.title': {
      control: 'text',
      description: 'The value of the "title" attribute to be added to the primary CTA.',
      name: 'Primary CTA Title',
    },
    'fields.secondaryCTA.value.anchor': {
      description:
        "The named anchor for the component's secondary CTA when used as an anchor link.",
      name: 'Secondary CTA Anchor',
    },
    'fields.secondaryCTA.value.class': {
      table: {
        disable: true,
      },
    },
    'fields.secondaryCTA.value.href': {
      description:
        'A URL to be used as the destination when the secondary CTA is used as an anchor tag.',
      name: 'Secondary CTA Href',
    },
    'fields.secondaryCTA.value.id': {
      description: 'The value of the "id" attribute to be added to the secondary CTA.',
      name: 'Secondary CTA ID',
    },
    'fields.secondaryCTA.value.linktype': {
      table: {
        disable: true,
      },
    },
    'fields.secondaryCTA.value.querystring': {
      table: {
        disable: true,
      },
    },
    'fields.secondaryCTA.value.target': {
      control: 'select',
      default: '_blank',
      description:
        "The target window for the component's secondary CTA when used as an anchor link.",
      name: 'Secondary CTA Target',
      options: ['_blank', '_self', '_parent', '_top'],
    },
    'fields.secondaryCTA.value.text': {
      description: "The display text for the component's secondary CTA.",
      name: 'Secondary CTA Text',
    },
    'fields.secondaryCTA.value.title': {
      description: 'The value of the "title" attribute to be added to the secondary CTA.',
      name: 'Secondary CTA Title',
    },
    'fields.video.value': {
      description: 'The URI for the optional video asset.',
      name: 'Video URI',
    },
    'params.alignContent': {
      control: 'select',
      defaultValue: 'Left',
      description: 'The alignment value for the component.',
      name: 'Alignment',
      options: ['Center', 'Left', 'Right'],
    },
    'params.backgroundColor': {
      control: 'select',
      defaultValue: 'Default',
      description: 'The color variant for the component.',
      name: 'Color Variant',
      options: ['BrandColor', 'Default', 'Light'],
    },
    'params.DynamicPlaceholderId': {
      table: {
        disable: true,
      },
    },
    'params.FieldNames': {
      table: {
        disable: true,
      },
    },
    'params.GridParameters': {
      table: {
        disable: true,
      },
    },
    'rendering.componentName': {
      table: {
        disable: true,
      },
    },
  },
  component: DartPromo,
  parameters: {
    mockData: [
      {
        method: 'GET',
        response: { buttonIcons: true, maintenanceMode: false },
        status: 200,
        url: '/api/feature-flags',
      },
    ],
  },
  tags: ['autodocs'],
  title: 'Authorable/DartPromo',
};

export default meta;

type Story = StoryObj<typeof DartPromo>;

export const Default: Story = {
  render: (args) => {
    return <DartPromo {...(expandObj({ ...args }) as PromoProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
