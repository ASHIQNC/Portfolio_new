// Each rule is [pattern, answer]. Patterns are tested against the message
// after it is lowercased and punctuation is removed ("what's" becomes "whats").

const GREETING =
  "Hey! Welcome to my portfolio. I'm Ashiq. Ask me about my experience, skills or projects!";

// The whole message has to match
const SMALL_TALK = [
  [
    /^(good (morning|afternoon|evening))( ashiq)?$/,
    'Hello! Thanks for visiting. What would you like to know about me?',
  ],
  [
    /^(how are you|how r u|hows it going)( doing)?( today)?$/,
    "I'm doing great, thanks for asking! How can I help you?",
  ],
  [
    /^(thanks|thank you)( so much| a lot| ashiq)?$/,
    "You're most welcome! Let me know if there's anything else you'd like to know.",
  ],
  [
    /^(bye|goodbye|see you)( later| ashiq)?$/,
    'Thanks for visiting my portfolio. Have a great day!',
  ],
  [
    /^(ok|okay|cool|nice|great|awesome)$/,
    "Glad to hear it! Anything else you'd like to know?",
  ],
  [
    /^(help|what can you do|what can i ask( you)?)$/,
    'You can ask about my experience, skills, projects, education or how to contact me.',
  ],
];

// The message only has to contain the pattern
const COMMON_QUESTIONS = [
  [
    /\b(who is ashiq|who are you|(about|introduce) (ashiq|yourself|you)$)/,
    "I'm Ashiq Rahman N C, a Software Engineer at Ayatacommerce based in Kochi, Kerala. I mainly work on the frontend with React, Next.js, TypeScript and Tailwind CSS.",
  ],
  [/\b(your name|whats the name)\b/, 'My name is Ashiq Rahman N C.'],
  [
    /\b(where (are|do) you (from|live|stay|based)|location)\b/,
    "I'm based in Kochi, Kerala, India.",
  ],
  [
    /\b(how many years|years of experience|how experienced)\b/,
    "I started working as a developer in November 2021, and I've been a Software Engineer at Ayatacommerce since April 2024.",
  ],
  [
    /\b(current (company|job|role)|where (do|are) you work(ing)?)\b/,
    "I'm currently a Software Engineer at Ayatacommerce.",
  ],
  [
    /\b(hire|hiring|available|opportunity|freelance)\b/,
    'Thanks for your interest! Email me at ashiqrahman55@gmail.com and we can talk about it.',
  ],
  [
    /\b(resume|cv)\b/,
    "Please email me at ashiqrahman55@gmail.com and I'll share my resume.",
  ],
  [/\bgithub\b/, 'My GitHub is github.com/ASHIQNC.'],
  [/\blinkedin\b/, 'My LinkedIn is linkedin.com/in/ashiqrahman07.'],
  [
    /\b(phone|mobile number|contact number|call you)\b/,
    'The best way to reach me is by email at ashiqrahman55@gmail.com.',
  ],
];

export { GREETING, SMALL_TALK, COMMON_QUESTIONS };
