import { careerHighlights } from '../../../data/career';
import type { CareerEvent } from '../../../data/types';
import { Section } from '../../ui/Section/Section';

interface CareerHighlightsProps {
  events?: CareerEvent[];
}

export const CareerHighlights = ({ events = careerHighlights }: CareerHighlightsProps) => (
  <Section id="career" title="キャリア">
    <ol className="flex flex-col border-t-2 border-ink">
      {events.map((event) => (
        <li
          key={`${event.date}-${event.title}`}
          className="flex flex-wrap gap-x-8 gap-y-1 border-b border-line py-5"
        >
          <span className="flex-[0_0_100px] text-base font-extrabold text-brand">{event.date}</span>
          <span className="flex-[1_1_320px] text-lg font-bold">
            {event.shortTitle ?? event.title}
            {event.current && '（現在）'}
          </span>
        </li>
      ))}
    </ol>
    <a
      href="/career/"
      className="inline-flex min-h-11 items-center self-start text-[15px] font-bold text-brand hover:text-brand-dark"
    >
      キャリアをすべて見る →
    </a>
  </Section>
);

export default CareerHighlights;
