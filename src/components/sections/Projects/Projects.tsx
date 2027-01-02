import { projects as defaultProjects } from '../../../data/projects';
import type { Project } from '../../../data/types';
import { ExternalLink } from '../../ui/ExternalLink/ExternalLink';
import { Section } from '../../ui/Section/Section';

interface ProjectsProps {
  items?: Project[];
}

const textLink =
  'inline-flex min-h-11 items-center text-[15px] font-extrabold text-brand hover:text-brand-dark';

export const Projects = ({ items = defaultProjects }: ProjectsProps) => (
  <Section id="projects" title="個人制作">
    {items.map((project) => (
      <article key={project.name} className="flex flex-wrap items-center gap-10">
        <ExternalLink
          href={project.demoUrl}
          variant="unstyled"
          className="block min-w-0 flex-[3_1_480px] border border-line"
        >
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            className="block h-auto w-full"
          />
        </ExternalLink>
        <div className="flex min-w-0 flex-[2_1_300px] flex-col gap-4">
          <h3 className="text-[32px] font-black">{project.name}</h3>
          <p className="text-base leading-[1.9] text-muted">{project.description}</p>
          <p className="text-sm font-bold text-brand">{project.techs.join(' ・ ')}</p>
          <div className="flex flex-wrap gap-6">
            <ExternalLink href={project.demoUrl} variant="unstyled" className={textLink}>
              デモページ ↗
            </ExternalLink>
            <ExternalLink href={project.sourceUrl} variant="unstyled" className={textLink}>
              ソースコード ↗
            </ExternalLink>
          </div>
        </div>
      </article>
    ))}
  </Section>
);

export default Projects;
