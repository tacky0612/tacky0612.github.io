import { skillCategories as defaultCategories } from '../../../data/skills';
import type { SkillCategory } from '../../../data/types';
import { BrandIcon } from '../../ui/BrandIcon/BrandIcon';
import { Section } from '../../ui/Section/Section';

interface SkillsProps {
  categories?: SkillCategory[];
}

export const Skills = ({ categories = defaultCategories }: SkillsProps) => (
  <Section id="skills" title="スキル" tone="pale">
    <div className="flex flex-wrap gap-6">
      {categories.map((category) => (
        <div
          key={category.name}
          className="flex min-w-0 flex-[1_1_340px] flex-col gap-2 bg-white p-8 max-sm:p-5.5"
        >
          <h3 className="mb-2 text-lg font-black text-brand">{category.name}</h3>
          <ul>
            {category.skills.map((skill) => (
              <li
                key={skill.name}
                className="flex items-center gap-4 border-t border-[#E6ECF6] py-3"
              >
                <BrandIcon spec={skill.icon} />
                <span className="flex min-w-0 flex-auto flex-col gap-0.5">
                  <span className="text-[17px] font-extrabold">{skill.name}</span>
                  <span className="text-sm text-muted">{skill.note}</span>
                </span>
                {skill.since && (
                  <span className="shrink-0 text-sm font-extrabold text-brand">{skill.since}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
