// Global
import type { Meta, StoryObj } from '@storybook/react';
import { SitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';

// Local
import ArticleVideo from 'components/authorable/ArticleVideo/ArticleVideo';
import defaultData from './ArticleVideo.mock-data';
import { componentBuilder } from 'temp/componentBuilder';

const meta: Meta<typeof ArticleVideo> = {
  title: 'Authorable/Article Video',
  component: ArticleVideo,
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
  tags: ['no-tests'],
};

export default meta;

type Story = StoryObj<typeof ArticleVideo>;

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
