/* Every word on the site lives here. Edit copy in this file only; layout files never need touching for copy changes.
   Numbers come from resume.pdf. Quiescent facts respect its "do not claim" list:
   co-led (not led) discovery, no launch or usage numbers, no live AI, no coding claims. */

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
    { title: 'PRODUCT & GROWTH', body: 'Roadmapping · PRDs · User Interviews · Competitive Analysis · Agile · Jira · Figma' },
    { title: 'LANGUAGES', body: 'SQL · Python (Pandas, NumPy, Polars) · R' },
    { title: 'AI, BI & ANALYTICS', body: 'Claude · Copilot Studio · Atlassian Rovo · Power BI · Tableau · DAX · dbt' },
    { title: 'DATA PLATFORMS', body: 'Databricks · Snowflake · Spark · AWS · Docker · GitHub · Confluence' },
  ],
};

/* ---------- 01 · Featured: the spotlight ---------- */
export const FEATURED = {
  label: 'Featured',
  title: 'The spotlight.',
  intro: 'Three stories I would tell you first, if we only had ten minutes.',
  showsLabel: 'What this shows',
  cta: 'Read the full story',
  rows: { role: 'Role', problem: 'Problem', result: 'Result' },
  stories: [
    {
      id: 'quiescent', name: 'Quiescent', status: 'Currently building', photo: '/photos/quiescent-1.jpeg',
      tagline: 'Turn world knowledge into your own.',
      role: 'Technical Product Manager · Team of 5',
      problem: 'People read a lot, but little of it sticks.',
      result: 'Interviews broke our streak idea, so I helped re-anchor the MVP and cut it from 18 features to 6.',
      skills: ['User interviews', 'PRDs', 'Figma', 'Competitive analysis', 'Scoping'],
      shows: 'Product',
      showsLine: 'I find the real problem before I build the answer.',
    },
    {
      id: 'gdg', name: 'GDG on Campus', photo: '/photos/devfest-photo-1.jpg',
      role: 'Community Chair · DevFest & HackUSF Director',
      problem: 'Big events, and a volunteer team that had to be ready on the day.',
      result: '350 hackers at HackUSF 2026, 50 volunteers trained, sponsor conversion up 8x.',
      skills: ['Team leadership', 'Volunteer training', 'Sponsor outreach', 'Event ops'],
      shows: 'Leadership',
      showsLine: 'I grow people, then trust them to run it.',
    },
    {
      id: 'micron', name: 'Micron', photo: '/photos/micron-1.jpeg',
      role: 'Technical Product Manager Intern',
      problem: 'Program managers spent about 1.5 hours drafting each set of meeting minutes.',
      result: 'Killed v1 mid-summer and rebuilt it: accuracy ~48% → ~85%, drafting down to ~30 min.',
      skills: ['AI agents', 'Copilot Studio', 'Atlassian Rovo', 'User interviews', 'Stakeholder management'],
      shows: 'Ownership under uncertainty',
      showsLine: 'When v1 is wrong, I own it and ship the better one.',
    },
  ],
};

