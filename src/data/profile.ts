import { SiGithub, SiX } from 'react-icons/si';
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

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/tacky0612',
    icon: { icon: SiGithub, colorClass: 'text-[#0B1530]' },
  },
  {
    label: 'はてなブログ',
    href: 'https://tacky0612.hatenablog.com/',
    icon: { imageSrc: '/images/hatena-blog-logo-s.png' },
  },
  {
    label: 'AtCoder',
    href: 'https://atcoder.jp/users/tacky0612',
    icon: { imageSrc: '/images/atcoder-logo.svg' },
  },
  {
    label: 'X',
    href: 'https://x.com/tacky0612',
    icon: { icon: SiX, colorClass: 'text-[#0B1530]' },
  },
];
