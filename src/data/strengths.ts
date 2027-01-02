import { FaCloud, FaCode, FaRobot } from 'react-icons/fa';
import type { Strength } from './types';

export const strengths: Strength[] = [
  {
    id: 'web-api',
    title: 'Web API 開発',
    since: '2020年〜',
    description:
      'C# / .NET を中心に、サーバーサイドと Web API の設計から実装・運用までを担当しています。',
    points: [
      'C# / .NET による Web API の設計・実装・運用',
      'SQL を用いたデータアクセスの実装',
      'TypeScript / React の画面との連携',
    ],
    icon: FaCode,
  },
  {
    id: 'aws',
    title: 'AWS 環境構築・コスト最適化',
    since: '2023年〜',
    description:
      'Terraform でインフラをコード化し、AWS 上にアプリケーションの実行環境を構築・運用しています。',
    points: [
      'Terraform による AWS 環境の構築・構成管理',
      'アプリケーションサーバーのインフラ構築',
      'リソースの見直しによるクラウドコストの最適化',
    ],
    // AWS ロゴは許諾なしで使えず、認定バッジは資格欄・キャリアでのみ使うため汎用アイコンにする
    icon: FaCloud,
  },
  {
    id: 'o11y',
    title: '可観測性（o11y）',
    since: '2024年〜',
    description:
      'OpenTelemetry を採用し、アプリケーションの動きをトレース・メトリクス・ログで把握できるようにしています。',
    points: [
      'OpenTelemetry によるアプリケーションの計装',
      'トレース・メトリクス・ログの収集と可視化',
      '計測データをもとにした性能改善・障害調査',
    ],
    // CNCF 公式のフルカラーアイコン（github.com/cncf/artwork）
    icon: { imageSrc: '/images/logos/opentelemetry-icon-color.svg' },
  },
  {
    id: 'ai-agent',
    title: 'AI エージェントを用いた開発',
    since: '2025年〜',
    description:
      'Claude Code のハーネス（指示書・スキル・フックなど）を整備し、AI エージェントと協働しながら開発を進めています。',
    points: [
      'CLAUDE.md・カスタムスキル・フックによるハーネスの整備',
      'AI エージェントを活用した実装・レビュー・調査',
      'CI と組み合わせた品質の担保',
    ],
    icon: FaRobot,
  },
];
