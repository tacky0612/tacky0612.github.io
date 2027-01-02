import { SiGithub, SiInstagram, SiStorybook, SiX, SiYoutube } from 'react-icons/si';
import type { SocialLink } from './types';

export const profile = {
  name: 'tacky0612',
  introduction:
    'C# / .NET での Web API 開発と、Terraform による AWS 環境の構築・コスト最適化が得意です。東京で働いています。',
  images: {
    icon: { src: '/images/icon2.JPG', alt: 'tacky0612 のイラストアイコン' },
    photo: { src: '/images/icon1.JPG', alt: 'スマートフォンを見る tacky0612 の横顔' },
  },
} as const;

/**
 * アイコンだけで表示するリンク（表示順）。色は各社のブランドガイドラインに従う:
 * GitHub・X は黒、Instagram は単色の黒、YouTube は単色の Almost Black（#212121）、
 * Storybook は黒（storybookjs/brand の素材は自由に使い、カスタマイズしてよいとされている）。
 */
export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/tacky0612',
    icon: { icon: SiGithub, colorClass: 'text-black' },
  },
  {
    label: 'X',
    href: 'https://x.com/tacky0612',
    icon: { icon: SiX, colorClass: 'text-black' },
  },
  {
    label: 'はてなブログ',
    href: 'https://tacky0612.hatenablog.com/',
    icon: { imageSrc: '/images/logos/hatena-blog-logo-s.png' },
  },
  {
    label: 'AtCoder',
    href: 'https://atcoder.jp/users/tacky0612',
    icon: { imageSrc: '/images/logos/atcoder-logo.svg' },
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/tacky0612/',
    icon: { icon: SiInstagram, colorClass: 'text-black' },
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UC2_GzSBKDFw2enGzea7ZZ2w',
    icon: { icon: SiYoutube, colorClass: 'text-[#212121]' },
  },
  {
    label: 'Storybook',
    // このサイトのコンポーネントカタログ（デプロイ時に dist/storybook/ に出力される）
    href: '/storybook/',
    icon: { icon: SiStorybook, colorClass: 'text-black' },
  },
];
