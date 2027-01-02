import type { Meta, StoryObj } from '@storybook/react';
import Skills from './Skills';
import { placeholderSkillCategories } from '../../../stories/placeholders';

const meta = {
  title: 'Sections/Skills',
  component: Skills,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Skills>;

export default meta;
type Story = StoryObj<typeof meta>;

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { categories: placeholderSkillCategories } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };
