import { describe, it, expect } from 'vitest';
import { careerEvents, careerHighlights, highlightedCertifications } from './career';
import { skillCategories } from './skills';
import { socialLinks } from './profile';
import { strengths } from './strengths';

describe('データの整合性', () => {
  it('キャリアの日付は YYYY.MM 形式', () => {
    for (const e of careerEvents) expect(e.date).toMatch(/^\d{4}\.(0[1-9]|1[0-2])$/);
  });

  it('キャリアの出来事は新しい順に並んでいる', () => {
    const dates = careerEvents.map((e) => e.date);
    const sorted = [...dates].sort((a, b) => b.localeCompare(a));
    expect(dates).toEqual(sorted);
  });

  it('トップに出す資格と学歴・職歴がそれぞれ 1 件以上ある', () => {
    expect(highlightedCertifications.length).toBeGreaterThan(0);
    expect(careerHighlights.length).toBeGreaterThan(0);
  });

  it('現職は 1 件だけ', () => {
    expect(careerEvents.filter((e) => e.current)).toHaveLength(1);
  });

  it('スキルのカテゴリ名とスキル名に重複がない', () => {
    const categories = skillCategories.map((c) => c.name);
    expect(new Set(categories).size).toBe(categories.length);
    const names = skillCategories.flatMap((c) => c.skills.map((s) => s.name));
    expect(new Set(names).size).toBe(names.length);
  });

  it('得意な領域の id に重複がない', () => {
    const ids = strengths.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('リンクは GitHub → X → はてなブログ → AtCoder → Instagram → YouTube → Storybook の順に並ぶ', () => {
    expect(socialLinks.map((l) => l.label)).toEqual([
      'GitHub',
      'X',
      'はてなブログ',
      'AtCoder',
      'Instagram',
      'YouTube',
      'Storybook',
    ]);
  });
});
