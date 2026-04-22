// Global
import type { Meta, StoryObj } from '@storybook/react';

// Local
import Container from 'components/authorable/Layout/DartContainer/DartContainer';

const meta: Meta<typeof Container> = {
  title: 'Layout/Container',
  component: Container,
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Default: Story = {
  render: () => (
    <Container>
      <div className="bg-grayscale-200 p-5">
        <p className="mb-2">
          This is an example of a container; a component for fixing an element&apos;s width to the
          current breakpoint.
        </p>
        <p>
          Because it is a layout component, it has no intrinsic white space; margins and paddings
          should be determined by content placed inside the container.
        </p>
      </div>
    </Container>
  ),
};
