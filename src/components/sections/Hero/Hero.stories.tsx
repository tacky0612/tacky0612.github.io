import type { Meta, StoryObj } from '@storybook/react';
import Hero from './Hero';
import { placeholderProfile } from '../../../stories/placeholders';

const meta = {
  title: 'Sections/Hero',
  component: Hero,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { profile: placeholderProfile } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };
