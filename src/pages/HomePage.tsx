import Hero from '../components/sections/Hero/Hero';
import Strengths from '../components/sections/Strengths/Strengths';
import Skills from '../components/sections/Skills/Skills';
import Projects from '../components/sections/Projects/Projects';
import Certifications from '../components/sections/Certifications/Certifications';
import CareerHighlights from '../components/sections/CareerHighlights/CareerHighlights';
import SocialLinks from '../components/sections/SocialLinks/SocialLinks';
import SectionNav from '../components/layout/SectionNav/SectionNav';
import { homeSections } from '../data/sections';

/** トップページ。セクションごとに背景色を切り替えてメリハリをつける */
export const HomePage = () => (
  <>
    <SectionNav items={homeSections} />
    <Hero />
    <Strengths />
    <Skills />
    <Projects />
    <Certifications />
    <CareerHighlights />
    <SocialLinks />
  </>
);

export default HomePage;
