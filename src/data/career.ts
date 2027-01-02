import {
  FaAward,
  FaBriefcase,
  FaCubes,
  FaGraduationCap,
  FaLanguage,
  FaLaptopCode,
  FaRulerCombined,
  FaWrench,
} from 'react-icons/fa';
import type { CareerEvent } from './types';

/** キャリアの出来事（新しい順） */
export const careerEvents: CareerEvent[] = [
  {
    date: '2024.12',
    kind: 'cert',
    title: 'AWS Certified Solutions Architect – Associate 合格',
    shortTitle: 'AWS Certified Solutions Architect – Associate',
    highlight: true,
    ids: ['受験者 ID: AWS04382506', '登録番号: 490588236'],
    link: {
      href: 'https://www.credly.com/badges/211986c2-4745-4b2d-ac9f-77266ef757f5',
      label: 'Credly で認定を確認',
    },
    badge: {
      src: '/images/logos/aws-certified-solutions-architect-associate.png',
      alt: 'AWS Certified Solutions Architect – Associate 認定バッジ',
    },
    icon: FaAward,
  },
  {
    date: '2021.04',
    kind: 'cert',
    title: '応用情報技術者試験（AP）合格',
    shortTitle: '応用情報技術者試験（AP）',
    highlight: true,
    ids: ['第AP-2021-04-03483号'],
    icon: FaLaptopCode,
  },
  {
    date: '2020.04',
    kind: 'work',
    title: '都内企業に Web アプリケーションエンジニアとして新卒入社',
    highlight: true,
    detail: 'C# / .NET によるサーバーサイド・Web API の開発を担当。',
    current: true,
    icon: FaBriefcase,
  },
  {
    date: '2020.01',
    kind: 'work',
    title: '入社予定の Web 企業でアルバイト',
    detail: '大学院中退後、入社までの期間を同社でのアルバイトとして勤務。',
    icon: FaBriefcase,
  },
  {
    date: '2019.12',
    kind: 'edu',
    title: '豊橋技術科学大学大学院 工学研究科 情報・知能工学専攻 中退',
    highlight: true,
    icon: FaGraduationCap,
  },
  {
    date: '2019.03',
    kind: 'cert',
    title: 'TOEIC 公開テスト スコア 555 取得',
    ids: ['2440320-7'],
    icon: FaLanguage,
  },
  {
    date: '2018.04',
    kind: 'edu',
    title: '豊橋技術科学大学大学院 工学研究科 情報・知能工学専攻 入学',
    icon: FaGraduationCap,
  },
  {
    date: '2018.04',
    kind: 'cert',
    title: '基本情報技術者試験（FE）合格',
    shortTitle: '基本情報技術者試験（FE）',
    highlight: true,
    ids: ['第FE-04-11307号'],
    icon: FaLaptopCode,
  },
  {
    date: '2018.03',
    kind: 'edu',
    title: '愛知工科大学 機械システム工学科 卒業',
    highlight: true,
    icon: FaGraduationCap,
  },
  {
    date: '2016.12',
    kind: 'cert',
    title: '3次元CAD利用技術者試験 準1級 合格',
    ids: ['1612850050'],
    icon: FaCubes,
  },
  {
    date: '2016.11',
    kind: 'cert',
    title: '機械設計技術者試験 3級 合格',
    ids: ['第1630373号'],
    icon: FaWrench,
  },
  {
    date: '2015.11',
    kind: 'cert',
    title: '2次元CAD利用技術者試験 2級 合格',
    ids: ['1513250959'],
    icon: FaRulerCombined,
  },
  {
    date: '2015.10',
    kind: 'cert',
    title: 'ITパスポート試験 合格',
    ids: ['第IP-2015-10-00442号'],
    icon: FaLaptopCode,
  },
  {
    date: '2014.04',
    kind: 'edu',
    title: '愛知工科大学 機械システム工学科 入学',
    icon: FaGraduationCap,
  },
];

export const careerKindLabels = {
  work: '職歴',
  edu: '学歴',
  cert: '資格',
} as const;

/** トップページのキャリア欄に出す、学歴・職歴の主要な出来事（新しい順） */
export const careerHighlights = careerEvents.filter((e) => e.highlight && e.kind !== 'cert');

/** トップページの資格欄に出す資格（新しい順）。先頭を大きく表示する */
export const highlightedCertifications = careerEvents.filter(
  (e) => e.highlight && e.kind === 'cert'
);

/** 資格の番号。登録番号があればそれを優先する */
export const certificateNumber = (event: CareerEvent) =>
  event.ids?.find((id) => id.startsWith('登録番号')) ?? event.ids?.[0];
