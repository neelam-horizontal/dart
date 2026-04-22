// Global
import type { Meta, StoryObj } from '@storybook/react';
import { SitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';

// Local
import ArticleRelatedProducts from 'components/authorable/ArticleRelatedProducts/ArticleRelatedProducts';
import defaultData from './ArticleRelatedProducts.mock-data';
import { componentBuilder } from 'temp/componentBuilder';

const meta: Meta<typeof ArticleRelatedProducts> = {
  title: 'Authorable/Article Related Products',
  component: ArticleRelatedProducts,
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
};

export default meta;

type Story = StoryObj<typeof ArticleRelatedProducts>;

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
