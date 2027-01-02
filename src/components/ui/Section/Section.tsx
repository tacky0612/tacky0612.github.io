import { ReactNode } from 'react';

export type SectionTone = 'white' | 'blue' | 'pale' | 'navy' | 'mist';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  /** 背景色（色面の切り替えでセクションにメリハリをつける） */
  tone?: SectionTone;
  /** 見出しの右側に置く要素（カルーセルの操作ボタンなど） */
  headerAside?: ReactNode;
  className?: string;
}

const toneStyles: Record<SectionTone, string> = {
  white: 'bg-white text-ink',
  blue: 'bg-brand text-white',
  pale: 'bg-pale text-ink',
  navy: 'bg-ink text-white',
  mist: 'bg-mist text-ink',
};

export const Section = ({
  id,
  title,
  children,
  tone = 'white',
  headerAside,
  className = '',
}: SectionProps) => {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${toneStyles[tone]} ${className}`}>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-22 max-sm:gap-7 max-sm:px-5 max-sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id={headingId} className="text-[40px] font-black max-sm:text-[30px]">
            {title}
          </h2>
          {headerAside}
        </div>
        {children}
      </div>
    </section>
  );
};

export default Section;
