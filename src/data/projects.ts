import type { Project } from './types';

export const projects: Project[] = [
  {
    name: 'duo-pocketbook',
    description:
      '2 人で共有する支出を管理し、月末の精算額を自動で計算する家計簿 Web アプリケーション。AWS の無料枠だけで動くサーバーレス構成で、API は OpenAPI で定義しています。',
    techs: ['Go', 'AWS Lambda', 'DynamoDB', 'Terraform', 'React', 'TypeScript'],
    demoUrl: 'https://tacky0612.github.io/duo-pocketbook/',
    sourceUrl: 'https://github.com/tacky0612/duo-pocketbook',
    image: {
      src: '/images/duo-pocketbook.jpg',
      alt: 'duo-pocketbook の精算画面（デモページを開く）',
      width: 1600,
      height: 826,
    },
  },
];
