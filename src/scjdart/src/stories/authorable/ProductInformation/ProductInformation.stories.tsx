// Global
import type { Meta, StoryObj } from '@storybook/react';
import { SitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';

// Local
import defaultData from './ProductInformation.mock-data';
import { componentBuilder } from 'temp/componentBuilder';
import ProductInformation from 'components/ProductInformation/ProductInformation';

const meta: Meta<typeof ProductInformation> = {
  component: ProductInformation,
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
  title: 'Authorable/Product Information',
  tags: ['no-tests'],
};

export default meta;

type Story = StoryObj<typeof ProductInformation>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <SitecoreContext
        componentFactory={componentBuilder.getComponentFactory()}
        layoutData={defaultData}
      >
        <Story />
      </SitecoreContext>
    ),
  ],
};
