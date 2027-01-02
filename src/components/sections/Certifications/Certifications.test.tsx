import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Certifications from './Certifications';
import { highlightedCertifications } from '../../../data/career';

describe('Certifications', () => {
  it('先頭の資格に公式の認定バッジを白い台の上に単独で表示する', () => {
    render(<Certifications />);
    const badge = screen.getByRole('img', {
      name: 'AWS Certified Solutions Architect – Associate 認定バッジ',
    });
    expect(badge).toHaveAttribute(
      'src',
      '/images/logos/aws-certified-solutions-architect-associate.png'
    );
    // 白い台の中にはバッジだけがある
    expect(badge.parentElement).toHaveClass('bg-white');
    expect(badge.parentElement?.children).toHaveLength(1);
  });

  it('バッジがない資格ではバッジを表示しない', () => {
    render(<Certifications events={highlightedCertifications.slice(1)} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('資格がないときは何も描画しない', () => {
    const { container } = render(<Certifications events={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
