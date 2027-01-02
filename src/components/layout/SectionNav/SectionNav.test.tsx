import { afterEach, describe, it, expect } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import SectionNav from './SectionNav';
import { findActiveSection } from './findActiveSection';

const items = [
  { id: 'a', label: 'セクション A' },
  { id: 'b', label: 'セクション B' },
  { id: 'c', label: 'セクション C' },
];

/** セクションを置き、それぞれの画面上の top 位置とスクロール状態を与える */
const layout = (
  tops: number[],
  { scrollY = 100, innerHeight = 1000, scrollHeight = 5000 } = {}
) => {
  document.body.innerHTML = items.map((i) => `<section id="${i.id}"></section>`).join('');
  items.forEach((item, i) => {
    document.getElementById(item.id)!.getBoundingClientRect = () => ({ top: tops[i] }) as DOMRect;
  });
  Object.defineProperty(window, 'scrollY', { configurable: true, value: scrollY });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: innerHeight });
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  });
};

describe('findActiveSection', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('画面の上から 40% の線を越えた最後のセクションを表示中とする', () => {
    layout([-500, 300, 900]);
    expect(findActiveSection(items)).toBe('b');
  });

  it('最初のセクションより上（トップ）にいるときは、どれも表示中にしない', () => {
    layout([600, 1500, 2500], { scrollY: 0 });
    expect(findActiveSection(items)).toBeNull();
  });

  it('ページの最下部まで来たら、短い最後のセクションでも表示中にする', () => {
    layout([-2000, -900, 700], { scrollY: 4000, innerHeight: 1000, scrollHeight: 5000 });
    expect(findActiveSection(items)).toBe('c');
  });
});

describe('SectionNav', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('各セクションへのページ内リンクを、ラベルをアクセシブルな名前として表示する', () => {
    render(<SectionNav items={items} />);
    expect(screen.getByRole('navigation', { name: 'ページ内の移動' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'セクション A' })).toHaveAttribute('href', '#a');
    expect(screen.getByRole('link', { name: 'セクション B' })).toHaveAttribute('href', '#b');
  });

  it('スクロールに合わせて、表示中のセクションのリンクに aria-current="location" が付く', async () => {
    layout([600, 1500, 2500], { scrollY: 0 });
    render(<SectionNav items={items} />, {
      container: document.body.appendChild(document.createElement('div')),
    });
    expect(screen.getByRole('link', { name: 'セクション A' })).not.toHaveAttribute('aria-current');

    items.forEach((item, i) => {
      document.getElementById(item.id)!.getBoundingClientRect = () =>
        ({ top: [-800, 200, 1200][i] }) as DOMRect;
    });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 1400 });
    fireEvent.scroll(window);
    await act(() => new Promise((resolve) => requestAnimationFrame(() => resolve(undefined))));

    expect(screen.getByRole('link', { name: 'セクション B' })).toHaveAttribute(
      'aria-current',
      'location'
    );
    expect(screen.getByRole('link', { name: 'セクション A' })).not.toHaveAttribute('aria-current');
  });
});
