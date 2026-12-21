// import { useState, useRef, useEffect } from 'react';
// import { ME } from '../data/profile';
// import { Icon, SPK } from '../atoms/Icon';
// import { card } from '../atoms/Card';

// function Chat() {
//   const [open, setOpen] = useState(false);
//   const [log, setLog] = useState([
//     { me: false, t: 'Hi, pick a question and I’ll answer it.' },
//   ]);
//   const [voice, setVoice] = useState(true);
//   const [talking, setTalking] = useState(false);
//   const box = useRef(null);
//   const [more, setMore] = useState(false);
//   const can = 'speechSynthesis' in window;
//   useEffect(() => {
//     box.current.scrollTop = box.current.scrollHeight;
//   }, [log]);
//   useEffect(
//     () => () => {
//       can && speechSynthesis.cancel();
//     },
//     [],
//   );
//   const stop = () => {
//     can && speechSynthesis.cancel();
//     setTalking(false);
//   };
//   const say = (t) => {
//     if (!can) return;
//     speechSynthesis.cancel();
//     const u = new SpeechSynthesisUtterance(t);
//     u.onstart = () => setTalking(true);
//     u.onend = u.onerror = () => setTalking(false);
//     speechSynthesis.speak(u);
//   };
//   const ask = ([q, a]) => {
//     setLog((l) => [...l, { me: true, t: q }, { me: false, t: a }]);
//     voice ? say(a) : stop();
//   };
//   return (
//     <div
//       className='fixed right-4 z-20 flex flex-col items-end gap-3'
//       style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}
//     >
//       <section
//         aria-label='Ask me'
//         className={
//           'flex flex-col w-[min(32rem,calc(100vw-2rem))] h-[min(38rem,calc(100dvh-7rem))] origin-bottom-right rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-2xl transition-all duration-300 ' +
//           (open
//             ? 'visible opacity-100 scale-100'
//             : 'invisible opacity-0 scale-90')
//         }
//       >
//         <div className='flex items-center justify-between gap-3'>
//           <h2 className='text-lg font-bold'>Ask me</h2>
//           <button
//             onClick={() => {
//               voice && stop();
//               setVoice(!voice);
//             }}
//             aria-pressed={voice}
//             aria-label={voice ? 'Turn voice off' : 'Turn voice on'}
//             title={voice ? 'Voice on' : 'Voice off'}
//             className='rounded-full p-2 text-[var(--accent)] hover:bg-[var(--bg)]'
//           >
//             <Icon
//               d={
//                 SPK +
//                 (voice
//                   ? 'M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13'
//                   : 'M16 9l6 6M22 9l-6 6')
//               }
//             />
//           </button>
//         </div>
//         <div
//           ref={box}
//           aria-live='polite'
//           className='scroll my-3 flex-1 min-h-0 overflow-y-auto space-y-3 pr-1'
//         >
//           {log.map((m, i) => (
//             <p
//               key={i}
//               className={
//                 'w-fit max-w-[85%] rounded-xl px-4 py-2 ' +
//                 (m.me
//                   ? 'ml-auto bg-[var(--accent)] text-[var(--on)]'
//                   : 'border border-[var(--line)]')
//               }
//             >
//               {m.t}
//             </p>
//           ))}
//         </div>
//         {talking && (
//           <button
//             onClick={stop}
//             className='mb-3 text-sm font-medium text-[var(--accent)] underline'
//           >
//             Stop speaking
//           </button>
//         )}
//         {!can && (
//           <p className='mb-3 text-sm text-[var(--mute)]'>
//             This browser can’t play voice, so answers appear as text.
//           </p>
//         )}
//         <div className='flex flex-wrap gap-2'>
//           {(more ? ME.qa.slice(-8) : ME.qa.slice(0, 8)).map((p) => (
//             <button
//               key={p[0]}
//               onClick={() => ask(p)}
//               className='rounded-full border border-[var(--line)] px-3 py-1 text-xs sm:text-sm hover:border-[var(--accent)]'
//             >
//               {p[0]}
//             </button>
//           ))}
//           <button
//             onClick={() => setMore(!more)}
//             className='rounded-full px-3 py-1.5 text-sm font-medium text-[var(--accent)] underline'
//           >
//             {more ? 'Previous questions' : 'More questions'}
//           </button>
//         </div>
//       </section>
//       <button
//         onClick={() => {
//           open && stop();
//           setOpen(!open);
//         }}
//         aria-expanded={open}
//         aria-label={open ? 'Close chat' : 'Open chat'}
//         className='grid h-14 w-14 place-items-center rounded-full bg-[var(--accent)] text-[var(--on)] shadow-xl transition-transform hover:scale-110'
//       >
//         <Icon
//           d={
//             open
//               ? 'M6 6l12 12M18 6 6 18'
//               : 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'
//           }
//         />
//       </button>
//     </div>
//   );
// }
// export { Chat };

