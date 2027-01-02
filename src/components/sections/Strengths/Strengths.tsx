import { useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { strengths as defaultStrengths } from '../../../data/strengths';
import type { Strength } from '../../../data/types';
import { Section } from '../../ui/Section/Section';

/** react-icons は白で表示し、公式素材の画像は元の色を保つため白い台に載せる */
const SlideIcon = ({ icon }: { icon: Strength['icon'] }) => {
  if (typeof icon === 'object' && 'imageSrc' in icon) {
    return (
      <span className="flex size-36 items-center justify-center rounded-3xl bg-white max-sm:size-28">
        <img
          src={icon.imageSrc}
          alt=""
          aria-hidden="true"
          className="size-24 object-contain max-sm:size-18"
        />
      </span>
    );
  }
  const Icon = icon;
  return <Icon aria-hidden="true" className="size-28 text-white max-sm:size-20" />;
};

interface StrengthsProps {
  items?: Strength[];
}

const controlButton =
  'inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white';

/** 動きを減らす設定のときはスクロールアニメーションをしない */
const scrollBehavior = (): ScrollBehavior =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';

/** スクロール枠の左の余白（1 枚目を本文の左端にそろえるための padding） */
const paddingLeft = (el: HTMLElement) =>
  parseFloat(typeof window !== 'undefined' ? getComputedStyle(el).paddingLeft : '') || 0;

/**
 * 得意な領域のカルーセル。CSS の scroll-snap で横に並べ、次のカードの端を少し見せる。
 * スワイプ・横スクロール・前後ボタン・ドットで切り替えられる。自動では切り替わらない。
 */
export const Strengths = ({ items = defaultStrengths }: StrengthsProps) => {
  const [selected, setSelected] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const count = items.length;
  if (count === 0) return null;

  // items が途中で短くなっても範囲外を参照しないよう、常に件数で丸める
  const index = selected % count;

  /** 指定のスライドまでスクロールする（ボタン・ドット用） */
  const go = (next: number) => {
    const target = (next + count) % count;
    setSelected(target);
    const scroller = scrollerRef.current;
    const slide = slideRefs.current[target];
    if (scroller && slide) {
      const left = slide.offsetLeft - paddingLeft(scroller);
      scroller.scrollTo?.({
        left,
        behavior: scrollBehavior(),
      });
    }
  };

  /** 手でスクロールしたとき、左端に最も近いスライドを表示中とみなす */
  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const { scrollLeft, scrollWidth, clientWidth } = scroller;
    const pad = paddingLeft(scroller);
    // 右端まで送ったときは、最後のスライドを表示中とする
    if (scrollLeft >= scrollWidth - clientWidth - 2) {
      setSelected(count - 1);
      return;
    }
    let nearest = 0;
    slideRefs.current.slice(0, count).forEach((slide, i) => {
      if (!slide) return;
      const distance = Math.abs(slide.offsetLeft - pad - scrollLeft);
      const best = slideRefs.current[nearest];
      if (!best || distance < Math.abs(best.offsetLeft - pad - scrollLeft)) {
        nearest = i;
      }
    });
    setSelected(nearest);
  };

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
      {/*
        横スクロールの枠。画面の左右の端まで広げ、1 枚目は本文の左端にそろえる（padding と scroll-padding）。
        次のカードが画面の外へ流れていくように見せる。高さは一番高いスライドにそろう。
      */}
      <div
        ref={scrollerRef}
        role="region"
        aria-roledescription="カルーセル"
        aria-label="得意な領域の一覧"
        tabIndex={0}
        onScroll={handleScroll}
        className="relative ml-[calc(50%-50vw)] flex w-screen snap-x snap-mandatory scroll-px-[max(24px,calc(50vw-576px))] gap-6 overflow-x-auto overscroll-x-contain px-[max(24px,calc(50vw-576px))] [scrollbar-width:none] focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-white max-sm:scroll-px-5 max-sm:gap-4 max-sm:px-5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => {
          const active = i === index;
          return (
            <div
              key={item.id}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              role="group"
              aria-roledescription="スライド"
              aria-label={`${i + 1} / ${count}：${item.title}`}
              aria-hidden={!active}
              inert={!active}
              className="flex w-[min(1056px,calc(100vw-96px))] shrink-0 snap-start flex-wrap bg-white text-ink max-sm:w-[calc(100vw-72px)]"
            >
              <div className="flex flex-[0_0_260px] items-center justify-center bg-ink max-sm:min-h-[150px] max-sm:flex-[1_1_100%]">
                <SlideIcon icon={item.icon} />
              </div>
              <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-3.5 px-12 py-10 max-sm:p-6">
                {item.since && (
                  <p className="text-[15px] font-extrabold text-brand">{item.since}</p>
                )}
                <h3 className="text-[32px] font-black max-sm:text-2xl">{item.title}</h3>
                <p className="text-base leading-[1.9] text-muted">{item.description}</p>
                <ul className="list-disc pl-5 text-[15px] leading-loose">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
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
