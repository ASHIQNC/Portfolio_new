import { ME } from '../data/profile';
import { Section } from '../molecules/Section';
import { ProjectCard } from '../molecules/ProjectCard';

const Projects = () => (
  <Section id='projects' title='Projects'>
    <h3 className='mb-3 font-bold text-[var(--mute)]'>Work projects</h3>
    <div className='grid gap-4 sm:grid-cols-2'>
      {ME.work.map(([n, t, k]) => (
        <ProjectCard key={n} name={n} text={t} stack={k} />
      ))}
    </div>
    <h3 className='mb-3 mt-10 font-bold text-[var(--mute)]'>BYJU’S projects</h3>
    <div className='grid gap-4 md:grid-cols-3'>
      {ME.byjus.map(([n, t, k]) => (
        <ProjectCard key={n} name={n} text={t} stack={k} />
      ))}
    </div>
    <h3 className='mb-3 mt-10 font-bold text-[var(--mute)]'>
      Personal projects
    </h3>
    <div className='grid gap-4 md:grid-cols-3'>
      {ME.projects.map(([n, t, k, u]) => (
        <ProjectCard key={n} name={n} text={t} stack={k} url={u} />
      ))}
    </div>
  </Section>
);
export { Projects };
