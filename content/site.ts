/*
 * Every word on the site lives here. Layout files never need touching for copy changes.
 *
 * Rules: short and plain. No em dashes. Never invent a number, a review or a result.
 * Anything in [square brackets] is a placeholder that shows on the page until Tam fills it.
 * Lines marked NEW were written for this version and are waiting for Tam's yes.
 */

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tammaiportfolio.vercel.app',
  name: 'Tam Mai',
  shop: "Tam's Souvenir Shop",
  email: 'tammaingocphuong@gmail.com',
  resume: '/resume.pdf',
  linkedin: 'https://www.linkedin.com/in/tammaingoc/',
  github: 'https://github.com/tammai1610',
};

export const mailto = (subject?: string) =>
  `mailto:${SITE.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

export const NAV = [
  { href: '/#work', label: 'Work' },
  { href: '/#about', label: 'About' },
  { href: '/lab', label: 'Lab' },
];

export const SEO = {
  home: {
    title: 'Tam Mai | Product Manager and Product Analyst portfolio',
    description:
      'Tam Mai, Business Analytics at USF (May 2027). Product and data work at Micron, Quiescent, USF Honors College, VSP Vision and Elevance Health. Open to PM and Product Analyst roles.',
  },
  quiescent: {
    title: 'Quiescent case study | Tam Mai, Technical Product Manager',
    description:
      'How Tam Mai took Quiescent, a reading app, from 0 to 1 as Technical Product Manager: discovery, scoping 18 ideas to 6 features, the PRD and the launch.',
  },
  lab: {
    title: 'The Lab | Tam Mai reading shelf and kitchen',
    description: 'The books that shaped how Tam Mai works, and the dishes from her kitchen.',
  },
};

export const HERO = {
  line: "Lessons and memories from places I've been and products I've built.",
  name: 'Tam Mai',
  role: 'Product Manager and Product Analyst',
  oneLiner: 'I build products by listening to people and reading the data.',
  // NEW: the "real proof in one second" line. Facts from the resume.
  proof: 'Work shipped at Micron, USF Honors College, VSP Vision and Elevance Health. Now building Quiescent.',
  // NEW: from the brief's counter line.
  open: 'Open to full-time roles from May 2027',
  cta: 'Email me',
  secondary: 'See my work',
  art: 'Drawing of a small shop with a striped mustard awning, a red door and an arched window. Tam stands behind the glass.',
  photoAlt: 'Tam Mai smiling in a black blazer',
};

export const FEATURED = {
  label: 'Featured',
  name: 'Quiescent',
  tagline: 'Turn world knowledge into your own.',
  status: 'Launching Dec 6',
  role: 'Technical Product Manager · Team of 5 · Sept 2026 to now',
  problemLabel: 'Problem',
  problem: 'People read a lot, but little of it sticks.',
  didLabel: 'What I did',
  did: 'Co-led 10 user interviews, dropped the streak idea, and cut 18 ideas down to 6 features.',
  resultLabel: 'Result',
  result: '[First usage numbers after the Dec 6 launch]',
  tags: ['User interviews', 'Competitive analysis', 'PRD', 'Scoping', 'Figma'],
  more: 'Read the full story',
  prototype: { label: 'Try the prototype', href: 'https://quiescenttest.netlify.app/signin' },
  talk: "Want the details? Let's talk.",
  markAlt: 'Quiescent logo, a turtle shell shaped like an open book',
};

export type Frame = {
  id: string;
  place: string;
  role: string;
  dates: string;
  outcome: string;
  photo: string;
  photoAlt: string;
  did: string[];
  lesson: string;
  docs?: { label: string; href: string }[];
};

export const FILM = {
  label: 'Experience',
  title: 'Film roll',
  intro: 'Four stops so far. Tap a frame for what I did and what I learned.', // NEW
  frames: [
    {
      id: 'micron',
      place: 'Micron Technology',
      role: 'Technical Product Manager Intern',
      dates: 'May to Aug 2026',
      outcome: 'Minutes agent for 18 PMs: accuracy about 48% to 85%',
      photo: '/img/micron-1.webp',
      photoAlt: 'Tam standing in front of the Micron sign in the office lobby',
      did: [
        'Scoped an AI meeting-minutes agent for 18 program managers from 10 user interviews.',
        'Killed v1 after the mid-point demo and rebuilt on Copilot Studio: accuracy about 48% to 85%, drafting time about 1.5 hrs to 30 min.',
        'Rebuilt a brittle single agent as 4 small agents and 2 automations to ship a monthly newsletter across 24 programs.',
        'Shipped a controller macro with a dry-run report for human review, saving 2 hrs a month.',
      ],
      lesson: 'The dots connected: as a PM, I built AI agents and workflows from 0 to 1, and learned that killing v1 is part of shipping.',
    },
    {
      id: 'honors',
      place: 'USF Judy Genshaft Honors College',
      role: 'Product Analyst',
      dates: 'June 2024 to now',
      outcome: 'Research Portal weekly actives about 1,200 to 5,300',
      photo: '/img/honors-1.webp',
      photoAlt: 'Tam with the Honors College team in a classroom',
      did: [
        'Ran faculty discovery on the Research Portal and shipped adoption dashboards. Weekly actives went from about 1,200 to 5,300 and unlocked a $10K grant.',
        'Own the roadmap for 12 self-serve dashboards across 3 portals.',
        'Found an outreach gap in advisor interviews and pitched a probation dashboard, now used by 9 advisors every week.',
      ],
      lesson: 'Here my data got real users: I listened to advisors and faculty first, then built what they would actually open every week.',
      docs: [{ label: 'Advisor training deck', href: 'https://claude.ai/artifact/4FxTc5KgppJYwko8UEiZTa' }],
    },
    {
      id: 'vsp',
      place: 'VSP Vision',
      role: 'Business Intelligence Analyst Intern',
      dates: 'June to Aug 2025',
      outcome: 'Forecast dashboard cut from 9 tabs to 2 views for 32 leaders',
      photo: '/img/vsp-1.webp',
      photoAlt: 'Tam smiling at her desk with two monitors',
      did: [
        'Cut a 9-tab forecasting dashboard to 2 views after asking leads which numbers they used, for 7 directors and 25 managers.',
        'Surfaced $2M in budget-to-actual variances across 17K+ records.',
        'Automated expense reconciliation across 40 cost centers, saving about 20 hours a month.',
      ],
      lesson: 'I started treating dashboards like products: I asked leaders what they used, then cut 9 tabs down to 2.',
    },
    {
      id: 'elevance',
      place: 'Elevance Health',
      role: 'Business Information Analyst Intern',
      dates: 'June to Aug 2024',
      outcome: 'Ticket resolution time cut 30%',
      photo: '/img/elevance-1.webp',
      photoAlt: 'The Elevance Health office building seen through a car windshield',
      did: [
        'Resolved 10 reporting tickets across 1.8M claim records with SQL for 15 claims stakeholders.',
        'Cut ticket resolution time 30% by pushing for live syncs instead of async back-and-forth.',
        'Tuned a claims dashboard processing 100K+ records a day so it loaded faster.',
      ],
      lesson: 'My first internship, still green: I learned how corporate works one SQL ticket at a time, and that one meeting can beat a week of emails.',
    },
  ] satisfies Frame[],
  openLabel: 'What I did',
  lessonLabel: 'What I learned',
};

export const LETTERS = {
  label: 'Notes left at the counter', // NEW
  title: 'Letters from people I worked with', // NEW
  letters: [
    {
      company: 'Micron',
      name: 'Jyotika Roychowdhury',
      title: 'Staff Program Manager, PMO, Micron Technology',
      pdf: '/micron-letter.pdf',
      quote:
        'She did a great job of balancing the technical details while keeping the broader objectives and priorities in mind. Her resourcefulness, tenacity and dedication are commendable.',
    },
    {
      company: 'VSP Vision',
      name: 'Brianne Melrose',
      title: 'GTS Business Management, VSP Vision',
      pdf: '/vsp-letter.pdf',
      quote:
        'Tam presented her updates with clarity and confidence, earning praise for both her technical execution and her strategic thinking. She has my highest recommendation.',
    },
  ],
  teamLabel: 'From the Micron team',
  postcards: [
    { name: 'Bruce', role: 'Solutions Architect', quote: 'Precise, thoughtful questioning reflects someone who is actually digesting the information and thinking a step ahead.' },
    { name: 'AJ', role: 'Staff Program Manager', quote: 'She asks great and valuable questions, really wants to get to know a full process, and comes up with creative and valuable solutions.' },
    { name: 'Brian', role: 'Staff Program Manager', quote: 'Rather than simply executing assigned tasks, she demonstrated initiative by proposing new ideas that increased the value of the solution.' },
  ],
  readLetter: 'Read the full letter',
};

export type Project = {
  id: string;
  name: string;
  art: 'magnetShop' | 'magnetObservatory' | 'magnetFinpulse';
  artLabel: string;
  result: string;
  tools: string;
  dates: string;
  // Fill these in later. Empty fields are hidden on the page.
  problem?: string;
  contribution?: string;
  links: { label: string; href: string }[];
};

export const MAGNETS = {
  label: 'Projects',
  title: 'Fridge door',
  intro: 'Souvenirs from things I built on my own. Tap one for the details.', // NEW
  projects: [
    {
      id: 'observatory',
      name: 'AI Displacement Observatory',
      art: 'magnetObservatory',
      artLabel: 'Magnet drawing of a telescope and two stars',
      result: 'Cut extract runtime 6x with async I/O.',
      tools: 'Python · DuckDB · dbt',
      dates: 'Aug 2026 to now',
      problem: '',
      contribution: '',
      links: [{ label: 'GitHub', href: 'https://github.com/tammai1610/ai-displacement-observatory' }],
    },
    {
      id: 'finpulse',
      name: 'FinPulse Fraud Detection Pipeline',
      art: 'magnetFinpulse',
      artLabel: 'Magnet drawing of a bank card with a red pulse line',
      result: '5 fraud datasets into a 1.15M-row fact table.',
      tools: 'Python · Spark · HDFS · Docker',
      dates: 'April 2026',
      problem: '',
      contribution: '',
      links: [{ label: 'GitHub', href: 'https://github.com/alazzawiusf/Data-Wranglers-Final-Project' }],
    },
    {
      id: 'shop',
      name: "Tam's Souvenir Shop",
      art: 'magnetShop',
      artLabel: 'Magnet drawing of a tiny shop with an arched door',
      result: 'This portfolio, designed as a little shop so my work feels like something you can keep.',
      tools: 'Next.js · TypeScript · Vercel · Claude',
      dates: 'Oct 2026 to now',
      problem: '',
      contribution: '',
      links: [{ label: 'GitHub', href: 'https://github.com/tammai1610/Portfolio' }],
    },
  ] satisfies Project[],
  problemLabel: 'Problem',
  contributionLabel: 'What I did',
  toolsLabel: 'Tools',
};

export type Charm = {
  id: string;
  label: string;
  art: 'charmVietnam' | 'charmMountain' | 'charmBook' | 'charmCamera' | 'charmMeditation';
  note: string;
  photo?: { src: string; alt: string };
  link?: { label: string; href: string };
};

export const ABOUT = {
  label: 'About',
  title: 'Keychain rack',
  intro: 'I build products by listening to people and reading the data. Outside work: hiking, meditation, cooking and baking.',
  hint: 'Tap a charm.', // NEW
  charms: [
    { id: 'vietnam', label: 'Vietnam', art: 'charmVietnam', note: '[Tam to add: a line about Vietnam]' },
    {
      id: 'mountain',
      label: 'Mountain',
      art: 'charmMountain',
      note: '[Tam to add: a line about hiking]',
      photo: { src: '/img/rainier-1.webp', alt: 'Tam standing on a trail below Mt Rainier' },
    },
    {
      id: 'book',
      label: 'Book',
      art: 'charmBook',
      note: '[Tam to add: a line about reading]',
      link: { label: 'See my reading shelf', href: '/lab#shelf' },
    },
    { id: 'camera', label: 'Camera', art: 'charmCamera', note: '[Tam to add: what the camera charm holds]' },
    { id: 'meditation', label: 'Meditation', art: 'charmMeditation', note: '[Tam to add: a line about meditation]' },
  ] satisfies Charm[],
  card: {
    label: 'Shop owner',
    school: 'University of South Florida',
    degree: 'B.S. in AI & Business Analytics',
    date: 'Graduating May 2027',
    gpa: '3.84 GPA',
  },
  skills: [
    { title: 'Product', body: 'Roadmapping · PRDs · User interviews · Competitive analysis · Agile · Jira · Figma' },
    { title: 'Data', body: 'SQL · Python · R · Power BI · Tableau · DAX · dbt' },
    { title: 'AI and platforms', body: 'Claude · Copilot Studio · Atlassian Rovo · Databricks · Snowflake · Spark · AWS' },
  ],
  lab: { label: 'Visit the Lab: books and kitchen', href: '/lab' },
};

export const COUNTER = {
  label: 'Say hi',
  title: 'The counter',
  body: "Hiring for a PM or Product Analyst role? I'm open to full-time roles starting after I graduate in May 2027. Email me and I'll reply within a day.",
  cta: 'Email me',
  receipt: {
    shop: "TAM'S SOUVENIR SHOP",
    visit: 'Visit no.',
    empty: 'Look around the shop. What you open prints here.',
    lookedAt: 'You looked at',
    contact: 'Keep in touch',
    take: 'Take receipt (my resume)',
    clear: 'Clear receipt',
    privacy: 'Kept in your browser only. Nothing is sent anywhere.',
    thanks: 'THANK YOU · COME AGAIN!',
  },
  close: 'Thanks for stopping by. Until we meet again.',
};

/* Quiescent case study page. Facts only from Tam's Quiescent notes and resume.
   Do not claim: led (it was co-led) discovery, launch or usage numbers, live AI, coding. */
export const QUIESCENT = {
  label: 'Case study',
  name: 'Quiescent',
  tagline: 'Turn world knowledge into your own.',
  meta: 'Technical Product Manager · Team of 5 · Sept 2026 to now · Launching Dec 6',
  summary:
    'Quiescent is a web reader and Chrome extension. You save articles and PDFs from anywhere, read them in one calm, focused space, and come back to them later, so reading turns into understanding you keep.',
  sections: [
    {
      id: 'problem',
      title: 'Problem',
      head: 'People read a lot, but little of it sticks.',
      body: 'Articles pile up in open tabs and read-later lists, PDFs sit in different folders, and notes end up scattered. When readers want to return to an idea, they can’t find it or don’t remember it.',
    },
    {
      id: 'role',
      title: 'My role',
      head: 'Technical Product Manager, across research, product design and adoption metrics.',
      bullets: [
        'Co-led discovery across 10 user interviews.',
        'Benchmarked 5 tools and cut the first launch from 18 ideas to 6 features, to protect a 4-week build for 3 engineers.',
        'Wrote the MVP PRD with prioritized user stories and edge cases.',
        'Designed 3 core screens in Figma with reusable components.',
      ],
    },
    {
      id: 'user',
      title: 'Who it is for',
      head: 'Intentional readers.',
      body: 'People who read on purpose to learn something, not to pass time. Our interviews started with 3 competing personas, and we narrowed them down to this one segment.',
    },
    {
      id: 'insight',
      title: 'Insight',
      head: 'Streaks made reading feel like a chore.',
      body: 'The team first assumed daily streaks would keep people reading. In our first round of interviews, 3 of 6 readers said habit trackers already wore them out. So we dropped streaks and built around reflection and retention instead.',
    },
    {
      id: 'competitors',
      title: 'Competitors',
      head: 'Each tool solves one piece.',
      chips: ['Readwise', 'Matter', 'NotebookLM', 'Duolingo', 'Goodreads'],
      body: 'They resurface highlights, save for later, summarize with AI, build streaks, or track finished books. We skipped what they already do well and focused on the gap: coming back to what you read.',
    },
    {
      id: 'solution',
      title: 'Solution',
      head: 'A calm reader built for coming back.',
      bullets: [
        'Save from anywhere with the Chrome extension, or upload a file.',
        'Read in a Focused Reader with highlights, notes and a side panel.',
        'Ask AI to look up a term, never to summarize for you.',
        'Scoped from 18 ideas down to 6 features for the first launch.',
      ],
    },
    {
      id: 'results',
      title: 'Results',
      head: '[Launch numbers after Dec 6]',
      body: '[Tam to add: first usage metric and what the team learned from launch week.]',
    },
  ],
  imagesTitle: 'Images',
  images: [
    { id: 'reader', caption: '[Screenshot: the Focused Reader]' },
    { id: 'extension', caption: '[Screenshot: saving with the Chrome extension]' },
    { id: 'figma', caption: '[Screenshot: the 3 core screens in Figma]' },
  ],
  linksTitle: 'See the work',
  links: [
    { label: 'Live prototype', href: 'https://quiescenttest.netlify.app/signin' },
    { label: 'GitHub', href: 'https://github.com/quiescent-app/quiescent' },
    { label: 'Sign-in flow prototype', href: 'https://claude.ai/artifact/HRonVqtQdXK6npNjyFdh4L' },
    { label: 'Design handoff', href: 'https://claude.ai/artifact/2y7j5FKa7k8EyKL1L5djg5' },
  ],
  talk: "Want the details? Let's talk.",
  back: 'Back to the shop',
};

export const LAB = {
  label: 'The Lab',
  title: 'Reading shelf and kitchen',
  intro: 'The back room of the shop: books that changed how I work, and what I cook when I am done for the day.', // NEW
  shelf: {
    label: 'Reading shelf',
    title: 'Books on the shelf',
    takeaway: 'My takeaway',
    now: 'Reading now',
    books: [
      { title: 'Supercommunicators', author: 'Charles Duhigg', insight: "The best conversations aren't about being clever. They're about matching the kind of conversation the other person is trying to have." },
      { title: '7 Habits of Highly Effective People', author: 'Stephen Covey', insight: 'Shaped how I work and collaborate, and honestly, just how to be a better person.' },
      { title: 'The Courage to be Disliked', author: 'Kishimi & Koga', insight: "Separate what you can control from what you can't." },
      { title: 'Die with Zero', author: 'Bill Perkins', insight: 'Be intentional with time and energy. Optimize for meaningful experiences, not just accumulating more.' },
      { title: 'Fundamentals of Data Engineering', author: 'Reis & Housley', insight: 'Understand data ecosystems holistically. Think about infrastructure strategically, not just technically.' },
      { title: 'My Friends', author: 'Fredrik Backman', insight: 'A thoughtful lens on relationships, belonging, and what we owe the people who shape us.' },
      { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', insight: '', now: true },
      { title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', insight: '', now: true },
    ],
  },
  talk: "Hungry for more? Let's talk.", // NEW
  kitchen: {
    label: 'Kitchen',
    title: "Made in Tam's kitchen",
    text: "Sizzling, chopping, tasting. I found my peace in cooking and baking, and when I'm full, I'm ready to share the love.",
    dishes: [
      { src: '/img/dish-1.webp', caption: 'Caramelized pork belly and eggs', alt: 'A bowl of caramelized pork belly with braised eggs', w: 800, h: 757 },
      { src: '/img/dish-3.webp', caption: 'Grilled pork vermicelli', alt: 'A bowl of vermicelli with grilled pork, lettuce and pickled carrots', w: 800, h: 800 },
      { src: '/img/dish-2.webp', caption: 'Warm home meal', alt: 'A table of small Vietnamese dishes with rice and soup', w: 800, h: 600 },
      { src: '/img/dish-4.webp', caption: 'Chocolate chip cookies', alt: 'Thick chocolate chip cookies in a paper box', w: 800, h: 1067 },
      { src: '/img/dish-5.webp', caption: 'Tiramisu on Memorial Day, 2026', alt: 'A glass dish of tiramisu dusted with cocoa', w: 800, h: 1067 },
    ],
  },
};

export const FOOTER = {
  close: 'Thanks for stopping by. Until we meet again.',
};
