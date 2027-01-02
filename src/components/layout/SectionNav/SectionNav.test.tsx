import { describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import SectionNav from './SectionNav';

const items = [
  { id: 'a', label: 'セクション A' },
  { id: 'b', label: 'セクション B' },
];

describe('SectionNav', () => {
  it('各セクションへのページ内リンクを、ラベルをアクセシブルな名前として表示する', () => {
    render(<SectionNav items={items} />);
    expect(screen.getByRole('navigation', { name: 'ページ内の移動' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'セクション A' })).toHaveAttribute('href', '#a');
    expect(screen.getByRole('link', { name: 'セクション B' })).toHaveAttribute('href', '#b');
  });

  it('IntersectionObserver がない環境でもエラーにならない', () => {
    expect(() => render(<SectionNav items={items} />)).not.toThrow();
  });

  it('画面中央のセクションのリンクに aria-current="location" が付き、解除時に監視を止める', () => {
    let callback: IntersectionObserverCallback = () => {};
    const observed: Element[] = [];
    const disconnect = vi.fn();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          callback = cb;
        }
        observe = (el: Element) => observed.push(el);
        disconnect = disconnect;
      }
    );
    document.body.insertAdjacentHTML(
      'beforeend',
      '<section id="a"></section><section id="b"></section>'
    );

    const { unmount } = render(<SectionNav items={items} />);
    expect(observed.map((el) => el.id)).toEqual(['a', 'b']);

    act(() => {
      callback(
        [
          {
            isIntersecting: true,
            target: document.getElementById('b')!,
          } as unknown as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver
      );
    });
    expect(screen.getByRole('link', { name: 'セクション B' })).toHaveAttribute(
      'aria-current',
      'location'
    );
    expect(screen.getByRole('link', { name: 'セクション A' })).not.toHaveAttribute('aria-current');

    unmount();
    expect(disconnect).toHaveBeenCalled();
    vi.unstubAllGlobals();
    document.getElementById('a')?.remove();
    document.getElementById('b')?.remove();
  });
});
