/**
 * Storybook のデフォルト表示で使う仮データ。
 * 文言は「デザインを確認するための仮の文章」で、実データ（src/data/）とは関係しない。
 * 件数や文章量は実データと同程度にして、レイアウトの確認に使えるようにしている。
 */
import { FaCircle, FaCube, FaShapes, FaSquare, FaStar } from 'react-icons/fa';
import type { HeroProfile } from '../components/sections/Hero/Hero';
import type { CareerEvent, Project, SkillCategory, SocialLink, Strength } from '../data/types';

const SQUARE = '/images/placeholder/square.svg';
const WIDE = '/images/placeholder/wide.svg';

const text = (n: number) => 'ここに説明文が入ります。'.repeat(n);

export const placeholderProfile: HeroProfile = {
  name: 'Name Text',
  introduction: text(4),
  images: {
    icon: { src: SQUARE, alt: 'メイン画像（仮）' },
    photo: { src: SQUARE, alt: 'サブ画像（仮）' },
  },
};

const strengthIcons = [FaCube, FaShapes, FaStar, FaSquare];

export const placeholderStrengths: Strength[] = strengthIcons.map((icon, i) => ({
  id: `placeholder-${i + 1}`,
  title: `見出しテキスト ${i + 1}`,
  since: '20XX年〜',
  description: text(3),
  points: [
    '箇条書きのテキストが入ります',
    '箇条書きのテキストが入ります',
    '箇条書きのテキストが入ります',
  ],
  icon,
}));

const placeholderSkillIcon = { icon: FaCircle, colorClass: 'text-brand' };

export const placeholderSkillCategories: SkillCategory[] = [
  { name: 'カテゴリ 1', count: 3 },
  { name: 'カテゴリ 2', count: 2 },
  { name: 'カテゴリ 3', count: 2 },
  { name: 'カテゴリ 4', count: 3 },
  { name: 'カテゴリ 5', count: 4 },
].map(({ name, count }) => ({
  name,
  skills: Array.from({ length: count }, (_, i) => ({
    name: `スキル名 ${i + 1}`,
    note: '補足のテキストが入ります',
    since: '20XX〜',
    icon: placeholderSkillIcon,
  })),
}));

export const placeholderProjects: Project[] = [
  {
    name: 'Project Name',
    description: text(5),
    techs: ['技術 1', '技術 2', '技術 3', '技術 4'],
    demoUrl: 'https://example.com/',
    sourceUrl: 'https://example.com/',
    image: { src: WIDE, alt: 'スクリーンショット（仮）', width: 1600, height: 826 },
  },
];

export const placeholderCertifications: CareerEvent[] = [
  {
    date: '20XX.XX',
    kind: 'cert',
    title: '資格名のテキストが入ります',
    ids: ['登録番号: XXXXXXXX'],
    link: { href: 'https://example.com/', label: '認定を確認' },
    badge: { src: SQUARE, alt: '認定バッジ（仮）' },
    icon: FaStar,
  },
  { date: '20XX.XX', kind: 'cert', title: '資格名のテキスト', ids: ['第XX-XXXX号'], icon: FaStar },
  { date: '20XX.XX', kind: 'cert', title: '資格名のテキスト', ids: ['第XX-XXXX号'], icon: FaStar },
];

export const placeholderHighlights: CareerEvent[] = [
  {
    date: '20XX.XX',
    kind: 'work',
    title: '職歴のテキストが入ります',
    current: true,
    icon: FaSquare,
  },
  { date: '20XX.XX', kind: 'edu', title: '学歴のテキストが入ります', icon: FaCircle },
  { date: '20XX.XX', kind: 'edu', title: '学歴のテキストが入ります', icon: FaCircle },
];

/** 左（学歴・職歴）と右（資格）が交互に並ぶタイムライン */
export const placeholderCareerEvents: CareerEvent[] = [
  placeholderCertifications[0],
  { ...placeholderHighlights[0], detail: text(2) },
  { date: '20XX.XX', kind: 'cert', title: '資格名のテキスト', ids: ['第XX-XXXX号'], icon: FaStar },
  {
    date: '20XX.XX',
    kind: 'work',
    title: '職歴のテキストが入ります',
    detail: text(2),
    icon: FaSquare,
  },
  { date: '20XX.XX', kind: 'edu', title: '学歴のテキストが入ります', icon: FaCircle },
  { date: '20XX.XX', kind: 'cert', title: '資格名のテキスト', ids: ['XXXXXXXXXX'], icon: FaStar },
  { date: '20XX.XX', kind: 'edu', title: '学歴のテキストが入ります', icon: FaCircle },
];

export const placeholderSocialLinks: SocialLink[] = Array.from({ length: 6 }, (_, i) => ({
  label: `リンク ${i + 1}`,
  href: 'https://example.com/',
  icon: { icon: FaCircle, colorClass: 'text-ink' },
}));
