// Global
import type { Meta, StoryObj } from '@storybook/react';
import { SitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';

// Local
import ShareButton from 'helpers/ShareButton/ShareButton';
import defaultData from './ShareButton.mock-data';
import { componentBuilder } from 'temp/componentBuilder';

const meta: Meta<typeof ShareButton> = {
  component: ShareButton,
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
  title: 'Helpers/General/Share Button',
};

export default meta;

type Story = StoryObj<typeof ShareButton>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="h-[360px] text-center">
        <SitecoreContext
          componentFactory={componentBuilder.getComponentFactory()}
          layoutData={defaultData}
        >
          <Story />
        </SitecoreContext>
      </div>
    ),
  ],
};
