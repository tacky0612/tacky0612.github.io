import type { Meta, StoryObj } from '@storybook/react';
import Projects from './Projects';

const meta = {
  title: 'Sections/Projects',
  component: Projects,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Projects>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