// import { useState, useRef, useEffect } from 'react';
// import { ME } from '../data/profile';
// import { Icon, SPK } from '../atoms/Icon';
// import { card } from '../atoms/Card';
// import ChatCharacter from '../atoms/ChatCharacter';
// function Chat() {
//   const [open, setOpen] = useState(false);
//   const [log, setLog] = useState([
//     { me: false, t: 'Hi, pick a question and I’ll answer it.' },
//   ]);
//   const [voice, setVoice] = useState(true);
//   const [talking, setTalking] = useState(false);
//   const [message, setMessage] = useState('');
//   const [listening, setListening] = useState(false);
//   const [speechError, setSpeechError] = useState('');
//   const [showAllQuestions, setShowAllQuestions] = useState(false);

//   const box = useRef(null);
//   const recognitionRef = useRef(null);

//   const can = typeof window !== 'undefined' && 'speechSynthesis' in window;

//   const canRecognize =
//     typeof window !== 'undefined' &&
//     ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

//   useEffect(() => {
//     if (box.current) {
//       box.current.scrollTop = box.current.scrollHeight;
//     }
//   }, [log]);

//   useEffect(() => {
//     return () => {
//       if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
//         window.speechSynthesis.cancel();
//       }
//       recognitionRef.current?.stop();
//     };
//   }, []);

//   const stop = () => {
//     if (can) window.speechSynthesis.cancel();
//     setTalking(false);
//   };

//   const say = (t) => {
//     if (!can || !voice) return;

//     window.speechSynthesis.cancel();

//     const u = new SpeechSynthesisUtterance(t);
//     u.lang = 'en-IN';
//     u.rate = 1;
//     u.pitch = 0.85;

//     const voices = window.speechSynthesis.getVoices();

//     const maleVoice = voices.find(
//       (v) =>
//         /male/i.test(v.name) && (v.lang === 'en-IN' || v.lang.startsWith('en')),
//     );

//     if (maleVoice) {
//       u.voice = maleVoice;
//     }

//     u.onstart = () => setTalking(true);
//     u.onend = () => setTalking(false);
//     u.onerror = () => setTalking(false);

//     window.speechSynthesis.speak(u);
//   };

//   const normalize = (text) =>
//     text
//       .toLowerCase()
//       .trim()
//       .replace(/[^\w\s]/g, '')
//       .replace(/\s+/g, ' ');

//   const getReply = (question) => {
//     const input = normalize(question);

//     if (/^(hi|hii|hiii|hello|hey|hai)\b/.test(input)) {
//       return "Hey! Welcome to my portfolio. I'm Ashiq. Feel free to ask me about my experience, technical skills or projects!";
//     }

//     if (/^(good morning|good afternoon|good evening)\b/.test(input)) {
//       return 'Hello! Thanks for visiting my portfolio. What would you like to know about me?';
//     }

//     if (/^(how are you|how r u)\b/.test(input)) {
//       return "I'm doing great, thanks for asking! Hope you're doing well too. How can I help you?";
//     }

