// Global
import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { WidgetsProvider } from '@sitecore-search/react';

// Local
import SearchPreviewWidget from 'src/widgets/SearchPreview';

const meta: Meta<typeof SearchPreviewWidget> = {
  argTypes: {},
  component: SearchPreviewWidget,
  title: 'Sitecore Search/Search Preview',
  // Skip tests because it has a dependency on Sitecore Search and will change based on search results.
  tags: ['no-tests'],
};

export default meta;

type Story = StoryObj<typeof SearchPreviewWidget>;

export const Default: Story = {
  render: () => {
    return (
      <WidgetsProvider
        env="prod"
        customerKey="252197915-217460739"
        apiKey="01-40ccdb83-0a31691421c74414063e70b60398c13b729c3c82"
        publicSuffix={true}
      >
        <SearchPreviewWidget
          rfkId={'rfkid_11'}
          searchPlaceholderText="Search"
          defaultValue=""
          autoSuggestionItems={5}
          resultSuggestionItems={5}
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
