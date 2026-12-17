import { ME } from '../data/profile';
import { card, spot } from '../atoms/Card';
import { Section } from '../molecules/Section';

const Education = () => (
  <Section id='education' title='Education'>
    <div className='grid gap-4 md:grid-cols-3'>
      {ME.education.map(([d, s, y]) => (
        <article
          key={d}
          onPointerMove={spot}
          className={card + ' flex flex-col'}
        >
          <p className='text-sm text-[var(--accent)]'>{y}</p>
          <h3 className='mt-2 text-xl font-bold'>{d}</h3>
          <p className='mt-2 text-[var(--mute)]'>{s}</p>
        </article>
      ))}
    </div>
  </Section>
);
export { Education };
