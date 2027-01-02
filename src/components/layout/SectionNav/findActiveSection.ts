export interface SectionNavItem {
  /** 移動先のセクションの id */
  id: string;
  label: string;
}

/** この割合（画面の上から）の線を越えたセクションを「表示中」とみなす */
const ACTIVE_LINE_RATIO = 0.4;

/**
 * 表示中のセクションの id を返す。画面上部の基準線を越えた最後のセクションを表示中とし、
 * ページの最下部まで来たら最後のセクションを、最初のセクションより上にいるときは null を返す。
 */
export const findActiveSection = (items: SectionNavItem[]): string | null => {
  const sections = items
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => el !== null);
  if (sections.length === 0) return null;

  const { scrollY, innerHeight } = window;
  const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  if (atBottom && scrollY > 0) return sections[sections.length - 1].id;

  const line = innerHeight * ACTIVE_LINE_RATIO;
  let active: string | null = null;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) active = section.id;
  }
  return active;
};
