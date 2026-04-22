// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import MosquitoForecastResult, {
  MosquitoForecastResultProps,
} from 'components/authorable/MosquitoForcast/MosquitoForecastResult';
import defaultData from './MosquitoForecastResult.mock-data';
import { GlobalProvider } from 'helpers/GlobalContext/globalContext';

const meta: Meta<typeof MosquitoForecastResult> = {
  title: 'Authorable/MosquitoForcast/MosquitoForecastResult',
  component: MosquitoForecastResult,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof MosquitoForecastResult>;

const defaultForcastResult = { rawIndexValue: [0] }; // to show offcast result component in storybook

export const Default: Story = {
  render: (args) => {
    return (
      <GlobalProvider defaultForecastData={defaultForcastResult}>
        <MosquitoForecastResult {...(expandObj({ ...args }) as MosquitoForecastResultProps)} />
      </GlobalProvider>
    );
  },
  args: {
    ...flattenObj(defaultData),
  },
};