/* ---------- Case study pages (#/story/<id>) ---------- */
export const STORIES = {
  quiescent: {
    label: 'Case study · Product', name: 'Quiescent', status: 'Currently building',
    tagline: 'Turn world knowledge into your own.',
    meta: 'Technical Product Manager · Team of 5 · September 2026 – Present',
    image: '/photos/quiescent-1.jpeg',
    embed: 'https://quiescenttest.netlify.app/signin',
    embedLabel: 'quiescenttest.netlify.app',
    role: 'My role: Technical Product Manager, across user research, product design, and adoption metrics.',
    sections: [
      { title: 'Summary', head: 'A reading app that helps you keep what you read.',
        body: 'Quiescent is a web reader and Chrome extension. You save articles and PDFs from anywhere, read them in one calm, focused space, and come back to them later, so reading turns into understanding you keep.' },
      { title: 'Problem', head: 'People read a lot, but little of it sticks.',
        body: 'Articles pile up in open tabs and read-later lists, PDFs sit in different folders, and notes end up scattered. When readers want to return to an idea, they can’t find it or don’t remember it.' },
      { title: 'Target user', head: 'Intentional readers.',
        body: 'People who read on purpose to learn something, not to pass time. I co-led discovery across 10 user interviews. We started with 3 competing personas and narrowed them down to this one segment.' },
      { title: 'Competitors', head: 'Each tool solves one piece.',
        chips: ['Readwise', 'Matter', 'NotebookLM', 'Duolingo', 'Goodreads'],
        body: 'They resurface highlights, save for later, summarize with AI, build streaks, or track finished books. We skipped what they already do well and focused on the gap: coming back to what you read.' },
      { title: 'Insight', hot: true, head: 'Streaks made reading feel like a chore.',
        body: 'The team first assumed daily streaks would keep people reading. In our first round of interviews, 3 of 6 readers said habit trackers already wore them out. So we dropped streaks and built around reflection and retention instead.' },
      { title: 'Solution', head: 'A calm reader built for coming back.',
        bullets: [
          'Save from anywhere with the Chrome extension, or upload a file',
          'Read in a Focused Reader with highlights, notes, and a side panel',
          'Ask AI to look up a term, never to summarize for you',
          'Scoped from 18 ideas down to 6 features, protecting a 4-week build for 3 engineers',
        ] },
      { title: 'What I made', head: 'One spec, three screens.',
        bullets: [
          'The MVP PRD: 6 features with prioritized user stories and edge cases',
          '3 core screens in Figma with reusable components',
        ] },
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/quiescent-app/quiescent' },
      { label: 'Live prototype', href: 'https://quiescenttest.netlify.app/signin' },
      { label: 'Sign-in flow prototype', href: 'https://claude.ai/artifact/HRonVqtQdXK6npNjyFdh4L' },
      { label: 'Design handoff', href: 'https://claude.ai/artifact/2y7j5FKa7k8EyKL1L5djg5' },
    ],
  },
  gdg: {
    label: 'Case study · Leadership', name: 'GDG on Campus',
    tagline: 'Two of the biggest student tech events at USF.',
    meta: 'Community Team Chair, DevFest & HackUSF Director · January 2025 – April 2026',
    role: 'My role: Community Team Chair, then director of DevFest 2025 and HackUSF 2026 for Google Developer Group on Campus at USF.',
    photos: [
      { src: '/photos/devfest-photo-1.jpg', caption: 'DevFest' },
      { src: '/photos/devfest-photo-2.jpg', caption: 'Good people' },
    ],
    sections: [
      { title: 'Summary', head: 'From one chair to two big events.',
        body: 'I started on the community team and ended up directing two events: DevFest 2025 and HackUSF 2026. My job was to turn plans into programs that real people showed up for.' },
      { title: 'DevFest 2025', head: '62% more people in the room.',
        body: '230 participants. I led a team of 8 across 4 cross-functional teams: Marketing, Finance, Professional Development, and Executive.' },
      { title: 'HackUSF 2026', head: '350 hackers, 50 trained volunteers.',
        body: 'A hackathon only runs as well as the people on the floor, so I trained 50 volunteers before the weekend and led sponsor outreach.' },
      { title: 'Result', hot: true, head: 'Sponsor conversion went up 8x.',
        body: 'From 0.75% to 6% year over year, securing $8,000+ in prizes for HackUSF 2026.' },
    ],
    links: [
      { label: 'HackUSF 2026', href: 'https://2026.hackusf.com/' },
      { label: 'DevFest Tampa Bay', href: 'https://devfesttampabay.com' },
    ],
  },
  micron: {
    label: 'Case study · Ownership', name: 'Micron',
    tagline: 'Two AI agents for a program office, built from 0 to 1.',
    meta: 'Technical Product Manager Intern · Boise, ID · May 2026 – August 2026',
    role: 'My role: Technical Product Manager Intern in the PMO, owning two AI products from scope to ship.',
    photos: [
      { src: '/photos/micron-1.jpeg', caption: 'Micron, Boise' },
      { src: '/photos/micron-2.jpeg', caption: 'Summer 2026' },
      { src: '/photos/micron-3.jpeg', caption: 'Good people' },
    ],
    sections: [
      { title: 'Problem', head: 'Minutes took about 1.5 hours to draft.',
        body: '18 program managers across 5 memory technologies wrote meeting minutes and updates by hand.' },
      { title: 'Scope', head: 'Ship small, on what people already use.',
        body: 'I scoped a meeting-minutes agent from a project charter and 10 user interviews, and cut the Confluence and Zoom-API integrations so the MVP could ship on Outlook and manual upload.' },
      { title: 'Killing v1', hot: true, head: 'The demo said no, so I started over.',
        body: 'v1 ran on M365 Copilot Lite RAG. The mid-point demo showed slow retrieval and acronyms it could not resolve. I killed it and rebuilt on Copilot Studio with 9 context files.' },
      { title: 'Second pivot', head: 'One brittle agent became four light ones.',
        body: 'A single Rovo agent with 4 sequential modes broke in testing. I rebuilt it as 4 lightweight agents and 2 automations to ship a monthly cross-PMO newsletter across 24 semiconductor programs, with PM and director review gates.' },
      { title: 'Results', head: 'What shipped.',
        bullets: [
          'Minutes accuracy ~48% → ~85%',
          'Drafting time ~1.5 hrs → ~30 min',
          'A monthly newsletter across 24 programs',
          'A controller macro with a dry-run report, saving 2 hrs/month',
          'Rated Exceeds Expectations',
        ] },
    ],
    quotes: [
      { quote: 'She did a great job of balancing the technical details while keeping the broader objectives and priorities in mind. Her resourcefulness, tenacity and dedication are commendable.', name: 'Jyotika Roychowdhury', role: 'Staff Program Manager, PMO' },
      { quote: 'Rather than simply executing assigned tasks, she demonstrated initiative by proposing new ideas that increased the value of the solution.', name: 'Brian', role: 'Staff Program Manager' },
      { quote: 'Precise, thoughtful questioning reflects someone who is actually digesting the information and thinking a step ahead.', name: 'Bruce', role: 'Solutions Architect' },
      { quote: 'She asks great and valuable questions, really wants to get to know a full process, and comes up with creative and valuable solutions.', name: 'AJ', role: 'Staff Program Manager' },
    ],
    links: [
      { label: 'Recommendation letter', href: '/micron-letter.pdf' },
    ],
  },
};

