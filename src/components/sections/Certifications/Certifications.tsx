import { certificateNumber, highlightedCertifications } from '../../../data/career';
import type { CareerEvent } from '../../../data/types';
import { ExternalLink } from '../../ui/ExternalLink/ExternalLink';
import { Section } from '../../ui/Section/Section';

interface CertificationsProps {
  /** 先頭の資格を大きく表示する */
  events?: CareerEvent[];
}

export const Certifications = ({ events = highlightedCertifications }: CertificationsProps) => {
  if (events.length === 0) return null;
  const [featured, ...others] = events;

  return (
    <Section id="certifications" title="資格" tone="navy">
      <div className="flex flex-wrap gap-6">
        <div className="flex min-w-0 flex-[2_1_440px] flex-wrap items-center gap-8 bg-brand p-8 max-sm:gap-6">
          {featured.badge && (
            // AWS 認定バッジの規定: 加工せず、白い背景の上に、ほかの要素と重ねずに置く
            <div className="shrink-0 bg-white p-4">
              <img
                src={featured.badge.src}
                alt={featured.badge.alt}
                width={600}
                height={600}
                loading="lazy"
                className="block size-36 max-sm:size-28"
              />
            </div>
          )}
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2.5">
            <span className="text-[15px] font-bold text-mist">{featured.date}</span>
            <h3 className="text-[26px] leading-[1.35] font-black">
              {featured.shortTitle ?? featured.title}
            </h3>
            <span className="text-sm text-mist">{certificateNumber(featured)}</span>
            {featured.link && (
              <ExternalLink
                href={featured.link.href}
                variant="unstyled"
                className="inline-flex min-h-11 items-center self-start text-[15px] font-extrabold text-white hover:text-mist"
              >
                {featured.link.label} ↗
              </ExternalLink>
            )}
          </div>
        </div>
        {others.length > 0 && (
          <ul className="flex min-w-0 flex-[1_1_260px] flex-col gap-6">
            {others.map((cert) => (
              <li key={cert.title} className="flex flex-col gap-1.5 border border-mist/35 p-6">
                <span className="text-sm font-bold text-mist">{cert.date}</span>
                <span className="text-lg font-extrabold">{cert.shortTitle ?? cert.title}</span>
                <span className="text-[13px] text-[#C9D6F5]">{certificateNumber(cert)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <a
        href="/career/"
        className="inline-flex min-h-11 items-center self-start text-[15px] font-bold text-white hover:text-mist"
      >
        その他の資格はキャリアへ →
      </a>
    </Section>
  );
};

export default Certifications;
