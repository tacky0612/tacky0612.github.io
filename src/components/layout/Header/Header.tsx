import { useEffect, useId, useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';
import { ExternalLink } from '../../ui/ExternalLink/ExternalLink';

export type PageKey = 'home' | 'career';

interface HeaderProps {
  current: PageKey;
}

const navItems: { key: PageKey | 'github'; label: string; href: string; external?: boolean }[] = [
  { key: 'home', label: 'トップ', href: '/' },
  { key: 'career', label: 'キャリア', href: '/career/' },
  { key: 'github', label: 'GitHub', href: 'https://github.com/tacky0612', external: true },
];

/**
 * サイトのヘッダー。PC ではメニューを横に並べ、スマホ（640px 未満）ではハンバーガーメニューにする。
 */
export const Header = ({ current }: HeaderProps) => {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Esc キーでメニューを閉じる
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="bg-mist">
      <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-5 max-sm:gap-0 max-sm:px-5 max-sm:py-2">
        <a
          href="/"
          className="flex min-h-11 items-center text-xl font-extrabold text-ink hover:text-brand"
        >
          tacky0612.github.io
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-ink hover:bg-white/60 focus-visible:outline-3 focus-visible:outline-brand sm:hidden"
        >
          {open ? (
            <FaXmark aria-hidden="true" className="size-6" />
          ) : (
            <FaBars aria-hidden="true" className="size-6" />
          )}
        </button>

        <nav
          id={menuId}
          aria-label="メインメニュー"
          className={`max-sm:basis-full ${open ? '' : 'max-sm:hidden'}`}
        >
          <ul className="flex flex-wrap gap-1 text-[15px] font-semibold max-sm:flex-col max-sm:gap-0 max-sm:border-t max-sm:border-ink/10 max-sm:py-2 max-sm:text-base">
            {navItems.map((item) => {
              const isCurrent = item.key === current;
              const className = `inline-flex min-h-11 items-center px-3.5 hover:text-brand max-sm:w-full max-sm:px-1 ${
                isCurrent ? 'text-brand underline decoration-2 underline-offset-[6px]' : 'text-ink'
              }`;
              return (
                <li key={item.key}>
                  {item.external ? (
                    // サイト外へのリンクは、ほかの外部リンクと同じく新しいタブで開く
                    <ExternalLink
                      href={item.href}
                      variant="unstyled"
                      className={className}
                      onClick={close}
                    >
                      {item.label}
                    </ExternalLink>
                  ) : (
                    <a
                      href={item.href}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={className}
                      onClick={close}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
    </div>
  );
};

export default Header;
