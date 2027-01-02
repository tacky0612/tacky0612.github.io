import { careerHighlights } from '../../../data/career';
import { Section } from '../../ui/Section/Section';

export const CareerHighlights = () => (
  <Section id="career" title="キャリア">
    <ol className="flex flex-col border-t-2 border-ink">
      {careerHighlights.map((item) => (
        <li key={item.date} className="flex flex-wrap gap-x-8 gap-y-1 border-b border-line py-5">
          <span className="flex-[0_0_100px] text-base font-extrabold text-brand">{item.date}</span>
          <span className="flex-[1_1_320px] text-lg font-bold">{item.title}</span>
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