//     if (/^(thank you|thanks)\b/.test(input)) {
//       return "You're most welcome! Happy to help. Let me know if there's anything else you'd like to know.";
//     }

//     if (/^(bye|goodbye|see you)\b/.test(input)) {
//       return 'Thanks for visiting my portfolio! Have a great day!';
//     }

//     // Match existing portfolio questions
//     const match = ME.qa.find(([q]) => {
//       const storedQuestion = normalize(q);

//       return (
//         input === storedQuestion ||
//         (storedQuestion.length > 5 &&
//           (input.includes(storedQuestion) || storedQuestion.includes(input)))
//       );
//     });

//     if (match) return match[1];

//     // Match common question keywords
//     const keywords = [
//       {
//         words: ['experience', 'work experience', 'career', 'job'],
//         question: 'What is your work experience?',
//       },
//       {
//         words: ['skill', 'skills', 'technologies', 'tech stack', 'technical'],
//         question: 'What are your strongest skills?',
//       },
//       {
//         words: ['education', 'degree', 'college', 'study'],
//         question: 'What did you study?',
//       },
//       {
//         words: ['project', 'projects', 'portfolio'],
//         question: 'What can you do?',
//       },
//       {
//         words: ['contact', 'email', 'reach'],
//         question: 'How can I contact you?',
//       },
//       {
//         words: ['byjus', 'byju'],
//         question: 'What did you do at BYJU’S?',
//       },
//       {
//         words: ['bridge', 'ayataone'],
//         question: 'What is the Bridge portal?',
//       },
//       {
//         words: ['commerce', 'commercetools', 'cms'],
//         question: 'What commerce platforms do you know?',
//       },
//     ];

//     for (const item of keywords) {
//       if (item.words.some((word) => input.includes(word))) {
//         const answer = ME.qa.find(
//           ([q]) => normalize(q) === normalize(item.question),
//         );

//         if (answer) return answer[1];
//       }
//     }

//     return "I'm not sure I understood that. You can ask me about my experience, skills, projects, education or technical background.";
//   };

//   const processQuestion = (question) => {
//     const trimmed = question.trim();

//     if (!trimmed) return;

//     const answer = getReply(trimmed);

//     setLog((previous) => [
//       ...previous,
//       { me: true, t: trimmed },
//       { me: false, t: answer },
//     ]);

//     if (voice) {
//       say(answer);
//     } else {
//       stop();
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!message.trim()) return;

//     processQuestion(message);
//     setMessage('');
//     setSpeechError('');
//   };

//   // Microphone voice recognition
//   const toggleListening = () => {
//     if (!canRecognize) {
//       setSpeechError(
//         'Voice input is not supported in this browser. Please use Chrome or Edge.',
//       );
//       return;
//     }

//     if (listening) {
//       recognitionRef.current?.stop();
//       return;
//     }

//     setSpeechError('');
//     stop();

//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;

//     const recognition = new SpeechRecognition();

//     recognition.lang = 'en-IN';
//     recognition.continuous = false;
//     recognition.interimResults = false;
//     recognition.maxAlternatives = 1;

//     recognition.onstart = () => {
//       setListening(true);
//       setSpeechError('');
//     };

//     recognition.onresult = (event) => {
//       const transcript = event.results?.[0]?.[0]?.transcript;

//       if (transcript && transcript.trim()) {
//         setMessage('');
//         processQuestion(transcript);
//       } else {
//         setSpeechError('No speech detected. Please try again.');
//       }
//     };

//     recognition.onerror = (event) => {
//       setListening(false);

//       if (event.error === 'not-allowed') {
//         setSpeechError('Please allow microphone access in your browser.');
//       } else if (event.error === 'no-speech') {
//         setSpeechError('No speech detected. Please try again.');
//       } else if (event.error === 'audio-capture') {
//         setSpeechError('No microphone found. Please check your device.');
//       } else {
//         setSpeechError('Unable to recognize speech. Please try again.');
//       }
//     };

