import { useState, useEffect } from 'react';
import { card } from '../atoms/Card';
import { Section } from '../molecules/Section';
import { ParticleSphere } from '../atoms/ParticleSphere';

const STEPS = [
  ['Understand', 'I start with the problem and who it affects.'],
  ['Shape', 'I plan the screens, data and edge cases.'],
  ['Build', 'AI helps me draft and explore faster.'],
  ['Review', 'I check, test and decide what ships.'],
];
function AiLoop() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setOn((on + 1) % 4), 2600);
    return () => clearTimeout(t);
  }, [on]);
  return (
    <Section id='ai' title='How I use AI'>
      <p className='mb-6 max-w-2xl text-[var(--mute)]'>
        AI tools help me draft code and compare approaches. I still read, test
        and take responsibility for everything I ship.
      </p>
      <div className='grid items-center gap-6 md:grid-cols-[18rem_1fr]'>
        {/* <div aria-hidden='true' className='relative mx-auto h-64 w-64'>
          <div className='absolute inset-4 rounded-full border-2 border-dashed border-[var(--line)] spin' />
          <div
            className='absolute inset-4 transition-transform duration-1000'
            style={{ transform: `rotate(${on * 90}deg)` }}
          >
            <span className='absolute -top-3 left-1/2 -ml-3 h-6 w-6 rounded-full bg-[var(--accent)] shadow-[0_0_24px_var(--accent)]' />
          </div>
          <div className='absolute inset-16 grid place-items-center rounded-full border border-[var(--accent)] bg-[var(--card)] text-center'>
            <p>
              <span className='block text-sm text-[var(--mute)]'>Human</span>
              <strong key={on} className='rise block text-xl'>
                {STEPS[on][0]}
              </strong>
            </p>
          </div>
        </div> */}
        <div className='text-center'>
          <ParticleSphere />
          <p className='mt-3'>
            <span className='text-[var(--mute)]'>Human </span>
            <strong key={on} className='rise inline-block'>
              {STEPS[on][0]}
            </strong>
          </p>
        </div>
        <ol className='space-y-3'>
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <button
                onClick={() => setOn(i)}
                aria-pressed={i == on}
                className={
                  card +
                  ' block w-full text-left !py-4 ' +
                  (i == on
                    ? 'translate-x-2 !border-[var(--accent)]'
                    : 'opacity-60')
                }
              >
                <span className='block font-bold'>{t}</span>
                <span className='block text-sm'>{d}</span>
                {i == on && (
                  <span className='fill absolute bottom-0 left-0 h-1 bg-[var(--accent)]' />
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
export { AiLoop };
