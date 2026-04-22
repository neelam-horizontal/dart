// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import GenericCard, { GenericCardProps } from 'components/authorable/GenericCard/GenericCard';
import defaultData from './GenericCard.mock-data';

const meta: Meta<typeof GenericCard> = {
  argTypes: {},
  component: GenericCard,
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
  title: 'Authorable/Cards/Generic Card',
};

export default meta;

type Story = StoryObj<typeof GenericCard>;

export const Default: Story = {
  render: (args) => {
    return <GenericCard {...(expandObj({ ...args }) as GenericCardProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
