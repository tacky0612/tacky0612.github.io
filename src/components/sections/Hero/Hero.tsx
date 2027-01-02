import { profile as defaultProfile } from '../../../data/profile';

export interface HeroProfile {
  name: string;
  introduction: string;
  images: {
    icon: { src: string; alt: string };
    photo: { src: string; alt: string };
  };
}

interface HeroProps {
  profile?: HeroProfile;
}

export const Hero = ({ profile = defaultProfile }: HeroProps) => (
  <section
    aria-label="プロフィール"
    className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-18 px-6 pt-16 pb-30 max-sm:gap-10 max-sm:px-5 max-sm:pt-6 max-sm:pb-22"
  >
    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
      <h1 className="text-[clamp(60px,9vw,120px)] leading-none font-black tracking-[-0.045em]">
        {profile.name}
      </h1>
      <p className="max-w-[500px] text-[17px] leading-[1.95] text-muted">{profile.introduction}</p>
    </div>
    <div className="relative min-w-0 flex-[0_1_420px] pb-7 pl-7 max-sm:order-first max-sm:mx-auto max-sm:w-full max-sm:max-w-80">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[calc(100%-28px)] w-[calc(100%-28px)] bg-brand"
      />
      <img
        src={profile.images.icon.src}
        alt={profile.images.icon.alt}
        width={512}
        height={512}
        className="relative block aspect-square w-full object-cover"
      />
      <img
        src={profile.images.photo.src}
        alt={profile.images.photo.alt}
        width={168}
        height={168}
        className="absolute -bottom-12 -left-3 size-42 rounded-full border-8 border-white object-cover object-[40%_40%] max-sm:-bottom-9 max-sm:-left-2 max-sm:size-28 max-sm:border-6"
      />
    </div>
  </section>
);

export default Hero;
