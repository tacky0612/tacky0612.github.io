import { socialLinks } from '../../../data/profile';
import { IconLink } from '../../ui/IconLink/IconLink';
import { Section } from '../../ui/Section/Section';

export const SocialLinks = () => (
  <Section id="links" title="リンク" tone="mist">
    <ul className="flex flex-wrap gap-4">
      {socialLinks.map((link) => (
        <li key={link.label}>
          <IconLink link={link} />
        </li>
      ))}
    </ul>
  </Section>
);

export default SocialLinks;
