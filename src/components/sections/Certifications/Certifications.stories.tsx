import type { Meta, StoryObj } from '@storybook/react';
import Certifications from './Certifications';
import { placeholderCertifications } from '../../../stories/placeholders';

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

/** デザイン確認用。文言・画像はすべて仮のもの */
export const Default: Story = { args: { events: placeholderCertifications } };

/** サイトで実際に表示する内容（src/data/） */
export const RealData: Story = { name: '実データ' };

/** 先頭の資格に認定バッジがないときの表示 */
export const WithoutBadge: Story = {
  args: {
    events: [
      { ...placeholderCertifications[0], badge: undefined },
      ...placeholderCertifications.slice(1),
    ],
  },
};
