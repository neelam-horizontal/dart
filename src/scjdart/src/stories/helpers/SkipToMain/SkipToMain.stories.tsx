// Global
import type { Meta, StoryObj } from '@storybook/react';

// Local
import SkipToMain from 'helpers/SkipToMain/SkipToMain';

const meta: Meta<typeof SkipToMain> = {
  component: SkipToMain,
  tags: ['autodocs'],
  title: 'Helpers/General/Skip to Main',
};

export default meta;

type Story = StoryObj<typeof SkipToMain>;

export const Default: Story = {
  render: () => {
    return <SkipToMain />;
  },
};
