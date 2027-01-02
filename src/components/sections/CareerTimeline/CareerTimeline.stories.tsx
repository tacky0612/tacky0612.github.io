import type { Meta, StoryObj } from '@storybook/react';
import CareerTimeline from './CareerTimeline';

const meta = {
  title: 'Sections/CareerTimeline',
  component: CareerTimeline,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CareerTimeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
