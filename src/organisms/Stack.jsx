// const Stack = () => (
//   <ul
//     aria-label='Main technologies'
//     className='flex flex-wrap justify-center gap-2 border-y border-[var(--line)] py-8'
//   >
//     {[
//       'React',
//       'Next.js',
//       'TypeScript',
//       'Tailwind CSS',
//       'Zustand',
//       'TanStack Query',
//       'Commercetools',
//       'Contentstack',
//       'Amplience',
//       'JavaScript',
//       'Redux',
//       'Angular',
//       'Node.js',
//       'Express',
//       'Supabase',
//       'Clerk',
//       'Prisma',
//       'shadcn/ui',
//       'Material UI',
//       'SCSS',
//       'VTEX',
//       'Klaviyo',
//     ].map((k, i) => (
//       <li
//         key={k}
//         className='wave rounded-full border border-[var(--line)] px-3 py-1 text-sm'
//         style={{ animationDelay: i * 0.2 + 's' }}
//       >
//         {k}
//       </li>
//     ))}
//   </ul>
// );
// export { Stack };

// const technologies = [
//   { name: 'React.js', icon: 'react' },
//   { name: 'Next.js', icon: 'nextdotjs' },
//   { name: 'TypeScript', icon: 'typescript' },
//   { name: 'Tailwind CSS', icon: 'tailwindcss' },
//   //   { name: 'Zustand', icon: 'zustand' },
//   { name: 'TanStack Query', icon: 'tanstack' },
//   { name: 'Commercetools', icon: 'commercetools' },
//   { name: 'Contentstack', icon: 'contentstack' },
//   { name: 'Amplience', icon: 'amplience' },
//   { name: 'JavaScript', icon: 'javascript' },
//   { name: 'Redux', icon: 'redux' },
//   { name: 'Angular', icon: 'angular' },
//   { name: 'Node.js', icon: 'nodedotjs' },
//   { name: 'Express', icon: 'express' },
//   { name: 'Supabase', icon: 'supabase' },
//   { name: 'Clerk', icon: 'clerk' },
//   { name: 'Prisma', icon: 'prisma' },
//   { name: 'shadcn/ui', icon: 'shadcnui' },
//   { name: 'Material UI', icon: 'mui' },
//   { name: 'SCSS', icon: 'sass' },
//   { name: 'VTEX', icon: 'vtex' },
//   //   { name: 'Klaviyo', icon: 'klaviyo' },
// ];

// const Stack = () => (
//   <section
//     aria-label='Main technologies'
//     className='overflow-hidden border-y border-[var(--line)] py-8'
//   >
//     <div className='group relative flex overflow-hidden'>
//       <div className='flex w-max shrink-0 animate-[stack-scroll_35s_linear_infinite] group-hover:[animation-play-state:paused]'>
//         {technologies.map((tech) => (
//           <div
//             key={tech.name}
//             className='mx-2 flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 text-sm'
//           >
//             <img
//               src={`https://cdn.simpleicons.org/${tech.icon}`}
//               alt=''
//               aria-hidden='true'
//               loading='lazy'
//               className='h-4 w-4 object-contain'
//               onError={(e) => {
//                 e.currentTarget.style.display = 'none';
//               }}
//             />
//             <span className='whitespace-nowrap'>{tech.name}</span>
//           </div>
//         ))}
//       </div>

//       <div
//         aria-hidden='true'
//         className='flex w-max shrink-0 animate-[stack-scroll_35s_linear_infinite] group-hover:[animation-play-state:paused]'
//       >
//         {technologies.map((tech) => (
//           <div
//             key={tech.name}
//             className='mx-2 flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 text-sm'
//           >
//             <img
//               src={`https://cdn.simpleicons.org/${tech.icon}`}
//               alt=''
//               className='h-4 w-4 object-contain'
//               loading='lazy'
//             />
//             <span className='whitespace-nowrap'>{tech.name}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// export { Stack };

const items = [
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  // { name: "Zustand", icon: "zustand" },
  { name: 'TanStack Query', icon: 'tanstack' },
  { name: 'Commercetools', icon: 'commercetools' },
  { name: 'Contentstack', icon: 'contentstack' },
  { name: 'Amplience', icon: 'amplience' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Redux', icon: 'redux' },
  { name: 'Angular', icon: 'angular' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'Express', icon: 'express' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Clerk', icon: 'clerk' },
  { name: 'Prisma', icon: 'prisma' },
  { name: 'shadcn/ui', icon: 'shadcnui' },
  { name: 'Material UI', icon: 'mui' },
  { name: 'SCSS', icon: 'sass' },
  { name: 'VTEX', icon: 'vtex' },
  // { name: "Klaviyo", icon: "klaviyo" },
];

const Stack = () => (
  <section
    aria-label='Main technologies'
    className='overflow-hidden border-y border-[var(--line)] py-6'
  >
    <div className='track'>
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className='flex shrink-0 gap-3 pr-3'
        >
          {items.map(({ name, icon }) => (
            <li
              key={name}
              className='flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--line)] px-3 py-1 text-sm'
            >
              <img
                src={`https://cdn.simpleicons.org/${icon}/e9b44c`}
                alt=''
                className='h-4 w-4 object-contain'
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </section>
);

export { Stack };
