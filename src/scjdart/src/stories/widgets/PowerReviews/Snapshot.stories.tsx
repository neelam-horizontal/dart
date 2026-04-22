// SEE: https://help.powerreviews.com/hc/en-us/articles/7482912122395-Adding-Reviews-PDPs
// SEE: https://ui.powerreviews.com/navigator/simple.html

// Global
import type { Meta, StoryObj } from '@storybook/react';

const PWR_CONNECTION_DATA = {
  dev: {
    api_key: 'ab06efd1-413c-4e05-b74c-904f1c3ab7ed',
    locale: 'en_US',
    merchant_group_id: '78570',
    merchant_id: '494336',
    page_id: '2ED24D92-6411-4C97-BE3E-33DF534CE90E',
  },
  prod: {
    api_key: '1325df10-0c1b-42c1-b573-b7fc2075f140',
    locale: 'en_US',
    merchant_group_id: '78852',
    merchant_id: '85250',
    page_id: '2ED24D92-6411-4C97-BE3E-33DF534CE90E',
  },
};

const meta: Meta = {
  argTypes: {},
  title: 'Widgets/PowerReviews',
};

export default meta;

type Story = StoryObj;

export const Snapshot: Story = {
  play: async () => {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    window.pwr =
      window.pwr ||
      function (...args: any) {
        (window.pwr.q = window.pwr.q || []).push(args);
      };

    window.pwr('render', {
      ...PWR_CONNECTION_DATA.dev,
      components: {
        ReviewDisplay: 'pr-reviewdisplay',
      },
    });
  },
  render: () => {
    return (
      <div id="pr-reviewdisplay">
        <h2 className="pr-review-heading" id="pr-review-heading">
          Ratings &amp; Reviews
        </h2>
      </div>
    );
  },
  tags: ['no-tests'],
};

export const Snippet: Story = {
  play: async () => {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    window.pwr =
      window.pwr ||
      function (...args: any) {
        (window.pwr.q = window.pwr.q || []).push(args);
      };

    window.pwr('render', {
      ...PWR_CONNECTION_DATA.dev,
      components: {
        ReviewSnippet: 'pr-reviewsnippet',
      },
    });
  },
  render: () => {
    return <div id="pr-reviewsnippet"></div>;
  },
  tags: ['no-tests'],
};
