import type { ImageIcon } from '../../../data/types';

/** 公式素材などの画像ロゴか（react-icons のアイコンではないか）を判定する */
export const isImageIcon = (icon: unknown): icon is ImageIcon =>
  typeof icon === 'object' && icon !== null && 'imageSrc' in icon;
