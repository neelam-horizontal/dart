// Global
import type { Meta, StoryObj } from '@storybook/react';
import { Environment, WidgetsProvider } from '@sitecore-search/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import defaultData from './Header.mock-data';
import Header, { HeaderGQLinks } from 'components/authorable/Header/Header';
import jssConfig from 'src/temp/config';

const meta: Meta<typeof Header> = {
  argTypes: {},
  component: Header,
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
  title: 'Authorable/Landmarks/Header',
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {
  render: (args) => {
    return (
      <WidgetsProvider
        env={jssConfig.sitecoreSearchEnv as Environment}
        customerKey={jssConfig.sitecoreSearchCustomerKey}
        apiKey={jssConfig.sitecoreSearchApiKey}
        publicSuffix={true}
      >
        <Header {...(expandObj({ ...args }) as HeaderGQLinks)} />
      </WidgetsProvider>
    );
  },
  args: {
    ...flattenObj(defaultData),
  },
};
