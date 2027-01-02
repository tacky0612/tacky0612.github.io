import type { SocialLink } from '../../../data/types';
import { BrandIcon } from '../BrandIcon/BrandIcon';
import { ExternalLink } from '../ExternalLink/ExternalLink';

interface IconLinkProps {
  link: SocialLink;
}

/** アイコンだけを表示する外部リンク。サービス名は aria-label と title で伝える */
export const IconLink = ({ link }: IconLinkProps) => (
  <ExternalLink
    href={link.href}
    variant="unstyled"
    aria-label={link.label}
    title={link.label}
    className="flex size-18 items-center justify-center rounded-2xl bg-white hover:outline-2 hover:outline-brand focus-visible:outline-3 focus-visible:outline-brand"
  >
    <BrandIcon spec={link.icon} sizeClass="size-9" />
  </ExternalLink>
);

export default IconLink;
