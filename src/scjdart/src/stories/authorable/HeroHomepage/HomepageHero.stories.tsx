import type { Meta, StoryObj } from '@storybook/react';

import HomepageHero, { HomepageHeroProps } from 'components/authorable/HeroHomepage/HomepageHero';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

import defaultData from './HomepageHero.mock-data';

const meta: Meta<typeof HomepageHero> = {
  argTypes: {},
  component: HomepageHero,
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
  title: 'Authorable/Heroes/Homepage Hero',
};

export default meta;

type Story = StoryObj<typeof HomepageHero>;

export const Default: Story = {
  render: (args) => {
    return <HomepageHero {...(expandObj({ ...args }) as HomepageHeroProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
