import { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '.';

const meta = {
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Texto do botão',
    variant: 'default',
    size: 'sm',
  },
};

export const Danger: Story = {
  args: {
    children: 'Texto do botão',
    variant: 'danger',
    size: 'sm',
  },
};
