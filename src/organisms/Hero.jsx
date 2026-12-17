// import { ME } from '../data/profile';

// const Hero = () => (
//   <header className='grid items-center gap-6 py-8 md:py-12 md:grid-cols-[minmax(0,1fr)_22rem]'>
//     <div>
//       <h1
//         aria-label={ME.name}
//         className='text-5xl sm:text-7xl md:text-7xl font-bold tracking-tight leading-none'
//       >
//         {['Ashiq', 'Rahman N C'].map((w, i) => (
//           <span key={w} aria-hidden='true' className='block'>
//             {[...w].map((c, j) => (
//               <span
//                 key={j}
//                 className='letter whitespace-pre'
//                 style={{ animationDelay: (i * 5 + j) * 0.06 + 's' }}
//               >
//                 {c}
//               </span>
//             ))}
//           </span>
//         ))}
//       </h1>
//       <p className='mt-5 text-xl font-medium text-[var(--accent)]'>{ME.role}</p>
//       <p className='mt-3 max-w-xl text-lg text-[var(--mute)]'>{ME.intro}</p>
//       <div className='mt-6 flex flex-wrap gap-3'>
//         <a
//           href='#experience'
//           className='rounded-lg bg-[var(--accent)] px-6 py-3 font-medium text-[var(--on)]'
//         >
//           View my experience
//         </a>
//         <a
//           href='https://github.com/ASHIQNC'
//           target='_blank'
//           rel='noreferrer'
//           className='rounded-lg border border-[var(--line)] px-6 py-3'
//         >
//           GitHub
//         </a>
//         <a
//           href='https://www.linkedin.com/in/ashiqrahman07'
//           target='_blank'
//           rel='noreferrer'
//           className='rounded-lg border border-[var(--line)] px-6 py-3'
//         >
//           LinkedIn
//         </a>
//       </div>
//     </div>
//     {/* hero banner */}
//     {/* <div className='relative mx-auto w-64 md:w-full md:max-w-sm'>

//       <div className='absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[var(--accent)]/20' />

//       <img
//         src='./assets/ashiq.jpg'
//         alt={ME.name}
//         className='rise relative aspect-[4/5] w-full rounded-2xl border border-[var(--line)] object-cover shadow-2xl'
//       />

//     </div> */}

//     <div className='relative mx-auto aspect-[4/5] w-64 md:w-full md:max-w-sm'>
//       {/* Gradient background shape */}
//       <div className='absolute right-0 top-0 h-[92%] w-[88%] rounded-[24%_24%_10%_10%] bg-gradient-to-br from-[#7662d9] via-[#593cc0] to-[#32136e]' />

//       {/* Dotted decoration */}
//       <div
//         className='absolute bottom-0 left-0 h-36 w-32 opacity-40'
//         style={{
//           backgroundImage: 'radial-gradient(#a1a1aa 2px, transparent 2px)',
//           backgroundSize: '16px 16px',
//         }}
//       />

//       {/* Portrait */}
//       {/* Portrait */}
//       <img
//         src='./assets/ashiq.jpg'
//         alt={ME.name}
//         className='absolute inset-0 z-10 h-full w-full
//     object-contain object-bottom
//     grayscale
//     transition-all duration-700 ease-in-out
//     hover:grayscale-0'
//       />

//       {/* Top-left decorative shape */}
//       <div className='absolute left-0 top-5 z-20 flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#f59a61] to-[#f5c94c] md:h-20 md:w-20'>
//         <div className='h-9 w-9 rounded-sm bg-white md:h-12 md:w-12' />
//       </div>

//       {/* Bottom-right decorative shape */}
//       <div className='absolute bottom-0 right-0 z-20 h-20 w-20 rounded-[25px] bg-gradient-to-br from-[#ff666e] to-[#ff8064] md:h-24 md:w-24' />
//     </div>
//   </header>
// );
// export { Hero };

import { ME } from '../data/profile';

const Hero = () => (
  // <header className='grid items-center gap-10 py-8 md:py-12 md:grid-cols-[minmax(0,1fr)_22rem]'>
  <header className='relative z-0 grid items-center gap-10 py-8 md:py-12 md:grid-cols-[minmax(0,1fr)_22rem]'>
    {/* Left content */}
    <div>
      <h1
        aria-label={ME.name}
        className='text-5xl sm:text-7xl md:text-7xl font-bold tracking-tight leading-none'
      >
        {['Ashiq', 'Rahman N C'].map((w, i) => (
          <span key={w} aria-hidden='true' className='block'>
            {[...w].map((c, j) => (
              <span
                key={j}
                className='letter whitespace-pre'
                style={{ animationDelay: (i * 5 + j) * 0.06 + 's' }}
              >
                {c}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <p className='mt-5 text-xl font-medium text-[var(--accent)]'>{ME.role}</p>

      <p className='mt-3 max-w-xl text-lg text-[var(--mute)]'>{ME.intro}</p>

      <div className='mt-6 flex flex-wrap gap-3'>
        <a
          href='#experience'
          className='w-full text-center rounded-lg bg-[var(--accent)] px-6 py-3 font-medium text-[var(--on)] sm:w-auto sm:text-left'
        >
          View my experience
        </a>

        <a
          href='https://github.com/ASHIQNC'
          target='_blank'
          rel='noreferrer'
          className='w-full rounded-lg border border-[var(--line)] px-6 py-3 text-center sm:w-auto sm:text-left'
        >
          GitHub
        </a>

        <a
          href='https://www.linkedin.com/in/ashiqrahman07'
          target='_blank'
          rel='noreferrer'
          className='w-full rounded-lg border border-[var(--line)] px-6 py-3 text-center sm:w-auto sm:text-left'
        >
          LinkedIn
        </a>
      </div>
    </div>

    {/* Right portrait design */}
    <div className='group hidden md:block relative mx-auto aspect-[4/5] w-64 md:w-full md:max-w-sm overflow-hidden'>
      {/* Purple background shape */}
      <div className='absolute right-0 top-[8%] h-[84%] w-[88%] rounded-[24%_24%_10%_10%] bg-gradient-to-br from-[#7662d9] via-[#593cc0] to-[#32136e]' />

      {/* Dotted decoration */}
      <div
        className='absolute bottom-[10%] left-0 z-10 h-36 w-32 opacity-60'
        style={{
          backgroundImage: 'radial-gradient(#a78bfa 2px, transparent 2px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Portrait */}
      <img
        src='./assets/ashiq3.png'
        alt={ME.name}
        className='rise absolute bottom-[8%]  z-10
    h-[100%] w-[120%] max-w-none
    -translate-x-1/2
    object-contain object-bottom
    grayscale
    transition-all duration-700 ease-in-out
    group-hover:grayscale-0
    md:h-[108%] md:w-[180%] md:left-[-46px]'
      />

      {/* Top-left decorative square */}
      <div className='absolute left-0 top-5 z-30 flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#f59a61] to-[#f5c94c] md:h-20 md:w-20'>
        <div className='h-9 w-9 rounded-sm bg-[#593cc0] md:h-12 md:w-12' />
      </div>

      {/* Bottom-right decorative square */}
      <div className='absolute bottom-[8%] right-0 z-30 h-20 w-20 rounded-[25px] bg-gradient-to-br from-[#ff666e] to-[#ff8064] md:h-24 md:w-24' />
    </div>
  </header>
);

export { Hero };
