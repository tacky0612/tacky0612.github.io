import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CareerTimeline from './CareerTimeline';
import { careerEvents } from '../../../data/career';

const items = () => within(screen.getByRole('list')).getAllByRole('listitem');

describe('CareerTimeline', () => {
  it('最初はすべての出来事を表示し、「すべて」が押された状態になる', () => {
    render(<CareerTimeline />);
    expect(items()).toHaveLength(careerEvents.length);
    expect(screen.getByRole('button', { name: 'すべて' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('学歴・職歴は左、資格は右に配置する', () => {
    render(<CareerTimeline />);
    items().forEach((li, i) => {
      const expected = careerEvents[i].kind === 'cert' ? 'right' : 'left';
      expect(li).toHaveAttribute('data-side', expected);
    });
  });

  it('「資格」で絞り込むと資格だけが表示される', async () => {
    const user = userEvent.setup();
    render(<CareerTimeline />);
    const cert = screen.getByRole('button', { name: '資格' });
    await user.click(cert);

    const certCount = careerEvents.filter((e) => e.kind === 'cert').length;
    expect(items()).toHaveLength(certCount);
    expect(cert).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'すべて' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByText(/新卒入社/)).not.toBeInTheDocument();
  });

  it('現職には「現在」ラベルを表示する', () => {
    render(<CareerTimeline />);
    expect(screen.getByText('現在')).toBeInTheDocument();
  });

  it('公式バッジがある資格はバッジを白い背景の上に単独で表示し、汎用アイコンを出さない', () => {
    render(<CareerTimeline />);
    const badges = screen.getAllByRole('img');
    expect(badges).toHaveLength(careerEvents.filter((e) => e.badge).length);
    const [badge] = badges;
    expect(badge).toHaveAccessibleName('AWS Certified Solutions Architect – Associate 認定バッジ');
    expect(badge.parentElement).toHaveClass('bg-white');
    expect(badge.parentElement?.children).toHaveLength(1);

    const card = badge.closest('article')!;
    expect(card.querySelectorAll('svg')).toHaveLength(0);
  });

  it('資格の番号と認定確認リンクを表示する', () => {
    render(<CareerTimeline />);
    expect(screen.getByText('第AP-2021-04-03483号')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Credly で認定を確認/ })).toHaveAttribute(
      'href',
      'https://www.credly.com/badges/211986c2-4745-4b2d-ac9f-77266ef757f5'
    );
  });
});
