import { describe, it, expect } from 'vitest';
import { careerEvents } from './career';
import { skillCategories } from './skills';
import { strengths } from './strengths';

describe('データの整合性', () => {
  it('キャリアの出来事は新しい順に並んでいる', () => {
    const dates = careerEvents.map((e) => e.date.padEnd(7, '.99'));
    const sorted = [...dates].sort((a, b) => b.localeCompare(a));
    expect(dates).toEqual(sorted);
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
});