//     recognition.onend = () => {
//       setListening(false);
//       recognitionRef.current = null;
//     };

//     recognitionRef.current = recognition;

//     try {
//       recognition.start();
//     } catch (error) {
//       setListening(false);
//       recognitionRef.current = null;
//       setSpeechError('Could not start microphone. Please try again.');
//     }
//   };

//   const ask = ([q, a]) => {
//     setLog((previous) => [
//       ...previous,
//       { me: true, t: q },
//       { me: false, t: a },
//     ]);

//     voice ? say(a) : stop();
//   };

//   return (
//     <div
//       className='fixed right-4 z-20 flex flex-col items-end gap-3'
//       style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}
//     >
//       <section
//         aria-label='Ask me'
//         className={
//           'flex flex-col w-[min(32rem,calc(100vw-2rem))] h-[min(38rem,calc(100dvh-7rem))] origin-bottom-right rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-2xl transition-all duration-300 ' +
//           (open
//             ? 'visible opacity-100 scale-100'
//             : 'invisible opacity-0 scale-90')
//         }
//       >
//         <div className='flex items-center justify-between gap-3'>
//           <h2 className='text-lg font-bold'>Ask me</h2>

//           <button
//             onClick={() => {
//               voice && stop();
//               setVoice(!voice);
//             }}
//             aria-pressed={voice}
//             aria-label={voice ? 'Turn voice off' : 'Turn voice on'}
//             title={voice ? 'Voice on' : 'Voice off'}
//             className='rounded-full p-2 text-[var(--accent)] hover:bg-[var(--bg)]'
//           >
//             <Icon
//               d={
//                 SPK +
//                 (voice
//                   ? 'M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13'
//                   : 'M16 9l6 6M22 9l-6 6')
//               }
//             />
//           </button>
//         </div>

//         <div
//           ref={box}
//           aria-live='polite'
//           className='scroll my-3 flex-1 min-h-0 overflow-y-auto space-y-3 pr-1'
//         >
//           {log.map((m, i) => (
//             <p
//               key={i}
//               className={
//                 'w-fit max-w-[85%] rounded-xl px-4 py-2 ' +
//                 (m.me
//                   ? 'ml-auto bg-[var(--accent)] text-[var(--on)]'
//                   : 'border border-[var(--line)]')
//               }
//             >
//               {m.t}
//             </p>
//           ))}
//         </div>

//         {talking && (
//           <button
//             onClick={stop}
//             className='mb-3 text-sm font-medium text-[var(--accent)] underline'
//           >
//             Stop speaking
//           </button>
//         )}

//         {speechError && (
//           <p className='mb-2 text-sm text-red-500'>{speechError}</p>
//         )}

//         {listening && (
//           <p className='mb-2 text-sm text-[var(--accent)]'>
//             Listening... Speak now.
//           </p>
//         )}

//         {/* Most Asked Questions */}
//         <div className='flex flex-wrap gap-2'>
//           {ME.qa.slice(0, showAllQuestions ? ME.qa.length : 8).map((p) => (
//             <button
//               key={p[0]}
//               onClick={() => ask(p)}
//               className='rounded-full border border-[var(--line)] px-3 py-1 text-xs sm:text-sm hover:border-[var(--accent)]'
//             >
//               {p[0]}
//             </button>
//           ))}

//           {ME.qa.length > 8 && (
//             <button
//               type='button'
//               onClick={() => setShowAllQuestions((previous) => !previous)}
//               aria-label={
//                 showAllQuestions
//                   ? 'Show fewer questions'
//                   : 'Show more questions'
//               }
//               title={
//                 showAllQuestions
//                   ? 'Show fewer questions'
//                   : 'Show more questions'
//               }
//               className='rounded-full border border-[var(--line)] p-2 text-[var(--accent)] hover:border-[var(--accent)]'
//             >
//               <Icon d={showAllQuestions ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
//             </button>
//           )}
//         </div>

