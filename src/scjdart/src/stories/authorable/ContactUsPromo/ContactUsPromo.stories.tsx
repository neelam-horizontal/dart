// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import ContactUsPromo, {
  ContactUsPromoProps,
} from 'components/authorable/ContactUsPromo/ContactUsPromo';

import defaultData from './ContactUsPromo.mock-data';

const meta: Meta<typeof ContactUsPromo> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'fields.ContactUsPromoDescription.value': {
      description: "The component's body text.",
      name: 'Body Text',
    },
    'fields.ContactUsPromoTitle.value': {
      description: "The component's ContactUsPromo text.",
      name: 'ContactUsPromo',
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
  component: ContactUsPromo,
  title: 'Authorable/Contact Us Promo',
};

export default meta;

type Story = StoryObj<typeof ContactUsPromo>;

export const Default: Story = {
  render: (args) => {
    return <ContactUsPromo {...(expandObj({ ...args }) as ContactUsPromoProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
