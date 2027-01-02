import type { Meta, StoryObj } from '@storybook/react';
import Layout from '../components/layout/Layout/Layout';
import HomePage from './HomePage';

/** トップページ全体（ヘッダー・フッターを含む）。表示内容は実データ */
const meta = {
  title: 'Pages/HomePage',
  component: HomePage,
  parameters: {
    layout: 'fullscreen',
  },
  render: () => (
    <Layout current="home">
      <HomePage />
    </Layout>
  ),
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
