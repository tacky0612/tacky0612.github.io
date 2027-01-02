import type { SectionNavItem } from '../components/layout/SectionNav/SectionNav';

/** トップページ右端のナビに並べるセクション（id は各セクションの Section id と一致させる） */
export const homeSections: SectionNavItem[] = [
  { id: 'strengths', label: '得意な領域' },
  { id: 'skills', label: 'スキル' },
  { id: 'projects', label: '個人制作' },
  { id: 'certifications', label: '資格' },
  { id: 'career', label: 'キャリア' },
  { id: 'links', label: 'リンク' },
];
