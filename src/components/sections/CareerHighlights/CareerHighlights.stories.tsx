import type { Meta, StoryObj } from '@storybook/react';
import CareerHighlights from './CareerHighlights';

const meta = {
  title: 'Sections/CareerHighlights',
  component: CareerHighlights,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CareerHighlights>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
