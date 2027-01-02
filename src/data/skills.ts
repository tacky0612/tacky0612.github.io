import { FaAws, FaDatabase } from 'react-icons/fa';
import {
  SiClaude,
  SiDotnet,
  SiGithub,
  SiGithubactions,
  SiGnubash,
  SiGo,
  SiOpentelemetry,
  SiPython,
  SiReact,
  SiTerraform,
  SiTypescript,
} from 'react-icons/si';
import type { SkillCategory } from './types';

const aws = { icon: FaAws, colorClass: 'text-[#232F3E]' };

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
        icon: { icon: FaDatabase, colorClass: 'text-[#0B1530]' },
      },
    ],
  },
  {
    name: 'クラウド / IaC',
    skills: [
      { name: 'AWS', note: 'インフラ構築・コスト最適化', since: '2023〜', icon: aws },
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
        icon: { icon: SiReact, colorClass: 'text-[#087EA4]' },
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
        icon: { icon: SiClaude, colorClass: 'text-[#D97757]' },
      },
      {
        name: 'GitHub Actions',
        note: 'CI/CD・継続的デリバリー',
        since: '2024〜',
        icon: { icon: SiGithubactions, colorClass: 'text-[#2088FF]' },
      },
      {
        name: 'CodePipeline / CodeBuild / CodeDeploy',
        note: 'AWS 上での継続的デリバリー',
        since: '2024〜',
        icon: aws,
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
        icon: { icon: SiOpentelemetry, colorClass: 'text-[#425CC7]' },
      },
      {
        name: 'GitHub Enterprise',
        note: 'Organization Owner として組織を管理',
        since: '2022〜',
        icon: { icon: SiGithub, colorClass: 'text-[#181717]' },
      },
      {
        name: 'Python',
        note: '業務効率化のための一時的なスクリプト',
        icon: { icon: SiPython, colorClass: 'text-[#3776AB]' },
      },
      {
        name: 'Shell スクリプト',
        note: '業務効率化のための一時的なスクリプト',
        icon: { icon: SiGnubash, colorClass: 'text-[#4EAA25]' },
      },
    ],
  },
];
