// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local
import Footer, { FooterGQLinks } from 'components/authorable/Footer/Footer';
import defaultData from './Footer.mock-data';

const meta: Meta<typeof Footer> = {
  title: 'Authorable/Landmarks/Footer',
  component: Footer,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof Footer>;

export const Default: Story = {
  render: (args: Record<string, unknown>) => {
    return <Footer {...(expandObj({ ...args }) as FooterGQLinks)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
