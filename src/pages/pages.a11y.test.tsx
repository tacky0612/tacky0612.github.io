import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import Layout from '../components/layout/Layout/Layout';
import HomePage from './HomePage';
import CareerPage from './CareerPage';
import { homeSections } from '../data/sections';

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
    for (const name of [
      'GitHub',
      'X',
      'はてなブログ',
      'AtCoder',
      'Instagram',
      'YouTube',
      'Storybook',
    ]) {
      expect(screen.getAllByRole('link', { name }).length).toBeGreaterThan(0);
    }
  });

  it('右端のナビの移動先がすべてトップページに存在する', () => {
    const { container } = render(
      <Layout current="home">
        <HomePage />
      </Layout>
    );
    for (const { id } of homeSections) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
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
