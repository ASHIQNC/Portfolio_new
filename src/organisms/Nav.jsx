import { useState, useEffect } from 'react';
import { ME } from '../data/profile';
import { Icon } from '../atoms/Icon';
// import { Experience } from '../organisms/Experience';
// import { Projects } from '../organisms/Projects';
// import { Skills } from '../organisms/Skills';
// import { Contact } from '../organisms/Contact';

function Nav() {
  // Read the theme that index.html has already applied
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme !== 'dark',
  );
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const theme = light ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [light]);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
  }, [light]);
  return (
    <nav
      className='sticky z-10 border-b border-[var(--line)] bg-[var(--bg)]'
      style={{ top: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className='mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 px-5 md:px-8 py-3'>
        <a href='#top' className='mr-auto text-lg font-bold'>
          {ME.name}
        </a>
        <div
          id='menu'
          className={
            (menu ? 'flex rise' : 'hidden') +
            ' order-last w-full flex-col gap-4 py-3 md:order-none md:flex md:w-auto md:flex-row md:py-0'
          }
        >
          {[
            'Experience',
            'Projects',
            'AI',
            'Skills',
            'Education',
            'Contact',
          ].map((n) => (
            <a
              key={n}
              href={'#' + n.toLowerCase()}
              onClick={() => setMenu(false)}
              className='text-sm text-[var(--mute)] hover:text-[var(--accent)]'
            >
              {n}
            </a>
          ))}
        </div>
        {/* <button
          onClick={() => setLight(!light)}
          aria-label={light ? 'Use dark theme' : 'Use light theme'}
          className='p-1 text-[var(--accent)]'
        >
          <Icon
            d={
              light
                ? 'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z'
                : 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2'
            }
          />
        </button> */}

        <button
          onClick={() => setLight((prev) => !prev)}
          aria-label={light ? 'Use dark theme' : 'Use light theme'}
          className={`p-1 transition-colors duration-200 ${
            light ? 'text-black' : 'text-white'
          }`}
        >
          <Icon
            d={
              light
                ? 'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z'
                : 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2'
            }
          />
        </button>
        <button
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls='menu'
          aria-label={menu ? 'Close menu' : 'Open menu'}
          className='p-1 md:hidden'
        >
          <Icon d={menu ? 'M6 6l12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} />
        </button>
      </div>
    </nav>
  );
}
export { Nav };
