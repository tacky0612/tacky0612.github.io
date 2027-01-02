import { useState } from 'react';
import { careerEvents as defaultEvents, careerKindLabels } from '../../../data/career';
import type { CareerEvent, CareerKind } from '../../../data/types';
import { ExternalLink } from '../../ui/ExternalLink/ExternalLink';

type Filter = 'all' | CareerKind;

interface CareerTimelineProps {
  events?: CareerEvent[];
}

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'work', label: careerKindLabels.work },
  { key: 'edu', label: careerKindLabels.edu },
  { key: 'cert', label: careerKindLabels.cert },
];

/** 学歴・職歴は左、資格は右に置く（PC 表示時） */
const isLeft = (kind: CareerKind) => kind !== 'cert';

const chipStyles: Record<CareerKind, string> = {
  work: 'bg-brand text-white',
  edu: 'bg-ink text-white',
  cert: 'bg-tint text-brand-dark',
};

const dotStyles: Record<CareerKind, string> = {
  work: 'rounded-sm bg-brand border-brand',
  edu: 'rounded-sm bg-ink border-ink',
  cert: 'rounded-full bg-white border-brand',
};

const EventCard = ({ event }: { event: CareerEvent }) => {
  const Icon = event.icon;
  const { badge } = event;
  return (
    <article
      className={`flex flex-wrap items-center gap-x-5 gap-y-4 rounded-2xl border p-5 max-sm:p-4 ${
        event.current ? 'border-brand bg-pale' : 'border-line bg-white'
      }`}
    >
      <div className="flex min-w-[200px] flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
          {/* 公式バッジがある資格は、バッジと意味が重なる汎用アイコンを出さない */}
          {!badge && (
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-tint">
              <Icon aria-hidden="true" className="size-5.5 text-brand" />
            </span>
          )}
          <span className="text-[15px] font-extrabold tracking-[0.02em] text-brand">
            {event.date}
          </span>
          <span className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${chipStyles[event.kind]}`}>
            {careerKindLabels[event.kind]}
          </span>
          {event.current && (
            <span className="rounded-md bg-brand px-2.5 py-0.5 text-xs font-bold text-white">
              現在
            </span>
          )}
        </div>
        <h3 className="text-[17px] leading-[1.6] font-bold">{event.title}</h3>
        {event.detail && <p className="text-sm leading-[1.8] text-muted">{event.detail}</p>}
        {event.ids && (
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted tabular-nums">
            {event.ids.map((id) => (
              <span key={id}>{id}</span>
            ))}
          </p>
        )}
        {event.link && (
          <ExternalLink
            href={event.link.href}
            variant="unstyled"
            className="inline-flex min-h-11 items-center self-start text-sm font-bold text-brand hover:text-brand-dark"
          >
            {event.link.label} ↗
          </ExternalLink>
        )}
      </div>
      {badge && (
        // 公式の認定バッジ: 加工せず、白い背景の上に、ほかの要素と重ねずに置く
        <div className="shrink-0 bg-white">
          <img
            src={badge.src}
            alt={badge.alt}
            width={600}
            height={600}
            loading="lazy"
            className="block size-24 max-sm:size-20"
          />
        </div>
      )}
    </article>
  );
};

const Rail = ({ kind }: { kind: CareerKind }) => (
  <div aria-hidden="true" className="relative max-md:col-start-1 max-md:row-start-1">
    <span className="absolute top-0 bottom-0 left-[calc(50%-1px)] w-0.5 bg-rail" />
    <span
      className={`absolute top-7.5 left-[calc(50%-9px)] size-4.5 border-3 ${dotStyles[kind]}`}
    />
  </div>
);

export const CareerTimeline = ({ events = defaultEvents }: CareerTimelineProps) => {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = events.filter((e) => filter === 'all' || e.kind === filter);

  return (
    <section
      aria-labelledby="timeline-heading"
      className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pt-12 pb-28 max-sm:gap-7 max-sm:px-5 max-sm:pt-8 max-sm:pb-18"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="timeline-heading" className="text-[26px] font-extrabold">
          タイムライン
        </h2>
        <div role="group" aria-label="種類で絞り込む" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = f.key === filter;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.key)}
                className={`min-h-11 cursor-pointer rounded-full border px-4.5 text-sm font-bold ${
                  active
                    ? 'border-ink bg-ink text-white'
                    : 'border-rail bg-white text-ink hover:border-brand'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div
          aria-hidden="true"
          className="grid grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] pb-6 text-sm font-bold text-muted max-md:hidden"
        >
          <span className="text-right">学歴・職歴</span>
          <span />
          <span>資格</span>
        </div>
        <ol>
          {visible.map((event) => {
            const left = isLeft(event.kind);
            const card = (
              <div className="min-w-0 pb-6 max-md:col-start-2 max-md:row-start-1">
                <EventCard event={event} />
              </div>
            );
            const empty = <div className="max-md:hidden" />;
            return (
              <li
                key={`${event.date}-${event.title}`}
                data-side={left ? 'left' : 'right'}
                className="grid grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] max-md:grid-cols-[32px_minmax(0,1fr)]"
              >
                {left ? card : empty}
                <Rail kind={event.kind} />
                {left ? empty : card}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default CareerTimeline;
