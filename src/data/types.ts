import type { IconType } from 'react-icons';

/** アイコンと、その表示色（Tailwind の text-* クラス） */
export interface IconSpec {
  icon: IconType;
  colorClass: string;
}

/** 得意な領域（Home のカルーセル 1 枚分） */
export interface Strength {
  id: string;
  title: string;
  /** 例: "2020年〜"。不明な場合は省略 */
  since?: string;
  description: string;
  points: string[];
  icon: IconType;
}

export interface Skill {
  name: string;
  note: string;
  /** 例: "2020〜"。不明な場合は省略 */
  since?: string;
  icon: IconSpec;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Project {
  name: string;
  description: string;
  techs: string[];
  demoUrl: string;
  sourceUrl: string;
  image: { src: string; alt: string; width: number; height: number };
}

export type CareerKind = 'work' | 'edu' | 'cert';

export interface CareerEvent {
  /** 表示用の年月。例: "2024.12" */
  date: string;
  kind: CareerKind;
  title: string;
  detail?: string;
  /** 資格の番号など */
  ids?: string[];
  link?: { href: string; label: string };
  /** 現在も継続している（現職など） */
  current?: boolean;
  /** トップページのキャリア欄・資格欄にも出す */
  highlight?: boolean;
  /** トップページで使う短い表示名（省略時は title） */
  shortTitle?: string;
  icon: IconType;
}

export interface SocialLink {
  label: string;
  href: string;
  /** react-icons のアイコン、または public/ の画像パス */
  icon: IconSpec | { imageSrc: string };
}
