// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import ArticleCallout, {
  ArticleCalloutProps,
} from 'components/authorable/ArticleCallout/ArticleCallout';
import defaultData from './ArticleCallout.mock-data';

const meta: Meta<typeof ArticleCallout> = {
  title: 'Authorable/Article Callout',
  component: ArticleCallout,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof ArticleCallout>;

export const Default: Story = {
  render: (args) => {
    return <ArticleCallout {...(expandObj({ ...args }) as ArticleCalloutProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
