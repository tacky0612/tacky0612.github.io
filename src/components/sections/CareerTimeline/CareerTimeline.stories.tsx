import type { Meta, StoryObj } from '@storybook/react';
import CareerTimeline from './CareerTimeline';
import { placeholderCareerEvents } from '../../../stories/placeholders';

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

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { events: placeholderCareerEvents } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };
