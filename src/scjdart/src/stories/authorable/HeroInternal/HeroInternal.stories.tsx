// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData, { noCtaData } from './HeroInternal.mock-data';
import HeroInternal, { HeroInternalProps } from 'components/authorable/HeroInternal/HeroInternal';

//process.env.JSS_APP_NAME = 'Foo';

const meta: Meta<typeof HeroInternal> = {
  argTypes: {},
  component: HeroInternal,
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
  tags: ['autodocs'],
  title: 'Authorable/Heroes/Internal Hero',
};

export default meta;

type Story = StoryObj<typeof HeroInternal>;

export const Default: Story = {
  render: (args) => {
    return <HeroInternal {...(expandObj({ ...args }) as HeroInternalProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};

export const NoCta: Story = {
  render: (args) => {
    return <HeroInternal {...(expandObj({ ...args }) as HeroInternalProps)} />;
  },
  args: {
    ...flattenObj(noCtaData),
  },
};