/* ---------- 02 · Experience: prints on a string, newest first ---------- */
export const EXPERIENCE = {
  label: 'Experience',
  title: 'Prints on a string.',
  hint: 'Newest first. Tap a print to turn it over.',
  labels: { resp: 'What I did', impact: 'Impact', lesson: 'Lesson learned', proof: 'Proof' },
  prints: [
    {
      id: 'micron', company: 'Micron Technology', role: 'Technical Product Manager Intern', dates: 'May – Aug 2026',
      photo: '/photos/micron-1.jpeg', outcome: 'Accuracy ~48% → ~85% after killing v1',
      resp: [
        'Scoped an AI meeting-minutes agent for 18 program managers from a charter and 10 user interviews',
        'Rebuilt a brittle Rovo agent as 4 light agents + 2 automations for a cross-PMO newsletter',
        'Shipped a controller macro with a dry-run coverage report for human audit',
      ],
      impact: ['Drafting time ~1.5 hrs → ~30 min', 'Newsletter across 24 programs', '2 hrs/month saved on scheduling', 'Rated Exceeds Expectations'],
      lesson: 'Killing v1 is part of shipping.',
      proof: [{ label: 'Letter from Micron', href: '/micron-letter.pdf' }, { label: 'Full story', href: '#/story/micron' }],
    },
    {
      id: 'vsp', company: 'VSP Vision', role: 'Business Intelligence Analyst Intern', dates: 'Jun – Aug 2025',
      photo: '/photos/vsp-1.jpeg', outcome: '9 dashboard tabs cut to 2 views',
      resp: [
        'Interviewed team leads on which KPIs each tier actually used, then rebuilt the forecasting dashboard',
        'Pulled 17K+ financial records from ServiceNow to flag budget-to-actual variances',
        'Automated expense reconciliation across 40 cost centers and 3 ERP systems with Power Query M and DAX',
      ],
      impact: ['Served 7 directors and 25 managers', '$2M in variances surfaced', '~20 hrs/month of manual work cut'],
      lesson: 'Dashboards are products: ask what people use before you build.',
      proof: [{ label: 'Letter from VSP', href: '/vsp-letter.pdf' }],
    },
    {
      id: 'honors', company: 'USF Judy Genshaft Honors College', role: 'Product Analyst', dates: 'Jun 2024 – Now',
      photo: '/photos/honors-1.jpeg', outcome: 'Weekly actives 1,200 → 5,300',
      resp: [
        'Own the roadmap for 12 self-serve dashboards across 3 portals',
        'Ran faculty discovery on Research Portal engagement',
        'Wrote SQL validation with CTEs and window functions before production',
      ],
      impact: ['~4x weekly actives and $10K in grant-funded expansion', 'Probation dashboard used by 9 advisors weekly', 'Advisor onboarding cut ~2 weeks'],
      lesson: 'Listen first, then build what people will open every week.',
      proof: [{ label: 'Advisor training deck', href: 'https://claude.ai/artifact/4FxTc5KgppJYwko8UEiZTa' }],
    },
    {
      id: 'elevance', company: 'Elevance Health', role: 'Business Information Analyst Intern', dates: 'Jun – Aug 2024',
      photo: '/photos/elevance-1.jpeg', outcome: 'Ticket resolution time cut 30%',
      resp: [
        'Resolved 10 reporting tickets across 1.8M claim records with SQL stored procedures',
        'Pushed for cross-functional syncs between ops and engineering',
        'Tuned DAX measures on a claims dashboard processing 100K+ daily records',
      ],
      impact: ['Data accuracy restored for 15 claims ops stakeholders', '30% faster ticket resolution'],
      lesson: 'One meeting can beat a week of emails.',
      proof: [],
    },
  ],
  proofLabel: 'The proof table',
  proofCols: ['Where', 'Number', 'Proof'],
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
  hint: 'Tap a magnet to flip it over.',
  tabs: [
    { id: 'product', label: 'Product' },
    { id: 'data', label: 'Data' },
  ],
  fields: { problem: 'Problem', contribution: 'What I did', tools: 'Tools', results: 'Results' },
  projects: [
    {
      id: 'quiescent', tab: 'product', name: 'Quiescent', poster: 'photo', image: '/photos/quiescent-1.jpeg',
      line: 'Cut the MVP from 18 features to 6.', dates: 'September 2026 – Present',
      problem: 'Readers save more than they can keep. Ideas get lost across tabs, PDFs, and notes.',
      contribution: ['Co-led discovery across 10 user interviews', 'Wrote the MVP PRD for 6 features', 'Designed 3 core screens in Figma'],
      tools: ['Figma', 'Claude', 'Figma MCP', 'Chrome extension'],
      results: ['Interviews invalidated the streak hypothesis (3 of 6 readers)', 'Scope cut from 18 features to 6 for a 4-week build'],
      links: [{ label: 'Case study', href: '#/story/quiescent', internal: true }, { label: 'Live prototype', href: 'https://quiescenttest.netlify.app/signin' }, { label: 'GitHub', href: 'https://github.com/quiescent-app/quiescent' }],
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
  hint: 'Give a charm a little push.',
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
  lab: { label: 'Visit the lab', line: 'The full bookshelf and kitchen live in the back room.' },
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
  panelHint: 'Tap a book for my thoughts.',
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
  takeNote: 'Downloads my resume',
  privacy: 'Your receipt is tracked in this browser only. Nothing leaves your device.',
};
