import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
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

  it('開始年がない領域では開始年を表示しない', async () => {
    const user = userEvent.setup();
    render(<Strengths items={[{ ...strengths[0], since: undefined }, strengths[1]]} />);
    expect(screen.queryByText(strengths[0].since!)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '次の領域' }));
    expect(screen.getByText(strengths[1].since!)).toBeInTheDocument();
  });
});
