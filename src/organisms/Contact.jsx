// import { ME } from '../data/profile';
// import { Section } from '../molecules/Section';

// const Contact = () => (
//   <Section id='contact' title='Let’s work together'>
//     <p>
//       <a
//         href={'mailto:' + ME.email}
//         className='break-all text-xl md:text-3xl font-bold text-[var(--accent)]'
//       >
//         {ME.email}
//       </a>
//     </p>
//     <p className='mt-3 text-lg'>
//       <a href={'tel:' + ME.phone.replace(/ /g, '')}>{ME.phone}</a>
//     </p>
//     <p className='mt-4 text-[var(--mute)]'>
//       B.Tech in Electronics and Communication Engineering, MES College of
//       Engineering, Kuttipuram (2014 to 2018).
//     </p>
//   </Section>
// );
// export { Contact };

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { ME } from '../data/profile';
import { Section } from '../molecules/Section';

const field =
  'w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 text-base outline-none focus:border-[var(--accent)]';

const MESSAGES = {
  sent: 'Thanks! Your message has been sent.',
  error: 'Sorry, it didn’t send. Please email me directly.',
};

function Contact() {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { name, email, message, company } = Object.fromEntries(
      new FormData(form),
    );
    if (company) return; // hidden field: only bots fill it in

    setStatus('sending');
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { name, email, message },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      );
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <Section id='contact' title='Let’s work together'>
      <div className='grid gap-10 md:grid-cols-[1fr_1.4fr]'>
        <div>
          <p className='text-[var(--mute)]'>
            Send me a message, or reach me directly.
          </p>
          <a
            href={'mailto:' + ME.email}
            className='mt-4 block break-all text-xl font-bold text-[var(--accent)]'
          >
            {ME.email}
          </a>
          <a href={'tel:' + ME.phone.replace(/ /g, '')} className='mt-2 block'>
            {ME.phone}
          </a>
        </div>

        <form onSubmit={handleSubmit} className='grid gap-4 sm:grid-cols-2'>
          <input
            name='name'
            required
            placeholder='Your name'
            aria-label='Your name'
            className={field}
          />
          <input
            name='email'
            type='email'
            required
            placeholder='Your email'
            aria-label='Your email'
            className={field}
          />
          <textarea
            name='message'
            required
            rows={5}
            placeholder='Your message'
            aria-label='Your message'
            className={field + ' sm:col-span-2'}
          />
          <input
            name='company'
            tabIndex={-1}
            autoComplete='off'
            aria-hidden='true'
            className='hidden'
          />
          <button
            type='submit'
            disabled={status === 'sending'}
            className='justify-self-start rounded-lg bg-[var(--accent)] px-6 py-3 font-medium text-[var(--on)] disabled:opacity-50'
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p
            aria-live='polite'
            className='self-center text-sm text-[var(--mute)]'
          >
            {MESSAGES[status]}
          </p>
        </form>
      </div>
    </Section>
  );
}

export { Contact };
