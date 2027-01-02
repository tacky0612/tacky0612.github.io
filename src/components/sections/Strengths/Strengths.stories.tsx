import type { Meta, StoryObj } from '@storybook/react';
import { strengths } from '../../../data/strengths';
import Strengths from './Strengths';

const meta = {
  title: 'Sections/Strengths',
  component: Strengths,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Strengths>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoItems: Story = { args: { items: strengths.slice(0, 2) } };
