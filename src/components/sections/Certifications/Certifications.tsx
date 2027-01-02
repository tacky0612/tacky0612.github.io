import { featuredCertification, otherCertifications } from '../../../data/career';
import { ExternalLink } from '../../ui/ExternalLink/ExternalLink';
import { Section } from '../../ui/Section/Section';

export const Certifications = () => (
  <Section id="certifications" title="資格" tone="navy">
    <div className="flex flex-wrap gap-6">
      <div className="flex min-w-0 flex-[2_1_440px] flex-col gap-2.5 bg-brand p-8">
        <span className="text-[15px] font-bold text-mist">{featuredCertification.date}</span>
        <h3 className="text-[26px] leading-[1.35] font-black">{featuredCertification.name}</h3>
        <span className="text-sm text-mist">{featuredCertification.number}</span>
        <ExternalLink
          href={featuredCertification.link}
          variant="unstyled"
          className="inline-flex min-h-11 items-center self-start text-[15px] font-extrabold text-white hover:text-mist"
        >
          Credly で確認 ↗
        </ExternalLink>
      </div>
      <ul className="flex min-w-0 flex-[1_1_260px] flex-col gap-6">
        {otherCertifications.map((cert) => (
          <li key={cert.name} className="flex flex-col gap-1.5 border border-mist/35 p-6">
            <span className="text-sm font-bold text-mist">{cert.date}</span>
            <span className="text-lg font-extrabold">{cert.name}</span>
            <span className="text-[13px] text-[#C9D6F5]">{cert.number}</span>
          </li>
        ))}
      </ul>
    </div>
    <a
      href="/career/"
      className="inline-flex min-h-11 items-center self-start text-[15px] font-bold text-white hover:text-mist"
    >
      その他の資格はキャリアへ →
    </a>
  </Section>
);

export default Certifications;
