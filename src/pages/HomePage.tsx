import Hero from '../components/sections/Hero/Hero';
import Strengths from '../components/sections/Strengths/Strengths';
import Skills from '../components/sections/Skills/Skills';
import Projects from '../components/sections/Projects/Projects';
import Certifications from '../components/sections/Certifications/Certifications';
import CareerHighlights from '../components/sections/CareerHighlights/CareerHighlights';
import SocialLinks from '../components/sections/SocialLinks/SocialLinks';

/** トップページ。セクションごとに背景色を切り替えてメリハリをつける */
export const HomePage = () => (
  <>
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
