import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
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
});