//         {/* Input field and voice button */}
//         <form onSubmit={handleSubmit} className='mt-3 flex items-center gap-2'>
//           <input
//             type='text'
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             placeholder='Type your question...'
//             aria-label='Type your question'
//             className='min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm outline-none focus:border-[var(--accent)]'
//           />

//           <button
//             type='button'
//             onClick={toggleListening}
//             disabled={!canRecognize}
//             aria-label={listening ? 'Stop listening' : 'Speak your question'}
//             title={listening ? 'Stop listening' : 'Speak your question'}
//             className={
//               'rounded-xl border border-[var(--line)] p-2 hover:border-[var(--accent)] ' +
//               (listening ? 'text-red-500' : 'text-[var(--accent)]')
//             }
//           >
//             <Icon d='M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8' />
//           </button>

//           <button
//             type='submit'
//             disabled={!message.trim()}
//             className='rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-medium text-[var(--on)] disabled:opacity-50'
//           >
//             Send
//           </button>
//         </form>
//       </section>

//       <button
//         onClick={() => {
//           if (open) {
//             stop();
//             recognitionRef.current?.stop();
//             setListening(false);
//           }
//           setOpen(!open);
//         }}
//         aria-expanded={open}
//         aria-label={open ? 'Close chat' : 'Open chat'}
//         className='grid h-14 w-14 place-items-center rounded-full bg-[var(--accent)] text-[var(--on)] shadow-xl transition-transform hover:scale-110'
//       >
//         <Icon
//           d={
//             open
//               ? 'M6 6l12 12M18 6 6 18'
//               : 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'
//           }
//         />
//       </button>
//     </div>
//   );
// }

// export { Chat };

// text

