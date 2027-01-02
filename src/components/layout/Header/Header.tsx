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

export const Header = ({ current }: HeaderProps) => (
  <div className="bg-mist">
    <header className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-5 max-sm:px-5 max-sm:py-3">
      <a
        href="/"
        className="flex min-h-11 items-center text-xl font-extrabold text-ink hover:text-brand"
      >
        tacky0612
      </a>
      <nav aria-label="メインメニュー">
        <ul className="flex flex-wrap gap-1 text-[15px] font-semibold max-sm:text-sm">
          {navItems.map((item) => {
            const isCurrent = item.key === current;
            const className = `inline-flex min-h-11 items-center px-3.5 max-sm:px-2.5 hover:text-brand ${
              isCurrent ? 'text-brand underline decoration-2 underline-offset-[6px]' : 'text-ink'
            }`;
            return (
              <li key={item.key}>
                {item.external ? (
                  // サイト外へのリンクは、ほかの外部リンクと同じく新しいタブで開く
                  <ExternalLink href={item.href} variant="unstyled" className={className}>
                    {item.label}
                  </ExternalLink>
                ) : (
                  <a
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={className}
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

export default Header;
