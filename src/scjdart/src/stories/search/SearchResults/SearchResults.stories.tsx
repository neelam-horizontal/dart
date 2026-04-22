// Global
import type { Meta, StoryObj } from '@storybook/react';
import { WidgetsProvider } from '@sitecore-search/react';

// Local
import SearchResultsWidget from 'src/widgets/SearchResults';
import defaultData from './SearchResults.mock-data';
console.log(defaultData);

const meta: Meta<typeof SearchResultsWidget> = {
  argTypes: {},
  component: SearchResultsWidget,
  title: 'Sitecore Search/Search Results',
  // Skip tests because it has a dependency on Sitecore Search and will change based on search results.
  tags: ['no-tests'],
};

export default meta;

type Story = StoryObj<typeof SearchResultsWidget>;

export const Default: Story = {
  render: () => {
    return (
      <WidgetsProvider
        env="prod"
        customerKey="252197915-217460739"
        apiKey="01-40ccdb83-0a31691421c74414063e70b60398c13b729c3c82"
        publicSuffix={true}
      >
        <SearchResultsWidget
          rfkId={'rfkid_10'}
          defaultSortType="featured_desc"
          defaultPage={1}
          defaultKeyphrase=""
          defaultItemsPerPage={10}
        />
      </WidgetsProvider>
    );
  },
};
