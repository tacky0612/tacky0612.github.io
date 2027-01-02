import { afterEach, describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Strengths from './Strengths';
import { strengths } from '../../../data/strengths';

const currentTitle = () => screen.getByRole('heading', { level: 3 }).textContent;

describe('Strengths（カルーセル）', () => {
  it('最初は 1 枚目を表示し、件数を表示する', () => {
    render(<Strengths />);
    expect(currentTitle()).toBe(strengths[0].title);
    expect(screen.getByText(`1 / ${strengths.length}`)).toBeInTheDocument();
  });

  it('「次の領域」で次のスライドに進み、最後の次は最初に戻る', async () => {
    const user = userEvent.setup();
    render(<Strengths />);
    const next = screen.getByRole('button', { name: '次の領域' });

    await user.click(next);
    expect(currentTitle()).toBe(strengths[1].title);

    for (let i = 1; i < strengths.length; i++) await user.click(next);
    expect(currentTitle()).toBe(strengths[0].title);
  });

  it('最初のスライドで「前の領域」を押すと最後のスライドになる', async () => {
    const user = userEvent.setup();
    render(<Strengths />);
    await user.click(screen.getByRole('button', { name: '前の領域' }));
    expect(currentTitle()).toBe(strengths[strengths.length - 1].title);
  });

  it('ドットで任意のスライドを選べ、選択中のドットに aria-current が付く', async () => {
    const user = userEvent.setup();
    render(<Strengths />);
    const target = strengths[2];
    const dot = screen.getByRole('button', { name: `${target.title}を表示` });

    await user.click(dot);
    expect(currentTitle()).toBe(target.title);
    expect(dot).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: `${strengths[0].title}を表示` })).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('全スライドを並べて高さをそろえ、表示中以外は支援技術から隠して操作できなくする', async () => {
    const user = userEvent.setup();
    render(<Strengths />);
    const slides = screen.getAllByRole('group', { hidden: true });
    expect(slides).toHaveLength(strengths.length);
    expect(slides[0]).not.toHaveAttribute('aria-hidden', 'true');
    expect(slides[1]).toHaveAttribute('aria-hidden', 'true');
    expect(slides[1]).toHaveAttribute('inert');

    await user.click(screen.getByRole('button', { name: '次の領域' }));
    expect(slides[0]).toHaveAttribute('aria-hidden', 'true');
    expect(slides[1]).not.toHaveAttribute('aria-hidden', 'true');
  });

  it('公式素材の画像アイコンは img として元の色のまま表示する', () => {
    const { container } = render(<Strengths />);
    expect(
      container.querySelector('img[src="/images/logos/opentelemetry-icon-color.svg"]')
    ).not.toBeNull();
  });

  it('items が空のときは何も描画しない', () => {
    const { container } = render(<Strengths items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('表示中より items が短くなっても範囲外を参照せずに表示を続ける', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Strengths />);
    await user.click(screen.getByRole('button', { name: `${strengths[3].title}を表示` }));
    expect(currentTitle()).toBe(strengths[3].title);

    rerender(<Strengths items={strengths.slice(0, 2)} />);
    expect(currentTitle()).toBe(strengths[1].title);
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
  });

  it('開始年がない領域では開始年を表示しない', async () => {
    const user = userEvent.setup();
    render(<Strengths items={[{ ...strengths[0], since: undefined }, strengths[1]]} />);
    expect(screen.queryByText(strengths[0].since!)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '次の領域' }));
    expect(screen.getByText(strengths[1].since!)).toBeInTheDocument();
  });
});

/** jsdom には IntersectionObserver がないので、差し替えて「見えた」ことを手で通知する */
const mockIntersectionObserver = () => {
  let callback: IntersectionObserverCallback = () => {};
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe = () => {};
      disconnect = () => {};
    }
  );
  const slides = () => screen.getAllByRole('group', { hidden: true });
  /** i 番目のスライドが枠の中に 6 割以上見えたことにする */
  const show = (i: number) =>
    act(() => {
      callback(
        [{ isIntersecting: true, target: slides()[i] } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });
  return { show };
};

describe('Strengths（scroll-snap との連動）', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('「次の領域」で次のスライドの位置までスクロールする', async () => {
    const user = userEvent.setup();
    render(<Strengths />);
    const scroller = screen.getByRole('region', { name: '得意な領域の一覧' });
    const slides = screen.getAllByRole('group', { hidden: true });
    Object.defineProperty(slides[1], 'offsetLeft', { configurable: true, value: 1000 });
    const scrollTo = vi.fn();
    scroller.scrollTo = scrollTo;
    await user.click(screen.getByRole('button', { name: '次の領域' }));
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ left: 1000 }));
  });

  it('手でスクロールして枠に入ったスライドが表示中になる', () => {
    const { show } = mockIntersectionObserver();
    render(<Strengths />);
    show(2);
    expect(currentTitle()).toBe(strengths[2].title);
    expect(screen.getByText(`3 / ${strengths.length}`)).toBeInTheDocument();
  });

  it('ボタンで送っている途中に通過したスライドでは、表示中も件数も変わらない', async () => {
    const { show } = mockIntersectionObserver();
    const user = userEvent.setup();
    render(<Strengths />);
    const scroller = screen.getByRole('region', { name: '得意な領域の一覧' });
    scroller.scrollTo = vi.fn();
    const last = strengths.length - 1;

    await user.click(screen.getByRole('button', { name: `${strengths[last].title}を表示` }));
    show(1); // 途中のスライドを通過
    expect(currentTitle()).toBe(strengths[last].title);
    expect(screen.getByText(`${last + 1} / ${strengths.length}`)).toBeInTheDocument();

    show(last); // 目的のスライドに着いたら、また手のスクロールに追従する
    show(0);
    expect(currentTitle()).toBe(strengths[0].title);
  });

  it('目的のスライドに着かなくても、一定時間後には手のスクロールに追従する', async () => {
    const { show } = mockIntersectionObserver();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<Strengths />);
    screen.getByRole('region', { name: '得意な領域の一覧' }).scrollTo = vi.fn();

    await user.click(screen.getByRole('button', { name: '次の領域' }));
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    show(3);
    expect(currentTitle()).toBe(strengths[3].title);
  });
});
