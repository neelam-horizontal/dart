// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import MediaGallery, { MediaGalleryProps } from 'components/authorable/MediaGallery/MediaGallery';
import defaultData from './MediaGallery.mock-data';

const meta: Meta<typeof MediaGallery> = {
  argTypes: {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    'params.galleryOrientation': {
      control: 'select',
      options: ['Default', 'MasonryVertical', 'MasonryHorizontal'],
    },
  },
  component: MediaGallery,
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
  title: 'Authorable/Media Gallery',
  tags: ['no-tests'],
};

export default meta;

type Story = StoryObj<typeof MediaGallery>;

export const Default: Story = {
  render: (args) => {
    return <MediaGallery {...(expandObj({ ...args }) as MediaGalleryProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
