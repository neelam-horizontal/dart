// Global
import type { Meta, StoryObj } from '@storybook/react';

// Lib
import { expandObj, flattenObj } from 'lib/object-parser';

// Local

import defaultData from './ProductCard.mock-data';
import ProductCard, { ProductCardProps } from 'components/authorable/ProductCard/ProductCard';

const meta: Meta<typeof ProductCard> = {
  component: ProductCard,

  title: 'Authorable/Cards/Product Card',
};

export default meta;

type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  render: (args) => {
    return <ProductCard {...(expandObj({ ...args }) as ProductCardProps)} />;
  },
  args: {
    ...flattenObj(defaultData),
  },
};
