/* Every word on the site lives here. Edit copy in this file only; layout files never need touching for copy changes.
   Facts come from resume.pdf (the PM resume, November 2026). Quiescent is pre-launch: no launch or usage numbers,
   discovery was co-led, and the AI assistant is planned, not live. */

export const LINKS = {
  email:    'mailto:tammaingocphuong@gmail.com',
  emailText: 'tammaingocphuong@gmail.com',
  resume:   '/resume.pdf',
  linkedin: 'https://www.linkedin.com/in/tammaingoc/',
  github:   'https://github.com/tammai1610',
};

export const NAV = [
  ['featured', 'Featured'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['hi', 'Say hi'],
];

/* ---------- Hero: shop window + the counter (owner's note, member card, price tags) ---------- */
export const SHOPFRONT = {
  name: 'Tam Mai',
  signTop: 'OPEN',
  signBottom: 'to work',
  label: 'A little souvenir shop',
  title: "Tam's",
  tagline: 'A data person who cares about product, people, and the memories they make.',
  cta: 'Step inside',
  photo: '/photos/profile-photo.jpg',
  noteLabel: 'A note from the owner',
  note: "Hi, I'm Tam, and welcome to my little souvenir shop! My journey started in Vietnam and brought me to Florida, learning, making memories, and enjoying the process along the way. Everything here is a small souvenir of my work. I hope you enjoy it, and come back to visit again.",
  member: {
    school: 'University of South Florida',
    degree: 'B.S. in AI & Business Analytics',
    date: 'May 2027',
    gpa: '3.84 GPA',
  },
  tags: [
    { title: 'DATA ANALYSIS', body: 'SQL · Python (Pandas, NumPy, Polars) · R · Excel (Power Query) · VBA' },
    { title: 'BI & VISUALIZATION', body: 'Tableau · Power BI · DAX · dbt' },
    { title: 'AI TOOLS', body: 'Claude · Microsoft Copilot Studio · Atlassian Rovo' },
    { title: 'PLANNING & COLLABORATION', body: 'ProChain Fusion · Microsoft Project · Jira · Confluence · Stakeholder Interviews · Competitive Analysis' },
    { title: 'DATA PLATFORMS', body: 'Databricks · Snowflake · Spark · HDFS · AWS · Docker · GitHub' },
  ],
};

/* ---------- 01 · Featured: three posts, each one about something different ----------
   Body blocks: p (paragraph), h (heading), quote (pull quote), stats, photos, embed (live prototype). */
export const FEATURED = {
  label: 'Featured',
  title: 'The spotlight.',
  publication: "Tam's Notes",
  author: 'Tam Mai',
  avatar: '/photos/profile-photo.jpg',
  cta: 'Read the full story',
  readSuffix: 'min read',
  stories: [
    {
      id: 'quiescent', kicker: 'Product', cover: 'quiescent', status: 'Pre-launch · MVP Dec 1',
      title: 'The streak we never shipped',
      dek: 'What 18 reader interviews taught our team of 9 about building for retention, not habits.',
      period: 'Sep 2026 – Present',
      meta: 'Technical Product Manager · Quiescent · Team of 9',
      excerpt: 'We were sure daily streaks would keep people reading. Then readers told us habit trackers already wore them out, and the idea died before we built a single screen.',
      skills: ['User interviews', 'Competitive analysis', 'PRDs', 'LLM benchmarking', 'Launch readiness'],
      body: [
        { t: 'p', text: 'Quiescent is a reading app, a web reader plus a Chrome extension, for people who read to learn. You save articles and PDFs from anywhere, read them in one calm space, and come back to them later. We are a pre-launch team of 9, and I am the technical product manager.' },
        { t: 'h', text: 'The problem' },
        { t: 'p', text: 'People read a lot, but little of it sticks. Articles pile up in open tabs and read-later lists, PDFs sit in different folders, and notes end up scattered. When you want to return to an idea, you can’t find it, or you don’t remember it.' },
        { t: 'h', text: 'The idea we were sure about' },
        { t: 'p', text: 'We started out believing daily streaks would keep people reading. Streaks work for language apps, so why not for reading?' },
        { t: 'p', text: 'Then we listened. I co-led discovery across 18 user interviews and a 5-tool competitive analysis, and readers kept telling us the same thing: habit trackers already wore them out. Reading was the one thing they did not want to turn into a chore.' },
        { t: 'quote', text: 'Habit-tracker fatigue killed the streak concept before we built a single screen.' },
        { t: 'p', text: 'So we dropped streaks and built around reflection and retention instead. The interviews also narrowed 3 competing personas into one target segment: intentional readers, people who read on purpose to learn something.' },
        { t: 'h', text: 'Saying no to twelve features' },
        { t: 'p', text: 'Every tool we studied solves one piece. Readwise resurfaces highlights, Matter saves for later, NotebookLM summarizes, Duolingo builds streaks, Goodreads tracks finished books. We skipped what they already do well and focused on the gap: coming back to what you read.' },
        { t: 'stats', items: [{ n: '18 → 6', l: 'features in the MVP' }, { n: '19', l: 'user stories in the PRDs' }, { n: '95%', l: 'save success target' }] },
        { t: 'p', text: 'I cut the MVP scope from 18 features to 6 and wrote PRDs for 19 user stories. The bar for the most basic action, saving something, is 95% save success.' },
        { t: 'h', text: 'Pricing the AI before we build it' },
        { t: 'p', text: 'We are planning an AI assistant. Before anyone builds it, I benchmarked 8 LLMs on cost, latency, and risk. The estimate came out to about $0.0005 per query, which keeps projected costs under $5 a month at 100 users, with a daily usage cap and API key security rules.' },
        { t: 'h', text: 'Getting ready to launch' },
        { t: 'p', text: 'Right now I am leading our Chrome Web Store submission: Manifest V3, least-privilege permissions, a privacy policy, and a consent flow. I also wrote the invite and feedback form for a beta of 30 to 50 external testers, ahead of our December 1 MVP.' },
        { t: 'embed', src: 'https://quiescenttest.netlify.app/signin', label: 'quiescenttest.netlify.app' },
      ],
      links: [
        { label: 'GitHub', href: 'https://github.com/quiescent-app/quiescent' },
        { label: 'Clickable prototype', href: 'https://quiescenttest.netlify.app/signin' },
        { label: 'Sign-in flow prototype', href: 'https://claude.ai/artifact/HRonVqtQdXK6npNjyFdh4L' },
        { label: 'Design handoff', href: 'https://claude.ai/artifact/2y7j5FKa7k8EyKL1L5djg5' },
      ],
    },
    {
      id: 'gdg', kicker: 'Leadership', cover: '/photos/devfest-photo-1.jpg',
      title: '350 hackers, 50 volunteers, one weekend',
      dek: 'Directing DevFest and HackUSF for Google Developer Group on Campus at USF.',
      period: 'Jan 2025 – Apr 2026',
      meta: 'Community Team Chair, DevFest & HackUSF Director · GDG on Campus',
      excerpt: 'A hackathon runs on the people on the floor. Before HackUSF 2026 opened its doors to 350 participants, I trained the 50 volunteers who would run it.',
      skills: ['Team leadership', 'Volunteer training', 'Sponsor outreach', 'Event operations'],
      body: [
        { t: 'p', text: 'I joined Google Developer Group on Campus at USF as Community Team Chair in January 2025. By April 2026, I had directed two of our biggest events: DevFest 2025 and HackUSF 2026.' },
        { t: 'h', text: 'DevFest 2025: building the team first' },
        { t: 'p', text: 'DevFest brought 230 participants, 62% more than the year before. I led a team of 8 across 4 cross-functional teams: Marketing, Finance, Professional Development, and Executive.' },
        { t: 'stats', items: [{ n: '230', l: 'DevFest participants' }, { n: '+62%', l: 'attendance growth' }, { n: '8', l: 'people across 4 teams' }] },
        { t: 'h', text: 'HackUSF 2026: training the floor' },
        { t: 'p', text: 'HackUSF was bigger: 350 participants over one weekend. A hackathon runs on the people on the floor, so I trained 50 volunteers before the event.' },
        { t: 'photos', items: [{ src: '/photos/devfest-photo-1.jpg', caption: 'DevFest' }, { src: '/photos/devfest-photo-2.jpg', caption: 'Good people' }] },
        { t: 'h', text: 'Sponsors said yes eight times more often' },
        { t: 'p', text: 'I also ran sponsor outreach. Our conversion went from 0.75% to 6% year over year, 8x, and secured more than $8,000 in prizes for the hackers.' },
        { t: 'stats', items: [{ n: '350', l: 'HackUSF participants' }, { n: '50', l: 'volunteers trained' }, { n: '8x', l: 'sponsor conversion' }] },
      ],
      links: [
        { label: 'HackUSF 2026', href: 'https://2026.hackusf.com/' },
        { label: 'DevFest Tampa Bay', href: 'https://devfesttampabay.com' },
      ],
    },
    {
      id: 'micron', kicker: 'Ownership', cover: '/photos/micron-1.jpeg',
      title: 'Killing v1 in the middle of the summer',
      dek: 'Two AI agents, two rebuilds, and what it means to own a product when the first version is wrong.',
      period: 'May – Aug 2026',
      meta: 'Technical Program Manager Intern · Micron Technology · Boise, ID',
      excerpt: 'My first agent misread acronyms, and in semiconductors acronyms are everything. So I killed it, rebuilt it, and took accuracy from about 48% to about 85%.',
      skills: ['AI agents', 'Copilot Studio', 'Atlassian Rovo', 'ProChain Fusion', 'User interviews'],
      body: [
        { t: 'p', text: 'In summer 2026 I was a Technical Program Manager Intern at Micron in Boise. 18 program managers across 5 memory technologies were spending about 1.5 hours drafting each set of meeting minutes.' },
        { t: 'h', text: 'Start small' },
        { t: 'p', text: 'I scoped an AI meeting-minutes agent from 10 user interviews and shipped an MVP that cut drafting time from about 1.5 hours to about 30 minutes.' },
        { t: 'h', text: 'The version that had to go' },
        { t: 'p', text: 'v1 was built on RAG, and it misread acronyms. In semiconductors, acronyms are everything: a minutes agent that gets the program names wrong is worse than no agent at all.' },
        { t: 'p', text: 'So I killed it. I rebuilt on Copilot Studio with 9 context files that map programs to PDT stage gates and resolve acronyms by context.' },
        { t: 'stats', items: [{ n: '~48% → ~85%', l: 'minutes accuracy' }, { n: '~1.5 hrs → ~30 min', l: 'drafting time' }, { n: '24', l: 'programs in the newsletter' }] },
        { t: 'h', text: 'Then I did it again' },
        { t: 'p', text: 'My second project was a monthly cross-PMO newsletter. The first version was a single Rovo agent with 4 sequential modes, and it was brittle in testing. I scrapped it and rebuilt it as 4 lightweight agents and 2 automations. It now ships across 24 semiconductor programs.' },
        { t: 'h', text: 'Not everything needs an agent' },
        { t: 'p', text: 'I also shipped a macro that writes monthly module priorities into ProChain Fusion in a single API call, with a dry-run report so a person can audit it first. It saves 2 hours a month on scheduling.' },
        { t: 'photos', items: [{ src: '/photos/micron-1.jpeg', caption: 'Micron, Boise' }, { src: '/photos/micron-2.jpeg', caption: 'Summer 2026' }, { src: '/photos/micron-3.jpeg', caption: 'Good people' }] },
        { t: 'quote', text: 'She did a great job of balancing the technical details while keeping the broader objectives and priorities in mind. Her resourcefulness, tenacity and dedication are commendable.', by: 'Jyotika Roychowdhury, Staff Program Manager, PMO' },
      ],
      comments: [
        { quote: 'Rather than simply executing assigned tasks, she demonstrated initiative by proposing new ideas that increased the value of the solution.', name: 'Brian', role: 'Staff Program Manager' },
        { quote: 'Precise, thoughtful questioning reflects someone who is actually digesting the information and thinking a step ahead.', name: 'Bruce', role: 'Solutions Architect' },
        { quote: 'She asks great and valuable questions, really wants to get to know a full process, and comes up with creative and valuable solutions.', name: 'AJ', role: 'Staff Program Manager' },
      ],
      commentsLabel: 'From the team',
      links: [{ label: 'Recommendation letter', href: '/micron-letter.pdf' }],
    },
  ],
};

/* ---------- 02 · Experience: prints on a string, newest first ---------- */
export const EXPERIENCE = {
  label: 'Experience',
  title: 'Prints on a string.',
  labels: { resp: 'What I did', impact: 'Impact' },
  prints: [
    {
      id: 'micron', company: 'Micron Technology', role: 'Technical Program Manager Intern', dates: 'May – Aug 2026',
      photo: '/photos/micron-1.jpeg',
      resp: [
        'Scoped an AI meeting-minutes agent for 18 program managers across 5 memory technologies from 10 user interviews',
        'Killed the v1 RAG agent and rebuilt on Copilot Studio with 9 context files mapping programs to PDT stage gates',
        'Rebuilt a brittle Rovo agent as 4 lightweight agents + 2 automations for a monthly cross-PMO newsletter',
        'Shipped a single-API-call macro that writes monthly module priorities into ProChain Fusion, with a dry-run report',
      ],
      impact: ['Drafting time ~1.5 hrs → ~30 min', 'Accuracy ~48% → ~85%', 'Newsletter across 24 programs', '2 hrs/month saved on scheduling'],
      links: [{ label: 'Full story', href: '#/story/micron' }, { label: 'Letter from Micron', href: '/micron-letter.pdf' }],
    },
    {
      id: 'vsp', company: 'VSP Vision', role: 'Business Intelligence Analyst Intern', dates: 'Jun – Aug 2025',
      photo: '/photos/vsp-1.jpeg',
      resp: [
        'Pulled 17K+ financial records from ServiceNow into Excel to flag budget-to-actual variances',
        'Automated expense reconciliation across 40 cost centers and 3 finance systems (incl. Oracle, ServiceNow) with Power Query M and DAX',
        'Interviewed team leads on which KPIs each tier actually used, then cut a 9-tab forecasting dashboard to 2 views',
      ],
      impact: ['$2M in variances (±15%) surfaced', '~20 hrs/month of manual work cut', 'Served 7 directors and 25 managers'],
      links: [{ label: 'Letter from VSP', href: '/vsp-letter.pdf' }],
    },
    {
      id: 'honors', company: 'USF Judy Genshaft Honors College', role: 'Business Intelligence Developer', dates: 'Jun 2024 – Now',
      photo: '/photos/honors-1.jpeg',
      resp: [
        'Ran faculty discovery on Research Portal engagement and built adoption dashboards',
        'Found an at-risk student outreach gap in advisor interviews and pitched a probation-tracking dashboard',
        'Own 12 dashboards and wrote SQL validation (CTEs, window functions) before production',
      ],
      impact: ['Registered users 1,200 → 5,300 (~4x)', 'Helped unlock $10K in grants', 'Probation dashboard used by 9 advisors weekly', '5 discrepancies caught, advisor onboarding cut ~2 weeks'],
      links: [{ label: 'Advisor training deck', href: 'https://claude.ai/artifact/4FxTc5KgppJYwko8UEiZTa' }],
    },
    {
      id: 'elevance', company: 'Elevance Health', role: 'Business Information Analyst Intern', dates: 'Jun – Aug 2024',
      photo: '/photos/elevance-1.jpeg',
      resp: [
        'Resolved 10 reporting tickets across 1.8M claim records with SQL stored procedures, joins, and CTEs',
        'Pushed for cross-functional syncs to replace async back-and-forth between ops and engineering',
      ],
      impact: ['Data accuracy restored for 15 claims ops stakeholders', 'Ticket resolution time cut 30%'],
      links: [],
    },
  ],
  letters: [
    {
      no: '01', company: 'Micron', logo: '/logos/micron.png', badge: 'Exceeds Expectations', name: 'Jyotika Roychowdhury',
      title: 'Staff Program Manager, PMO', org: 'Micron Technology', pdf: '/micron-letter.pdf',
      quote: 'She did a great job of balancing the technical details while keeping the broader objectives and priorities in mind. Her resourcefulness, tenacity and dedication are commendable.',
    },
    {
      no: '02', company: 'VSP Vision', logo: '/logos/vsp.png', name: 'Brianne Melrose',
      title: 'GTS Business Management', org: 'VSP Vision', pdf: '/vsp-letter.pdf',
      quote: 'Tam presented her updates with clarity and confidence, earning praise for both her technical execution and her strategic thinking. She has my highest recommendation.',
    },
  ],
};

/* ---------- 03 · Projects: magnets, split into tabs ---------- */
export const PROJECTS = {
  label: 'Projects',
  title: 'Magnets.',
  tabs: [
    { id: 'product', label: 'Product' },
    { id: 'data', label: 'Data' },
  ],
  fields: { problem: 'Problem', contribution: 'What I did', tools: 'Tools', results: 'Results' },
  projects: [
    {
      id: 'quiescent', tab: 'product', name: 'Quiescent', poster: 'quiescent',
      line: 'Cut the MVP from 18 features to 6.', dates: 'September 2026 – Present',
      problem: 'Readers save more than they can keep. Ideas get lost across tabs, PDFs, and notes.',
      contribution: [
        'Co-led discovery across 18 user interviews and a 5-tool competitive analysis',
        'Wrote PRDs for 19 user stories',
        'Benchmarked 8 LLMs on cost, latency, and risk for a planned AI assistant',
        'Leading the Chrome Web Store submission and a beta of 30 to 50 testers',
      ],
      tools: ['Chrome Extensions (Manifest V3)', 'Claude', 'User interviews', 'Competitive analysis'],
      results: ['Killed the streak concept before any build', 'Scope cut from 18 features to 6', 'AI cost projected under $5/month at 100 users'],
      links: [{ label: 'Full story', href: '#/story/quiescent', internal: true }, { label: 'Clickable prototype', href: 'https://quiescenttest.netlify.app/signin' }, { label: 'GitHub', href: 'https://github.com/quiescent-app/quiescent' }],
    },
    {
      id: 'shop', tab: 'product', name: "Tam's Souvenir Shop", poster: 'shop',
      line: 'This portfolio, built as a shop you can walk through.', dates: 'October 2026',
      problem: 'A resume flattens people into bullets. I wanted my work to feel like something you can pick up and keep.',
      contribution: ['Designed the concept, the rooms, and the copy', 'Built it with Claude in React'],
      tools: ['React', 'Vite', 'Vercel', 'Claude'],
      results: ['Five rooms: spotlight, experience, projects, about, and a receipt', 'Receipt tracking stays in your browser'],
      links: [{ label: 'GitHub', href: 'https://github.com/tammai1610/Portfolio' }],
    },
    {
      id: 'observatory', tab: 'data', name: 'AI Displacement Observatory', poster: 'observatory',
      line: 'Cut extract runtime 6x with async I/O.', dates: 'August 2026 – Present',
      problem: 'Which jobs is AI most likely to change? The answer is spread across public labor data.',
      contribution: ['Built the extract pipeline from BLS, O*NET, and IPUMS', 'Moved slow extracts to async I/O'],
      tools: ['Python', 'DuckDB', 'dbt'],
      results: ['Extract runtime cut 6x'],
      links: [{ label: 'GitHub', href: 'https://github.com/tammai1610/ai-displacement-observatory' }],
    },
    {
      id: 'finpulse', tab: 'data', name: 'FinPulse Fraud Detection Pipeline', poster: 'finpulse',
      line: '5 fraud datasets into one 1.15M-row fact table.', dates: 'April 2026',
      problem: 'Fraud data came from 5 sources in 5 different shapes.',
      contribution: ['Unified the datasets into one fact table', 'Engineered 26 features for detection'],
      tools: ['Python', 'Spark', 'HDFS', 'Docker'],
      results: ['1.15M rows in one fact table', '26 features ready for modeling'],
      links: [{ label: 'GitHub', href: 'https://github.com/alazzawiusf/Data-Wranglers-Final-Project' }],
    },
  ],
};

/* ---------- 04 · About: keychain rack ---------- */
export const ABOUT = {
  label: 'About',
  title: 'The keychain rack.',
  charms: [
    { id: 'vietnam', label: 'Vietnam', kind: 'line',
      text: 'Where it all started. I grew up in Vietnam, and I still carry home with me: the food, the language, and the people.' },
    { id: 'mountain', label: 'Mountain', kind: 'photo',
      text: 'I hike to clear my head. Two favorites so far:',
      photos: [{ src: '/photos/rainier-1.jpeg', caption: 'Mt. Rainier' }, { src: '/photos/grandteton.jpeg', caption: 'Grand Teton' }] },
    { id: 'book', label: 'Book', kind: 'note', noteTitle: 'From the reading corner',
      text: 'The book that shaped how I work: 7 Habits of Highly Effective People. On my nightstand now: The Seven Husbands of Evelyn Hugo and Thinking, Fast and Slow.' },
    { id: 'camera', label: 'Camera', kind: 'photo',
      text: "Sizzling, chopping, tasting. I found my peace in cooking and baking, and when I'm full, I'm ready to share the love.",
      photos: [{ src: '/photos/dish-5.jpeg', caption: 'Tiramisu' }, { src: '/photos/dish-4.jpeg', caption: 'Chocolate chip cookies' }, { src: '/photos/dish-3.jpeg', caption: 'Grilled pork vermicelli' }] },
    { id: 'meditation', label: 'Meditation', kind: 'note', noteTitle: 'A quiet note',
      text: 'A few minutes of stillness each day. It keeps me calm enough to listen well, and that makes me better at everything else.' },
  ],
  lab: { label: 'Visit the lab' },
};

/* ---------- The lab (#/lab): full shelf and kitchen ---------- */
export const SHELF = {
  label: 'The lab',
  title: 'Bookshelf.',
  books: [
    { title: 'Die with Zero', author: 'Bill Perkins', insight: 'Be intentional with time and energy. Optimize for meaningful experiences, not just accumulating more.' },
    { title: 'The Courage to be Disliked', author: 'Kishimi & Koga', insight: "Separate what you can control from what you can't." },
    { title: 'Fundamentals of Data Engineering', author: 'Reis & Housley', insight: 'Understand data ecosystems holistically. Think about infrastructure strategically, not just technically.' },
    { title: 'My Friends', author: 'Fredrik Backman', insight: 'A thoughtful lens on relationships, belonging, and what we owe the people who shape us.' },
    { title: '7 Habits of Highly Effective People', author: 'Stephen Covey', insight: 'Shaped how I work and collaborate, and honestly, just how to be a better person.' },
    { title: 'Supercommunicators', author: 'Charles Duhigg', insight: "The best conversations aren't about being clever. They're about matching the kind of conversation the other person is trying to have." },
    { title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', insight: 'Currently reading.', now: true },
    { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', insight: 'Currently reading.', now: true },
  ],
  panelLabel: 'TAKEAWAY',
  homemade: {
    label: 'Homemade',
    small: "MADE IN TAM'S KITCHEN",
    text: "Sizzling, chopping, tasting. I found my peace in cooking and baking, and when I'm full, I'm ready to share the love.",
  },
  dishes: [
    { src: '/photos/dish-1.jpeg', caption: 'Caramelized pork belly and eggs' },
    { src: '/photos/dish-2.jpeg', caption: 'Warm home meal' },
    { src: '/photos/dish-3.jpeg', caption: 'Grilled pork vermicelli' },
    { src: '/photos/dish-4.jpeg', caption: 'Chocolate chip cookies' },
    { src: '/photos/dish-5.jpeg', caption: 'Tiramisu on Memorial Day, 2026' },
  ],
};

/* ---------- 05 · Say hi: counter and receipt ---------- */
export const SAYHI = {
  label: 'Say hi',
  title: ['Want to make', 'a memory together?'],
  body: "I'm looking for opportunities to learn, contribute, and build thoughtful products with good people. If that sounds like your team, I'd love to hear from you.",
  shop: "TAM'S SOUVENIR SHOP",
  shopSub: 'Tampa, FL · Open to work',
  picked: 'YOU PICKED UP',
  empty: 'Just window shopping so far.',
  items: 'ITEMS',
  total: 'TOTAL DUE',
  totalValue: '$0.00',
  totalNote: '(just say hi)',
  contact: 'KEEP IN TOUCH',
  thanks: 'Thank you for visiting. Come back soon!',
  take: 'Take receipt',
};
