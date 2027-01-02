import type { IconType } from 'react-icons';

/** アイコンと、その表示色（Tailwind の text-* クラス） */
export interface IconSpec {
  icon: IconType;
  colorClass: string;
}

/** 公式の配布素材など、public/ に置いた画像のロゴ（色は変えずに表示する） */
export interface ImageIcon {
  imageSrc: string;
}

/** 得意な領域（Home のカルーセル 1 枚分） */
export interface Strength {
  id: string;
  title: string;
  /** 例: "2020年〜"。不明な場合は省略 */
  since?: string;
  description: string;
  points: string[];
  /** react-icons のアイコン（白で表示）、または公式素材の画像（白い台の上に元の色で表示） */
  icon: IconType | ImageIcon;
}

export interface Skill {
  name: string;
  note: string;
  /** 例: "2020〜"。不明な場合は省略 */
  since?: string;
  icon: IconSpec | ImageIcon;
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
  /** 公式の認定バッジ。発行元の規定どおり、加工せず白い背景の上に単独で表示する */
  badge?: { src: string; alt: string };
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
  icon: IconSpec | ImageIcon;
}
