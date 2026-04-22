// Global
import type { Meta, StoryObj } from '@storybook/react';
import { WidgetsProvider } from '@sitecore-search/react';

// Local
import SearchResultsWithInputWidget from 'src/widgets/SearchResultsWithInput';
import defaultData from './SearchResultsWithInput.mock-data'; // for example only, not wired up, actual data being pulled from ZiplocUSDev source
console.log(defaultData);

const meta: Meta<typeof SearchResultsWithInputWidget> = {
  argTypes: {},
  component: SearchResultsWithInputWidget,
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
  title: 'Sitecore Search/Search Results with Input',
  // Skip tests because it has a dependency on Sitecore Search and will change based on search results.
  tags: ['no-tests'],
};

export default meta;

type Story = StoryObj<typeof SearchResultsWithInputWidget>;

export const Default: Story = {
  render: () => {
    return (
      <WidgetsProvider
        env="prod"
        customerKey="252197915-217460739"
        apiKey="01-40ccdb83-0a31691421c74414063e70b60398c13b729c3c82"
        publicSuffix={true}
      >
        <SearchResultsWithInputWidget rfkId={'rfkid_10'} defaultItemsPerPage={6} />
      </WidgetsProvider>
    );
  },
};
