import type { Meta, StoryObj } from '@storybook/react';
import Certifications from './Certifications';

const meta = {
  title: 'Sections/Certifications',
  component: Certifications,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Certifications>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
