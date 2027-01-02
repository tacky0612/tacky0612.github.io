import type { Meta, StoryObj } from '@storybook/react';
import Layout from './Layout';

const meta = {
  title: 'Layout/Layout',
  component: Layout,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Layout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    current: 'home',
    children: <p className="mx-auto max-w-[1200px] px-6 py-16">ページの中身がここに入ります。</p>,
  },
};
