import { useEffect, useState } from 'react';
import { findActiveSection } from './findActiveSection';

export type { SectionNavItem } from './findActiveSection';
import type { SectionNavItem } from './findActiveSection';

interface SectionNavProps {
  items: SectionNavItem[];
}

/**
 * PC 表示（1280px 以上）で画面の右端に出す、ページ内セクションへのリンク。
 * スクロール位置から表示中のセクションを強調し、ラベルはホバー・フォーカス時に表示する。
 */
export const SectionNav = ({ items }: SectionNavProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveId(findActiveSection(items));
    };
    // スクロールのたびに計算せず、1 フレームに 1 回にまとめる
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav
      aria-label="ページ内の移動"
      className="fixed top-1/2 right-4 z-10 -translate-y-1/2 max-xl:hidden"
    >
      <ul className="flex flex-col items-end">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                className="group relative flex size-11 items-center justify-center focus-visible:outline-3 focus-visible:outline-brand"
              >
                <span className="pointer-events-none absolute right-11 rounded-md bg-ink px-2.5 py-1 text-xs font-bold whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`rounded-full ring-2 transition-all motion-reduce:transition-none ${
                    active ? 'size-3.5 bg-brand ring-white' : 'size-2.5 bg-white ring-brand'
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SectionNav;
