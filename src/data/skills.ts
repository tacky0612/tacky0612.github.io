import { FaCloud, FaCodeBranch, FaDatabase, FaRobot } from 'react-icons/fa';
import {
  SiDotnet,
  SiGithub,
  SiGithubactions,
  SiGnubash,
  SiGo,
  SiReact,
  SiTerraform,
  SiTypescript,
} from 'react-icons/si';
import type { IconSpec, SkillCategory } from './types';

/**
 * 商標ガイドライン上、ロゴの利用に許諾が必要なもの（AWS・Claude）は汎用アイコンで表す。
 * OpenTelemetry・Python は公式の配布素材（public/images/logos/）を色を変えずに使う。
 */
const generic = (icon: IconSpec['icon']): IconSpec => ({ icon, colorClass: 'text-brand' });

export const skillCategories: SkillCategory[] = [
  {
    name: 'バックエンド',
    skills: [
      {
        name: 'C# / .NET',
        note: 'サーバーサイド・Web API の開発',
        since: '2020〜',
        icon: { icon: SiDotnet, colorClass: 'text-[#512BD4]' },
      },
      {
        name: 'Go',
        note: 'サーバーサイド・サーバーレス API',
        since: '2026〜',
        icon: { icon: SiGo, colorClass: 'text-[#00ADD8]' },
      },
      {
        name: 'SQL',
        note: 'クエリ設計・データ取得',
        since: '2020〜',
        icon: { icon: FaDatabase, colorClass: 'text-ink' },
      },
    ],
  },
  {
    name: 'クラウド / IaC',
    skills: [
      { name: 'AWS', note: 'インフラ構築・コスト最適化', since: '2023〜', icon: generic(FaCloud) },
      {
        name: 'Terraform',
        note: 'インフラの構成管理（IaC）',
        since: '2023〜',
        icon: { icon: SiTerraform, colorClass: 'text-[#7B42BC]' },
      },
    ],
  },
  {
    name: 'フロントエンド',
    skills: [
      {
        name: 'TypeScript',
        note: '画面開発',
        since: '2022〜',
        icon: { icon: SiTypescript, colorClass: 'text-[#3178C6]' },
      },
      {
        name: 'React',
        note: 'コンポーネントベースの画面開発',
        since: '2024〜',
        icon: { icon: SiReact, colorClass: 'text-[#61DAFB]' },
      },
    ],
  },
  {
    name: 'DevOps',
    skills: [
      {
        name: 'Claude Code',
        note: 'ハーネスを整備した AI エージェント開発',
        since: '2025〜',
        icon: generic(FaRobot),
      },
      {
        name: 'GitHub Actions',
        note: 'CI/CD・継続的デリバリー',
        since: '2024〜',
        icon: { icon: SiGithubactions, colorClass: 'text-black' },
      },
      {
        name: 'CodePipeline / CodeBuild / CodeDeploy',
        note: 'AWS 上での継続的デリバリー',
        since: '2024〜',
        icon: generic(FaCodeBranch),
      },
    ],
  },
  {
    name: 'その他',
    skills: [
      {
        name: 'o11y（OpenTelemetry）',
        note: 'アプリケーションの可観測性',
        since: '2024〜',
        // CNCF 公式のフルカラーアイコン（github.com/cncf/artwork）
        icon: { imageSrc: '/images/logos/opentelemetry-icon-color.svg' },
      },
      {
        name: 'GitHub Enterprise',
        note: 'Organization Owner として組織を管理',
        since: '2022〜',
        icon: { icon: SiGithub, colorClass: 'text-black' },
      },
      {
        name: 'Python',
        note: '業務効率化のための一時的なスクリプト',
        // PSF 公式の 2 色ロゴ（python.org/community/logos）
        icon: { imageSrc: '/images/logos/python-logo-only.png' },
      },
      {
        name: 'Shell スクリプト',
        note: '業務効率化のための一時的なスクリプト',
        icon: { icon: SiGnubash, colorClass: 'text-[#4EAA25]' },
      },
    ],
  },
];
