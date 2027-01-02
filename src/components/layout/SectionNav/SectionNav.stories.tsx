import type { Meta, StoryObj } from '@storybook/react';
import SectionNav from './SectionNav';
import { homeSections } from '../../../data/sections';

const meta = {
  title: 'Layout/SectionNav',
  component: SectionNav,
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'responsive' },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SectionNav>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 画面幅 1280px 以上で右端に表示される */
export const Default: Story = {
  args: { items: homeSections },
  render: (args) => (
    <div className="min-h-screen bg-pale">
      <SectionNav {...args} />
    </div>
  ),
};
