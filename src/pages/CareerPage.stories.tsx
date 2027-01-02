import type { Meta, StoryObj } from '@storybook/react';
import Layout from '../components/layout/Layout/Layout';
import CareerPage from './CareerPage';

/** キャリアページ全体（ヘッダー・フッターを含む）。表示内容は実データ */
const meta = {
  title: 'Pages/CareerPage',
  component: CareerPage,
  parameters: {
    layout: 'fullscreen',
  },
  render: () => (
    <Layout current="career">
      <CareerPage />
    </Layout>
  ),
} satisfies Meta<typeof CareerPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
