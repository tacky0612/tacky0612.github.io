import type { Meta, StoryObj } from '@storybook/react';
import Strengths from './Strengths';
import { placeholderStrengths } from '../../../stories/placeholders';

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

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { items: placeholderStrengths } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };

/** 件数が少ないとき（2 件）の表示 */
export const TwoItems: Story = { args: { items: placeholderStrengths.slice(0, 2) } };
