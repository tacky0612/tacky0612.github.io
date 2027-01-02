import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import Layout from '../components/layout/Layout/Layout';
import HomePage from './HomePage';
import CareerPage from './CareerPage';

describe('ページのアクセシビリティ', () => {
  it('トップページに axe の違反がなく、h1 が 1 つだけある', async () => {
    const { container } = render(
      <Layout current="home">
        <HomePage />
      </Layout>
    );
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('アイコンだけのリンクにもアクセシブルな名前がある', () => {
    render(
      <Layout current="home">
        <HomePage />
      </Layout>
    );
    for (const name of ['GitHub', 'はてなブログ', 'AtCoder', 'X']) {
      expect(screen.getAllByRole('link', { name }).length).toBeGreaterThan(0);
    }
  });

  it('キャリアページに axe の違反がなく、h1 が 1 つだけある', async () => {
    const { container } = render(
      <Layout current="career">
        <CareerPage />
      </Layout>
    );
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(await axe(container)).toHaveNoViolations();
  });
});
