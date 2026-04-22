// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import BackToTop, { BackToTopProps } from 'components/BackToTop/BackToTop';
import defaultData from './BackToTop.mock-data';

const meta: Meta<typeof BackToTop> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'params.enableRTL': {
      control: 'radio',
      options: ['1', '2'],
    },
  },
  component: BackToTop,
  tags: ['autodocs'],
  title: 'Helpers/General/Back to Top',
};

export default meta;

type Story = StoryObj<typeof BackToTop>;

export const Default: Story = {
  render: (args) => {
    return <BackToTop {...(expandObj({ ...args }) as BackToTopProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
