// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import ArticleCard, { ArticleCardProps } from 'components/authorable/ArticleCard/ArticleCard';
import defaultData from './ArticleCard.mock-data';

const meta: Meta<typeof ArticleCard> = {
  title: 'Authorable/Cards/Article Card',
  component: ArticleCard,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof ArticleCard>;

export const Default: Story = {
  render: (args) => {
    return <ArticleCard {...(expandObj({ ...args }) as ArticleCardProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
