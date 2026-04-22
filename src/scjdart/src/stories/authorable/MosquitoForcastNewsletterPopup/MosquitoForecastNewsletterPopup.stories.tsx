// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import MosquitoForecastNewsletterPopup, {
  MosquitoForecastNewsletterPopupProps,
} from 'components/authorable/MosquitoForcast/MosquitoForecastNewsletterPopup';
import defaultData from './MosquitoForecastNewsletterPopup.mock-data';

const meta: Meta<typeof MosquitoForecastNewsletterPopup> = {
  title: 'Authorable/MosquitoForcast/MosquitoForecastNewsletterPopup',
  component: MosquitoForecastNewsletterPopup,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof MosquitoForecastNewsletterPopup>;

export const Default: Story = {
  render: (args) => {
    return (
      <MosquitoForecastNewsletterPopup
        {...(expandObj({ ...args }) as MosquitoForecastNewsletterPopupProps)}
      />
    );
  },
  args: {
    ...flattenObj(defaultData),
  },
};
