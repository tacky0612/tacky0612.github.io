import type { Meta, StoryObj } from '@storybook/react';
import CareerHighlights from './CareerHighlights';
import { placeholderHighlights } from '../../../stories/placeholders';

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

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { events: placeholderHighlights } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };
