import { Hero } from '../organisms/Hero';
import { Stack } from '../organisms/Stack';
import { Experience } from '../organisms/Experience';
import { Projects } from '../organisms/Projects';
import { AiLoop } from '../organisms/AiLoop';
import { Skills } from '../organisms/Skills';
import { Contact } from '../organisms/Contact';
import { PageTemplate } from '../templates/PageTemplate';
import { Education } from '../organisms/Education';

const Home = () => (
  <PageTemplate>
    <Hero />
    <Stack />
    <main>
      <Experience />
      <Projects />
      <AiLoop />
      <Skills />
      <Education />
      <Contact />
    </main>
  </PageTemplate>
);
export { Home };