import { useState, useRef, useEffect } from 'react';
import { ME } from '../data/profile';
import { Icon, SPK } from '../atoms/Icon';
import ChatCharacter from '../atoms/ChatCharacter';
import { GREETING, SMALL_TALK, COMMON_QUESTIONS } from '../data/chatAnswer';
function Chat() {
  const [open, setOpen] = useState(false);
  const chatRef = useRef(null);
  const [log, setLog] = useState([
    { me: false, t: 'Hi, pick a question and I’ll answer it.' },
  ]);
  const [voice, setVoice] = useState(true);
  const [talking, setTalking] = useState(false);
  const [message, setMessage] = useState('');
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [showAllQuestions, setShowAllQuestions] = useState(false);

  const box = useRef(null);
  const recognitionRef = useRef(null);

  const can = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const canRecognize =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  // Character animation state
  const characterState = listening
    ? 'listening'
    : talking
      ? 'speaking'
      : 'idle';

  // Automatically scroll to the latest message
  useEffect(() => {
    if (box.current) {
      box.current.scrollTop = box.current.scrollHeight;
    }
  }, [log]);

  // Stop speech and microphone when component unmounts
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
    };
  }, []);

  // Stop voice output
  const stop = () => {
    if (can) window.speechSynthesis.cancel();
    setTalking(false);
  };

  // Text-to-speech
  const say = (t) => {
    if (!can || !voice) return;

    window.speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'en-IN';
    u.rate = 1;
    u.pitch = 0.85;

    const voices = window.speechSynthesis.getVoices();

    const maleVoice = voices.find(
      (v) =>
        /male/i.test(v.name) && (v.lang === 'en-IN' || v.lang.startsWith('en')),
    );

    if (maleVoice) {
      u.voice = maleVoice;
    }

    u.onstart = () => setTalking(true);
    u.onend = () => setTalking(false);
    u.onerror = () => setTalking(false);

    window.speechSynthesis.speak(u);
  };

  // Normalize user input
  const normalize = (text) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, ' ');

  // Generate chatbot response
  // const getReply = (question) => {
  //   const input = normalize(question);

  //   if (/^(hi|hii|hiii|hello|hey|hai)\b/.test(input)) {
  //     return "Hey! Welcome to my portfolio. I'm Ashiq. Feel free to ask me about my experience, technical skills or projects!";
  //   }

  //   if (/^(good morning|good afternoon|good evening)\b/.test(input)) {
  //     return 'Hello! Thanks for visiting my portfolio. What would you like to know about me?';
  //   }

  //   if (/^(how are you|how r u)\b/.test(input)) {
  //     return "I'm doing great, thanks for asking! Hope you're doing well too. How can I help you?";
  //   }

  //   if (/^(thank you|thanks)\b/.test(input)) {
  //     return "You're most welcome! Happy to help. Let me know if there's anything else you'd like to know.";
  //   }

  //   if (/^(bye|goodbye|see you)\b/.test(input)) {
  //     return 'Thanks for visiting my portfolio! Have a great day!';
  //   }

  //   // Match existing portfolio questions
  //   const match = ME.qa.find(([q]) => {
  //     const storedQuestion = normalize(q);

  //     return (
  //       input === storedQuestion ||
  //       (storedQuestion.length > 5 &&
  //         (input.includes(storedQuestion) || storedQuestion.includes(input)))
  //     );
  //   });

  //   if (match) return match[1];

  //   // Match common question keywords
  //   const keywords = [
  //     {
  //       words: ['experience', 'work experience', 'career', 'job'],
  //       question: 'What is your work experience?',
  //     },
  //     {
  //       words: ['skill', 'skills', 'technologies', 'tech stack', 'technical'],
  //       question: 'What are your strongest skills?',
  //     },
  //     {
  //       words: ['education', 'degree', 'college', 'study'],
  //       question: 'What did you study?',
  //     },
  //     {
  //       words: ['project', 'projects', 'portfolio'],
  //       question: 'What projects have you worked on?',
  //     },
  //     {
  //       words: ['contact', 'email', 'reach'],
  //       question: 'How can I contact you?',
  //     },
  //     {
  //       words: ['byjus', 'byju'],
  //       question: 'What did you do at BYJU’S?',
  //     },
  //     {
  //       words: ['bridge', 'ayataone'],
  //       question: 'What is the Bridge portal?',
  //     },
  //     {
  //       words: ['commerce', 'commercetools', 'cms'],
  //       question: 'What commerce platforms do you know?',
  //     },
  //   ];

  //   for (const item of keywords) {
  //     if (item.words.some((word) => input.includes(word))) {
  //       const answer = ME.qa.find(
  //         ([q]) => normalize(q) === normalize(item.question),
  //       );

  //       if (answer) return answer[1];
  //     }
  //   }

  //   return "I'm not sure I understood that. You can ask me about my experience, skills, projects, education or technical background.";
  // };
  // Generate chatbot response
  const getReply = (question) => {
    const full = normalize(question);
    // Drop a leading "hi" so that "hi, tell me about ashiq" still gets answered
    const input = full.replace(
      /^(h+i+|h+y+|hello+|helo|hlo|he+y+|hai|hii+e|yo)\b( there| ashiq| bro)?\s*/,
      '',
    );

    if (!input) {
      return full
        ? GREETING
        : 'Please type a question about my experience, skills or projects.';
    }

    const talk = SMALL_TALK.find(([pattern]) => pattern.test(input));
    if (talk) return talk[1];

    // Match existing portfolio questions
    const match = ME.qa.find(([q]) => {
      const storedQuestion = normalize(q);

      return (
        input === storedQuestion ||
        (storedQuestion.length > 5 &&
          (input.includes(storedQuestion) ||
            (input.length > 8 && storedQuestion.includes(input))))
      );
    });

    if (match) return match[1];

    const common = COMMON_QUESTIONS.find(([pattern]) => pattern.test(input));
    if (common) return common[1];

    // Match common question keywords
    const keywords = [
      {
        words: ['experience', 'career', 'job'],
        question: 'What is your work experience?',
      },
      {
        words: ['skill', 'technologies', 'tech stack', 'technical'],
        question: 'What are your strongest skills?',
      },
      {
        words: ['education', 'degree', 'college', 'study'],
        question: 'What did you study?',
      },
      {
        words: ['project', 'portfolio'],
        question: 'What projects have you worked on?',
      },
      {
        words: ['contact', 'email', 'reach'],
        question: 'How can I contact you?',
      },
      { words: ['byju'], question: 'What did you do at BYJU’S?' },
      { words: ['bridge', 'ayataone'], question: 'What is the Bridge portal?' },
      {
        words: ['commerce', 'cms'],
        question: 'What commerce platforms do you know?',
      },
    ];

    for (const item of keywords) {
      if (item.words.some((word) => input.includes(word))) {
        const answer = ME.qa.find(
          ([q]) => normalize(q) === normalize(item.question),
        );

        if (answer) return answer[1];
      }
    }

    return "I'm not sure I understood that. You can ask me about my experience, skills, projects, education or technical background.";
  };
  // Process typed or spoken question
  const processQuestion = (question) => {
    const trimmed = question.trim();

    if (!trimmed) return;

    const answer = getReply(trimmed);

    setLog((previous) => [
      ...previous,
      { me: true, t: trimmed },
      { me: false, t: answer },
    ]);

    if (voice) {
      say(answer);
    } else {
      stop();
    }
  };

  // Submit typed question
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    processQuestion(message);
    setMessage('');
    setSpeechError('');
  };

  // Microphone voice recognition
  const toggleListening = () => {
    if (!canRecognize) {
      setSpeechError(
        'Voice input is not supported in this browser. Please use Chrome or Edge.',
      );
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    setSpeechError('');
    stop();

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setListening(true);
      setSpeechError('');
    };

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;

      if (transcript && transcript.trim()) {
        setMessage('');
        processQuestion(transcript);
      } else {
        setSpeechError('No speech detected. Please try again.');
      }
    };

    recognition.onerror = (event) => {
      setListening(false);

      if (event.error === 'not-allowed') {
        setSpeechError('Please allow microphone access in your browser.');
      } else if (event.error === 'no-speech') {
        setSpeechError('No speech detected. Please try again.');
      } else if (event.error === 'audio-capture') {
        setSpeechError('No microphone found. Please check your device.');
      } else {
        setSpeechError('Unable to recognize speech. Please try again.');
      }
    };

    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (error) {
      setListening(false);
      recognitionRef.current = null;
      setSpeechError('Could not start microphone. Please try again.');
    }
  };

  // Handle suggested questions
  const ask = ([q, a]) => {
    setLog((previous) => [
      ...previous,
      { me: true, t: q },
      { me: false, t: a },
    ]);

    voice ? say(a) : stop();
  };

  //close chat when click outside
  const closeChat = () => {
    stop();
    recognitionRef.current?.stop();
    setListening(false);
    setOpen(false);
  };

  // Close when the click or tap is outside the chat
  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      if (!chatRef.current?.contains(e.target)) closeChat();
    };

    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [open]);

  return (
    <div
      ref={chatRef}
      className='pointer-events-none fixed right-4 z-20 flex flex-col items-end gap-3'
      style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1rem)' }}
    >
      <section
        aria-label='Ask me'
        className={
          'flex flex-col w-[min(32rem,calc(100vw-2rem))] h-[min(38rem,calc(100dvh-7rem))] origin-bottom-right rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 shadow-2xl transition-all duration-300 ' +
          (open
            ? 'pointer-events-auto visible opacity-100 scale-100'
            : 'invisible opacity-0 scale-90')
        }
      >
        {/* Chat header with animated character */}
        <div className='flex items-center justify-between gap-3'>
          <div className='flex items-center gap-2'>
            <ChatCharacter state={characterState} />
            <h2 className='text-lg font-bold'>Ask me</h2>
          </div>

          {/* Voice toggle */}
          <button
            onClick={() => {
              voice && stop();
              setVoice(!voice);
            }}
            aria-pressed={voice}
            aria-label={voice ? 'Turn voice off' : 'Turn voice on'}
            title={voice ? 'Voice on' : 'Voice off'}
            className='rounded-full p-2 text-[var(--accent)] hover:bg-[var(--bg)]'
          >
            <Icon
              d={
                SPK +
                (voice
                  ? 'M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13'
                  : 'M16 9l6 6M22 9l-6 6')
              }
            />
          </button>
        </div>

        {/* Chat messages */}
        <div
          ref={box}
          aria-live='polite'
          className='scroll my-3 flex-1 min-h-0 overflow-y-auto space-y-3 pr-1'
        >
          {log.map((m, i) => (
            <p
              key={i}
              className={
                'w-fit max-w-[85%] rounded-xl px-4 py-2 ' +
                (m.me
                  ? 'ml-auto bg-[var(--accent)] text-[var(--on)]'
                  : 'border border-[var(--line)]')
              }
            >
              {m.t}
            </p>
          ))}
        </div>

        {/* Stop speaking */}
        {talking && (
          <button
            onClick={stop}
            className='mb-3 text-sm font-medium text-[var(--accent)] underline'
          >
            Stop speaking
          </button>
        )}

        {/* Speech error */}
        {speechError && (
          <p className='mb-2 text-sm text-red-500'>{speechError}</p>
        )}

        {/* Listening status */}
        {listening && (
          <p className='mb-2 text-sm text-[var(--accent)]'>
            Listening... Speak now.
          </p>
        )}

        {/* Most Asked Questions */}
        <div className='flex flex-wrap gap-2'>
          {ME.qa.slice(0, showAllQuestions ? ME.qa.length : 8).map((p) => (
            <button
              key={p[0]}
              onClick={() => ask(p)}
              className='rounded-full border border-[var(--line)] px-3 py-1 text-xs sm:text-sm hover:border-[var(--accent)]'
            >
              {p[0]}
            </button>
          ))}

          {ME.qa.length > 8 && (
            <button
              type='button'
              onClick={() => setShowAllQuestions((previous) => !previous)}
              aria-label={
                showAllQuestions
                  ? 'Show fewer questions'
                  : 'Show more questions'
              }
              title={
                showAllQuestions
                  ? 'Show fewer questions'
                  : 'Show more questions'
              }
              className='rounded-full border border-[var(--line)] p-2 text-[var(--accent)] hover:border-[var(--accent)]'
            >
              <Icon d={showAllQuestions ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
            </button>
          )}
        </div>

        {/* Input field and voice button */}
        <form onSubmit={handleSubmit} className='mt-3 flex items-center gap-2'>
          <input
            type='text'
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder='Type your question...'
            aria-label='Type your question'
            className='min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-transparent px-3 py-2 text-sm outline-none focus:border-[var(--accent)]'
          />

          <button
            type='button'
            onClick={toggleListening}
            disabled={!canRecognize}
            aria-label={listening ? 'Stop listening' : 'Speak your question'}
            title={listening ? 'Stop listening' : 'Speak your question'}
            className={
              'rounded-xl border border-[var(--line)] p-2 hover:border-[var(--accent)] ' +
              (listening ? 'text-red-500' : 'text-[var(--accent)]')
            }
          >
            <Icon d='M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8' />
          </button>

          <button
            type='submit'
            disabled={!message.trim()}
            className='rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-medium text-[var(--on)] disabled:opacity-50'
          >
            Send
          </button>
        </form>
      </section>

      {/* Chat open / close button */}
      <button
        onClick={() => {
          if (open) {
            stop();
            recognitionRef.current?.stop();
            setListening(false);
          }
          setOpen(!open);
        }}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className='pointer-events-auto grid h-14 w-14 place-items-center rounded-full bg-[var(--accent)] text-[var(--on)] shadow-xl transition-transform hover:scale-110'
      >
        <Icon
          d={
            open
              ? 'M6 6l12 12M18 6 6 18'
              : 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'
          }
        />
      </button>
    </div>
  );
}

export { Chat };
