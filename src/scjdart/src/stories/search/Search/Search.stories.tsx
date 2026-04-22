// Global
import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { WidgetsProvider } from '@sitecore-search/react';

// Local
import SearchWidget from 'src/widgets/Search';

const meta: Meta<typeof SearchWidget> = {
  argTypes: {},
  component: SearchWidget,
  title: 'Sitecore Search/Search',
  // Skip tests because it has a dependency on Sitecore Search and will change based on search results.
  tags: ['no-tests'],
};

export default meta;

type Story = StoryObj<typeof SearchWidget>;

export const Default: Story = {
  render: () => {
    return (
      <WidgetsProvider
        env="prod"
        customerKey="252197915-217460739"
        apiKey="01-40ccdb83-0a31691421c74414063e70b60398c13b729c3c82"
        publicSuffix={true}
      >
        <SearchWidget
          rfkId={'rfkid_11'}
          autoSuggestionItems={5}
          searchPlaceholderText="Search"
          resultSuggestionItems={5}
          defaultValue=""
        />
      </WidgetsProvider>
    );
  },
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: {
        /* eslint-disable @typescript-eslint/no-explicit-any */
        push(...args: any[]) {
          // Custom logic can go here
          // This logs to the Actions panel
          action('nextNavigation.push')(...args);
          // Return whatever you want here
          return Promise.resolve(true);
        },
      },
    },
  },
};
