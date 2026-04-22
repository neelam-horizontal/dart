// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import MosquitoForecastNewsletter, {
  MosquitoForecastNewsletterProps,
} from 'components/authorable/MosquitoForcast/MosquitoForecastNewsletter';
import defaultData from './MosquitoForecastNewsletter.mock-data';

const meta: Meta<typeof MosquitoForecastNewsletter> = {
  title: 'Authorable/MosquitoForcast/MosquitoForecastNewsletter',
  component: MosquitoForecastNewsletter,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof MosquitoForecastNewsletter>;

export const Default: Story = {
  render: (args) => {
    return (
      <MosquitoForecastNewsletter
        {...(expandObj({ ...args }) as MosquitoForecastNewsletterProps)}
      />
    );
  },
  args: {
    ...flattenObj(defaultData),
  },
};
