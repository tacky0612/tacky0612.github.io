import type { Meta, StoryObj } from '@storybook/react';
import SocialLinks from './SocialLinks';
import { placeholderSocialLinks } from '../../../stories/placeholders';

const meta = {
  title: 'Sections/SocialLinks',
  component: SocialLinks,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { links: placeholderSocialLinks } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };
