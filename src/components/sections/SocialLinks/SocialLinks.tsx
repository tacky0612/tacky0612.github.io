import { socialLinks } from '../../../data/profile';
import type { SocialLink } from '../../../data/types';
import { IconLink } from '../../ui/IconLink/IconLink';
import { Section } from '../../ui/Section/Section';

interface SocialLinksProps {
  links?: SocialLink[];
}

export const SocialLinks = ({ links = socialLinks }: SocialLinksProps) => (
  <Section id="links" title="リンク" tone="mist">
    <ul className="flex flex-wrap gap-4">
      {links.map((link) => (
        <li key={link.label}>
          <IconLink link={link} />
        </li>
      ))}
    </ul>
  </Section>
);

export default SocialLinks;
