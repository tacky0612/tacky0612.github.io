import { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { strengths as defaultStrengths } from '../../../data/strengths';
import type { Strength } from '../../../data/types';
import { Section } from '../../ui/Section/Section';

interface StrengthsProps {
  items?: Strength[];
}

const controlButton =
  'inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white';

/** 得意な領域を 1 枚ずつ切り替えて見せるカルーセル。自動では切り替わらない */
export const Strengths = ({ items = defaultStrengths }: StrengthsProps) => {
  const [index, setIndex] = useState(0);
  const count = items.length;
  const current = items[index];
  const Icon = current.icon;

  const go = (next: number) => setIndex((next + count) % count);

  const controls = (
    <div className="flex items-center gap-3">
      <span aria-live="polite" className="min-w-12 text-center text-[15px] font-bold">
        {index + 1} / {count}
      </span>
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="前の領域"
        className={controlButton}
      >
        <FaChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="次の領域"
        className={controlButton}
      >
        <FaChevronRight aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <Section id="strengths" title="得意な領域" tone="blue" headerAside={controls}>
      <div role="region" aria-roledescription="カルーセル" aria-label="得意な領域の一覧">
        <div
          role="group"
          aria-roledescription="スライド"
          aria-label={`${index + 1} / ${count}：${current.title}`}
          className="flex min-h-[340px] flex-wrap bg-white text-ink"
        >
          <div className="flex flex-[0_0_260px] items-center justify-center bg-ink max-sm:min-h-[150px] max-sm:flex-[1_1_100%]">
            <Icon aria-hidden="true" className="size-28 text-white max-sm:size-20" />
          </div>
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3.5 px-12 py-10 max-sm:p-6">
            {current.since && (
              <p className="text-[15px] font-extrabold text-brand">{current.since}</p>
            )}
            <h3 className="text-[32px] font-black max-sm:text-2xl">{current.title}</h3>
            <p className="text-base leading-[1.9] text-muted">{current.description}</p>
            <ul className="list-disc pl-5 text-[15px] leading-loose">
              {current.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-1">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`${item.title}を表示`}
            aria-current={i === index ? 'true' : undefined}
            className="inline-flex size-11 cursor-pointer items-center justify-center focus-visible:outline-3 focus-visible:outline-white"
          >
            <span
              aria-hidden="true"
              className={`h-2.5 rounded-full transition-[width] motion-reduce:transition-none ${
                i === index ? 'w-7 bg-white' : 'w-2.5 bg-white/45'
              }`}
            />
          </button>
        ))}
      </div>
    </Section>
  );
};

export default Strengths;
