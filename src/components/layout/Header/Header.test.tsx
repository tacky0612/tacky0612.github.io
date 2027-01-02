import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from './Header';

describe('Header', () => {
  it('トップでは「トップ」に aria-current="page" が付く', () => {
    render(<Header current="home" />);
    expect(screen.getByRole('link', { name: 'トップ' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'キャリア' })).not.toHaveAttribute('aria-current');
  });

  it('キャリアでは「キャリア」に aria-current="page" が付き、/career/ へのリンクになる', () => {
    render(<Header current="career" />);
    const career = screen.getByRole('link', { name: 'キャリア' });
    expect(career).toHaveAttribute('aria-current', 'page');
    expect(career).toHaveAttribute('href', '/career/');
  });

  it('GitHub はほかの外部リンクと同じく新しいタブで安全に開く', () => {
    render(<Header current="home" />);
    const github = screen.getByRole('link', { name: 'GitHub' });
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
  });

  describe('ハンバーガーメニュー（スマホ表示）', () => {
    it('ボタンで開閉でき、aria-expanded とボタン名が切り替わる', async () => {
      const user = userEvent.setup();
      render(<Header current="home" />);
      const toggle = screen.getByRole('button', { name: 'メニューを開く' });
      const nav = screen.getByRole('navigation', { name: 'メインメニュー' });
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
      expect(toggle).toHaveAttribute('aria-controls', nav.id);
      expect(nav).toHaveClass('max-sm:hidden');

      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      expect(toggle).toHaveAccessibleName('メニューを閉じる');
      expect(nav).not.toHaveClass('max-sm:hidden');

      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });

    it('Esc キーで閉じる', async () => {
      const user = userEvent.setup();
      render(<Header current="home" />);
      await user.click(screen.getByRole('button', { name: 'メニューを開く' }));
      await user.keyboard('{Escape}');
      expect(screen.getByRole('button', { name: 'メニューを開く' })).toHaveAttribute(
        'aria-expanded',
        'false'
      );
    });

    it('メニューのリンクを選ぶと閉じる', async () => {
      const user = userEvent.setup();
      render(<Header current="home" />);
      await user.click(screen.getByRole('button', { name: 'メニューを開く' }));
      await user.click(screen.getByRole('link', { name: 'GitHub' }));
      expect(screen.getByRole('button', { name: 'メニューを開く' })).toHaveAttribute(
        'aria-expanded',
        'false'
      );
    });
  });
});
