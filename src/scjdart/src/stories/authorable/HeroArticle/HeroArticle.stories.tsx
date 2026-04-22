// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib

// Local
import defaultData from './HeroArticle.mock-data';
import HeroArticle from 'components/authorable/HeroArticle/HeroArticle';
import { SitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';
import { componentBuilder } from 'temp/componentBuilder';

//process.env.JSS_APP_NAME = 'Foo';

const meta: Meta<typeof HeroArticle> = {
  argTypes: {},
  component: HeroArticle,
  parameters: {},
  title: 'Authorable/Heroes/Article Hero',
};

export default meta;

type Story = StoryObj<typeof HeroArticle>;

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
