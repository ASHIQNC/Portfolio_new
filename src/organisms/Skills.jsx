import { ME } from '../data/profile';
import { spot, card } from '../atoms/Card';
import { Tag } from '../atoms/Tag';
import { Section } from '../molecules/Section';

const Skills = () => (
  <Section id='skills' title='Skills'>
    <div className='grid gap-4 sm:grid-cols-2'>
      {ME.skills.map(([n, v]) => (
        <div key={n} onPointerMove={spot} className={card}>
          <h3 className='mb-3 font-bold'>{n}</h3>
          <ul className='flex flex-wrap gap-2'>
            {v.split(', ').map((k) => (
              <Tag key={k}>{k}</Tag>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);
export { Skills };
