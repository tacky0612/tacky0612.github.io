import type { Meta, StoryObj } from '@storybook/react';
import Projects from './Projects';
import { placeholderProjects } from '../../../stories/placeholders';

const meta = {
  title: 'Sections/Projects',
  component: Projects,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Projects>;

export default meta;
type Story = StoryObj<typeof meta>;

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { items: placeholderProjects } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };
