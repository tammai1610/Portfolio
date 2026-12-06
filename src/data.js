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

/* ---------- Hero: 'Mai' Memoirs shop window + the counter (note, member card, skill tags) ---------- */
export const SHOPFRONT = {
  // the shop's name is a pun: 'Mai' Memoirs = "My Memoirs" (Mai is Tam's last name). Keep the quotes.
  brand: { pun: 'My', mai: "'Mai'", rest: 'Memoirs', full: "'Mai' Memoirs" },
  tagline: 'a souvenir shop by Tam Mai',
  footer: "'Mai' Memoirs · a souvenir shop by Tam Mai",
  signTop: 'OPEN',
  signBottom: 'to work',
  doorSign: "COME IN, WE'RE OPEN",
  // **text** gets the amber marker
  headline: 'I help teams ship the **right product**, **on time**, backed by **data**.',
  scrollCue: 'Scroll to read my note',
  cta: 'Step inside',
  photo: '/photos/profile-photo.jpg',
  member: {
    school: 'University of South Florida',
    degree: 'B.S. in AI & Business Analytics',
    date: 'May 2027',
    gpa: '3.84 GPA',
  },
  skills: [
    { title: 'Product & Program', items: ['Stakeholder interviews', 'Competitive analysis', 'Jira', 'Confluence', 'Microsoft Project', 'ProChain Fusion'] },
    { title: 'Data & BI', items: ['SQL', 'Python', 'R', 'Excel', 'VBA', 'Tableau', 'Power BI', 'DAX', 'dbt'] },
    { title: 'Tools', items: ['Claude', 'Copilot Studio', 'Atlassian Rovo', 'Databricks', 'Snowflake', 'Spark', 'AWS', 'Docker', 'GitHub'] },
  ],
};

/* The keepsakes note under the hero. **word** = highlighter. */
export const KEEPSAKES = {
  label: 'A note from the owner',
  paragraphs: [
    "Hi, I'm Tam. Welcome to my keepsakes!",
    'My story started in **Vietnam** and carried me to **Florida**. Looking back, my years in the US have been a blast. They helped me **grow**, both as a person and as a professional.',
    "I love building **products**, and the **people** I build them with. I work across **program management**, which keeps the team moving, **product management**, which decides what's worth building, and **data**, which tells us if it worked.",
    'Take a look around, and come back to visit again.',
  ],
};

/* ---------- 01 · Featured: three posts, each one about something different ----------
   Body blocks: p (paragraph), h (heading), quote (pull quote), stats, photos, embed (live prototype). */
export const FEATURED = {
  label: 'Featured',
  title: 'The spotlight.',
  author: 'Tam Mai',
  avatar: '/photos/profile-photo.jpg',
  cta: 'Read the full story',
  readSuffix: 'min read',
  stories: [
    {
      id: 'quiescent', kicker: 'Product', cover: 'quiescent', status: 'Pre-launch · MVP Dec 6',
      title: 'Building a reading app from zero to one',
      dek: 'Three months as the Technical Product Manager on Quiescent, a pre-launch reading app built by a team of nine across design, product, engineering, and a sponsor.',
      period: 'Sep 2026 – Present',
      meta: 'Technical Product Manager · Quiescent · Team of 9',
      excerpt: 'I owned product research, scoping, specs, and engineering execution. We killed our favorite idea before a single screen was designed, cut the MVP from 18 features to 6, and rebuilt how the team ships.',
      skills: ['User research', 'MVP scoping', 'PRDs', 'LLM benchmarking', 'Engineering execution', 'Launch readiness'],
      body: [
        { t: 'h3', text: 'At a glance' },
        { t: 'list', items: [
          'Co-led 18 user interviews and a 5-product teardown that killed our streak idea before a single screen was designed',
          'Cut the MVP from 18 features to 6 with a scoring framework, then wrote PRDs for 19 user stories',
          'Priced the AI assistant before building it: 8 LLMs benchmarked, about $0.0005 per query',
          'Unblocked engineering delivery: mapped the PR workflow, gave each developer a domain, and made GitHub the single source of truth',
          'Leading the Chrome Web Store submission and a beta of 30 to 50 external testers',
        ] },
        { t: 'h', text: 'Where it started' },
        { t: 'p', text: 'Quiescent started with my own reading habit. I have always believed reading is one of the most effective ways to see the world through a wider lens, and to see myself through a smaller one. Yet the more I read, the less of it seemed to stay with me, because every new article pushed the earlier ones out. That gap became the starting point for a product, and before picking a solution, I went to talk to readers.' },
        { t: 'chips', title: 'The path the product took', steps: ['Listening', 'Vision', 'Scoping', 'Pricing AI', 'Specs', 'Unblocking delivery', 'Launch'], hi: 6 },
        { t: 'h', text: 'Listening and synthesizing' },
        { t: 'p', text: 'My first job was to find out whether the problem I felt was one other readers shared.' },
        { t: 'p', text: 'Before the interviews, I worked with my co-PM, who led go-to-market and product research, to define three personas worth testing. That raised our first real question: should we interview broadly and narrow down afterward, or narrow first and let the interviews test our choices? We chose to start with three focused personas, so every conversation had a clear purpose and the results were easy to compare.' },
        { t: 'p', text: 'I also came in with a confident hypothesis. Readers who want to retain what they read need to return to it regularly, so daily streaks seemed like the natural way to drive engagement, just as they do for language apps. To test it, I co-led 18 user interviews and ran a competitive teardown of five products: Readwise, Matter, NotebookLM, Duolingo, and Goodreads.' },
        { t: 'p', text: 'The pain point was consistent. Articles pile up in open tabs, PDFs scatter across folders, and the insights worth keeping are never revisited. Just as clear: readers were tired of habit trackers, and reading was the one activity they did not want gamified.' },
        { t: 'p', text: 'The interviews also consolidated three competing personas into one ideal customer profile, intentional readers: people who read deliberately to learn. Every competitor owned one slice of the reading journey, but none helped readers retain what they read.' },
        { t: 'quote', text: 'The hypothesis I am most attached to deserves the hardest test.' },
        { t: 'p', text: 'Killing the streak before a single screen was designed saved the team weeks of work, and it pointed us to our real white space: retention.' },
        { t: 'h', text: 'Defining the vision: quiet, with a good scent' },
        { t: 'p', text: 'With the user and the pain point validated, I could define what the product should feel like.' },
        { t: 'p', text: 'Quiescent means quiet, at rest. I read it a second way: quiet, with a good scent, like a study room you want to stay in. That became the vision, and it maps directly to our job to be done: save content from anywhere, read it in one focused space, and come back to it later.' },
        { t: 'p', text: 'The vision also became our filter for decisions. When a feature idea came up, the question was whether it kept the experience quiet and focused. It guided design too: a reading view with text only, no ads or clutter, and highlights and notes kept close to the content, so the product looks and feels like that study room.' },
        { t: 'h', text: 'Scoping the MVP' },
        { t: 'p', text: 'With a clear job to be done, the hardest decisions were about what not to build.' },
        { t: 'p', text: 'The initial backlog held 18 features. I built a scoring framework that rated each one against our core loop: save, read, return. Features that did not strengthen the loop were deprioritized, bringing the MVP down to six. I then wrote PRDs for 19 user stories with acceptance criteria, and set a 95% save success rate as the main quality metric, since every downstream experience depends on that one action.' },
        { t: 'chips', title: 'The core loop every feature was scored against', steps: ['Save', 'Read', 'Return'], loop: 'Repeat' },
        { t: 'stats', items: [{ n: '18 → 6', l: 'features in the MVP' }, { n: '19', l: 'user stories in the PRDs' }, { n: '95%', l: 'save success target' }] },
        { t: 'p', text: 'Debates that once came down to opinion became shared decisions backed by a score, and the team ended up with an MVP it could actually ship.' },
        { t: 'h', text: 'Pricing AI before building it' },
        { t: 'p', text: 'We wanted an AI assistant, but I wanted the team to commit with clear unit economics.' },
        { t: 'p', text: 'I benchmarked eight LLMs on cost, latency, and risk, then walked the team through the trade-offs. The projected cost came to roughly $0.0005 per query, under $5 per month at 100 users.' },
        { t: 'p', text: 'With those numbers on the table, the team greenlit the feature with a daily usage cap and API key security guardrails, and I learned to treat every AI feature as a cost decision as much as a product one. So the team knew exactly what we were committing to, I also laid out an integration plan for testing the AI safely and at low cost before any real rollout.' },
        { t: 'h', text: 'Turning business needs into buildable specs' },
        { t: 'p', text: 'This is where my core job started in earnest: translating what the business needs into specs engineers can build, estimate, and test.' },
        { t: 'p', text: 'My spec went to v2 after engineering surfaced feasibility constraints on the extension, and the trade-off conversation made it stronger. Writing the manual upload PRD and the extension accounts spec forced me to define edge cases up front: failed saves, signed-out sessions, and data the extension should never access. I treated Manifest V3 and permission scopes as design inputs from the first draft.' },
        { t: 'p', text: 'Keeping PRDs current was its own lesson. My co-PM and I updated the PRDs after every meeting decision in Google Docs, which made it hard to see what changed and why. I proposed moving them to a GitHub wiki so every change is versioned and each person can edit their own section. Since then I treat a PRD as a record of decisions that needs version control, just like code.' },
        { t: 'h', text: 'Unblocking engineering delivery' },
        { t: 'p', text: 'As the MVP approached, the bottleneck shifted from scope to execution. One pull request had been open for three weeks, a foundational ticket was blocking most downstream work, and status lived in Slack instead of on the board. I tackled it on four fronts.' },
        { t: 'h3', text: 'Mapping the workflow' },
        { t: 'p', text: 'I partnered with our tech lead to map the full pull request lifecycle: pick up, plan with AI, draft PR, self QA, ready for review, feedback loop, merge. Each stage got one clear rule, such as keeping PRs to 300 to 400 lines and re-pinging the reviewer after every fix.' },
        { t: 'chips', title: 'Pull request lifecycle', steps: ['Pick up', 'Plan with AI', 'Draft PR', 'Self QA', 'Ready for review', 'Feedback loop', 'Merge'], hi: 6, caption: 'One rule per stage, like keeping PRs to 300 to 400 lines.' },
        { t: 'h3', text: 'Listening to each developer' },
        { t: 'p', text: 'I facilitated a tech sync, then ran one-on-ones with each developer to understand their blockers and what they wanted to learn, so task assignments after MVP could support their growth.' },
        { t: 'p', text: 'I also reshaped our weekly team meeting around blockers. Instead of the tech lead reporting on everyone’s behalf, each engineer now shares their own progress, which gives them a real voice in the room and makes the meeting a safe place to raise whatever is slowing them down.' },
        { t: 'h3', text: 'Giving clear ownership' },
        { t: 'p', text: 'My tech lead and I made each developer the DRI for one domain through MVP (CI/CD, the reading experience, and consent and privacy), which cut down on context switching.' },
        { t: 'p', text: 'We also made ownership explicit at the pull request level. Every developer owns the PRs they open, which means pinging the reviewer and pushing the work to done on time, rather than waiting for someone else to notice.' },
        { t: 'h3', text: 'Making progress visible' },
        { t: 'p', text: 'During the tech sync, I made GitHub the team’s single place to track work. Decisions and progress now go as comments on each issue, task dependencies are marked as sub-issues or blocked, and anything settled in Slack is written back to the issue. Slack automations keep the board current without anyone chasing updates by hand.' },
        { t: 'p', text: 'Within two weeks, pull requests were moving through review as expected, and developers had started pinging reviewers on their own. Along the way I realized a team’s workflow is a product too, with its own users, friction points, and definition of done.' },
        { t: 'h', text: 'Launch readiness' },
        { t: 'p', text: 'The final stretch is about getting Quiescent into readers’ hands safely.' },
        { t: 'p', text: 'I am leading the Chrome Web Store submission, covering Manifest V3 compliance, least-privilege permissions, a privacy policy, and a consent flow. The invite for a beta cohort of 30 to 50 external testers is ready for our December 6 MVP. PDF upload is slotted for the post-launch roadmap.' },
        { t: 'p', text: 'Our North Star is retention: whether readers come back to what they saved.' },
        { t: 'embed', src: 'https://quiescenttest.netlify.app/signin', label: 'quiescenttest.netlify.app' },
        { t: 'h', text: 'What I learned' },
        { t: 'p', text: 'Three months ago, TPM was a title I was still growing into. Now I know what sits under it: building the roadmap one step at a time, making decisions with data, working across functions to hit the deadlines we agreed on, spotting blockers early and resolving them quickly, and staying close to what customers need most.' },
        { t: 'p', text: 'None of it was easy. The skill I value most is adapting when things change: I killed the streak, took the spec to v2, and rebuilt how the team ships.' },
        { t: 'p', text: 'If your team is building something people should come back to, I’d love to talk: tammaingocphuong@gmail.com.' },
      ],
      links: [
        { label: 'GitHub', href: 'https://github.com/quiescent-app/quiescent' },
        { label: 'Clickable prototype', href: 'https://quiescenttest.netlify.app/signin' },
        { label: 'Sign-in flow prototype', href: 'https://claude.ai/artifact/HRonVqtQdXK6npNjyFdh4L' },
        { label: 'Design handoff', href: 'https://claude.ai/artifact/2y7j5FKa7k8EyKL1L5djg5' },
      ],
    },
    {
      id: 'gdg', kicker: 'Leadership', cover: '/photos/darkroom/hackusf-stage.jpg', coverPos: '80% 40%', // crop toward Tam on the mic
      title: '350 people, 50 volunteers, one weekend',
      dek: 'How I led HackUSF 2026 for Google Developer Group on Campus at USF.',
      period: 'Jan 2025 – Apr 2026',
      meta: 'Community Team Chair, HackUSF Co-Director & DevFest Director · GDG on Campus at USF',
      excerpt: 'I co-directed HackUSF 2026, which grew to 290 hackers and became USF’s largest hackathon in just its second year. Most of that growth came from work done months earlier.',
      skills: ['Program management', 'Team leadership', 'Stakeholder management', 'Sponsor outreach'],
      body: [
        { t: 'p', text: 'I co-directed HackUSF 2026, which grew to 290 hackers and became USF’s largest hackathon in just its second year. Most of that growth came from work done months earlier: training the team, building processes and practicing before the big day.' },
        { t: 'flow', title: 'The road to HackUSF 2026', steps: [
          { title: 'Train the team', when: 'Summer', note: '6 to 8 weekly trainings on presenting and outreach, with a written guide after each one.' },
          { title: 'Dress rehearsal at DevFest', when: 'Fall 2025', note: 'Pairs owned volunteers, marketing, finance and speakers. 230 participants, up 62%.' },
          { title: 'Find sponsors', when: 'Months out', note: 'One workflow for every company. Conversion went from 0.75% to 6%.' },
          { title: 'Rehearse the weekend', when: 'Weeks out', note: 'Two full run-throughs, a catch-up session and a cheat sheet for every role.' },
          { title: 'HackUSF 2026', when: 'Event weekend', note: '350 people, 290 hackers and 50 trained volunteers.' },
        ] },
        { t: 'h', text: 'Where it started' },
        { t: 'p', text: 'HackUSF 2025 was the first hackathon our club ever hosted. 223 hackers came, but the planning behind it wasn’t organized. Most of the work landed on 4 or 5 people on the executive board. I was a lead on the community team, and tasks were assigned but never done. On event day, we planned the judging system 3 hours before judging started, and our volunteers had never had a run-through.' },
        { t: 'p', text: 'I wanted HackUSF 2026 to be a win from the inside out. That meant bigger numbers, and also a good experience for the people who organized it.' },
        { t: 'h', text: 'Getting the team ready' },
        { t: 'p', text: 'I became Community Team Chair alongside a co-chair, and we led a team of 8. I didn’t expect anyone to already have the skills, so we taught them. Over the summer we ran 6 to 8 weekly trainings on things like presenting in meetings and doing outreach, and we sent a written guide after each one.' },
        { t: 'teams', title: 'How the teams worked together', top: { title: 'Executive board' },
          peers: [{ title: 'Community', hi: true }, { title: 'Marketing' }, { title: 'Finance' }, { title: 'Tech' }, { title: 'Professional Development' }],
          collab: { title: 'For big events, the Community Team coordinates and hands out tasks', items: [
            { team: 'Marketing', note: 'Promotion on social media, in classrooms, on campus screens and posters, and through professors’ Canvas emails. We get them judge and sponsor details early so every post is planned on time.' },
            { team: 'Finance', note: 'Sponsor payments and contracts' },
            { team: 'Tech', note: 'Building the HackUSF website together' },
            { team: 'Professional Development', note: 'Support with sponsor outreach' },
          ] },
          band: 'On event weekend, every team volunteers',
          caption: 'All five teams sit at the same level. Each one keeps its own work running through the event.' },
        { t: 'p', text: 'Then I stepped back. Everyone owned their own tasks. I gave feedback and jumped in when they got stuck, and I accepted that there would be mistakes.' },
        { t: 'quote', text: 'This is a safe place to make mistakes, because we joined the club to learn.', by: 'What I told the team' },
        { t: 'photos', items: [{ src: '/photos/darkroom/gdg-meeting.jpg', w: 1600, h: 950, caption: 'The team' }] },
        { t: 'h', text: 'DevFest as a dress rehearsal' },
        { t: 'p', text: 'I framed DevFest 2025 as practice for HackUSF. Members paired up into small teams, and each pair owned one area: volunteer shifts, marketing, finance or speakers. Finding speakers was practice for finding judges later. Two months out, another club booked the same weekend, so we moved the date and kept 6 of 7 speakers. DevFest drew 230 participants, 62% more than the year before. Those numbers went straight into our HackUSF sponsor pitch.' },
        { t: 'photos', items: [{ src: '/photos/darkroom/devfest-team.jpg', w: 1600, h: 1067, caption: 'DevFest 2025' }, { src: '/photos/darkroom/devfest-duo.jpg', w: 1600, h: 1066, caption: 'Peace signs' }, { src: '/photos/darkroom/devfest-laptop.jpg', w: 1200, h: 1600, caption: 'Running the day' }, { src: '/photos/darkroom/devfest-crew.jpg', w: 1600, h: 900, caption: 'The crew' }] },
        { t: 'h', text: 'Finding sponsors' },
        { t: 'p', text: 'For the first 1 to 2 months, we emailed a long list of companies across the US. Fewer than 1 in 100 said yes, so we kept changing the plan. We met people at local tech events, focused on Tampa companies and past hackathon sponsors, and rewrote our emails with tailored subject lines and fewer links so they would get past spam filters.' },
        { t: 'p', text: 'Every company went through the same workflow: outreach, meeting prep, the meeting, follow-up and payment. Team members wrote a research doc for each company they met, more than a dozen in total, including Dell, Jabil and Southwest Airlines. 7 of our 8 team members had at least one meeting with a real sponsor. Not every meeting became a partnership, but each one taught them how to pitch.' },
        { t: 'flow', title: 'Our sponsor workflow', caption: 'Each team member owned their companies from the first email to payment.', steps: [
          { title: 'Outreach', note: 'Three channels at once:', items: [
            { title: 'Mass outreach', note: 'emails to companies across the US' },
            { title: 'Tailored outreach', note: 'local companies, personal connections, and stakeholders from HackUSF 2025' },
            { title: 'In person', note: 'off-campus tech events' },
          ] },
          { title: 'Meeting prep', note: 'A research doc for every company, plus mock meetings.' },
          { title: 'The meeting', note: 'Led by the team member who owns the company.' },
          { title: 'Follow-up', note: 'Keep the conversation going until it becomes a yes or a no.' },
          { title: 'Payment', note: 'Every step now documented, with a contract template for next year.' },
        ] },
        { t: 'p', text: 'Oracle is the moment I’m proudest of. One team member owned Oracle from the first email. After a lot of mocks, they led the meeting with Oracle’s stakeholders themselves, and they presented with confidence. I was there to support, but they ran it.' },
        { t: 'p', text: 'Payment was harder than we expected. There was no written finance process from last year, and the person who knew it had left. Once our first payment finally went through, we documented every step and created a contract template, so the next team won’t start from zero.' },
        { t: 'stats', items: [{ n: '0.75% → 6%', l: 'sponsor conversion, 8x' }, { n: '$8,000+', l: 'in prizes secured' }, { n: '7 of 8', l: 'team members met a sponsor' }] },
        { t: 'p', text: 'Sponsor conversion went from 0.75% to 6%, 8x the year before. We secured more than $8,000 in prizes, with partners including NextEra, AWS, Google and Oracle.' },
        { t: 'h', text: 'The weekend' },
        { t: 'p', text: 'Volunteers were what I most wanted to get right. We held two in-person run-throughs of the whole event, Saturday to Sunday, plus a separate session for anyone who missed them. Every role had a cheat sheet, badges were color-coded by role, and each session had a community team member leading the volunteers.' },
        { t: 'p', text: 'We trained 50 volunteers for 350 people, including 290 hackers. Year over year, hackers grew from 223 to 290, registrations from 446 to 586 and project submissions from 50 to 85. In its second year, HackUSF became USF’s largest hackathon.' },
        { t: 'stats', items: [{ n: '223 → 290', l: 'hackers' }, { n: '446 → 586', l: 'registrations' }, { n: '50 → 85', l: 'project submissions' }] },
        { t: 'photos', items: [{ src: '/photos/darkroom/hackusf-opening.jpg', w: 1600, h: 1066, caption: 'Opening ceremony' }, { src: '/photos/darkroom/hackusf-stage.jpg', w: 1600, h: 1066, caption: 'On the mic' }, { src: '/photos/darkroom/hackusf-backdrop.jpg', w: 1600, h: 1200, caption: 'Organizers' }] },
        { t: 'p', text: 'My favorite part was the people. At the closing ceremony, we put up a slide thanking everyone who worked on HackUSF, and the whole room applauded. I was on stage when that slide came up, and I got emotional. I also remember the small things, like the cookies and treats we bought for our members.' },
        { t: 'photos', items: [{ src: '/photos/darkroom/hackusf-thanks.jpg', w: 1200, h: 1600, caption: 'Closing ceremony' }, { src: '/photos/darkroom/hackusf-prizes.jpg', w: 1600, h: 1066, caption: 'HackUSF 2026' }] },
        { t: 'h', text: 'What I learned' },
        { t: 'p', text: 'Giving people ownership means accepting some mistakes. I would make that trade again. As a leader, I trust my teammates and let them own their work, and when they succeed, the org succeeds too.' },
      ],
      links: [
        { label: 'HackUSF 2026', href: 'https://2026.hackusf.com/' },
        { label: 'DevFest Tampa Bay', href: 'https://devfesttampabay.com' },
      ],
    },
    {
      id: 'micron', kicker: 'Uncertainty', cover: '/photos/micron-1.jpeg', coverPos: '50% 36%', // keep the Micron logo in frame
      title: 'Learning a new field before teaching it to an AI',
      dek: 'My summer at Micron: a new industry, a problem nobody had solved yet, and AI tools that didn’t work the first time.',
      period: 'May – Aug 2026',
      meta: 'Technical Program Manager Intern · Micron Technology · Boise, ID',
      excerpt: 'I joined a semiconductor PMO where the same acronym can mean two things. Before I could build an AI agent for 18 program managers, I had to learn how they work. Accuracy went from about 48% to about 85%.',
      skills: ['AI product judgment', 'User research', 'Copilot Studio', 'Atlassian Rovo', 'ProChain Fusion API', 'Stakeholder management'],
      body: [
        { t: 'p', text: 'In summer 2026 I was a Technical Program Manager Intern in the PMO at Micron in Boise. Almost everything was new to me: the industry, the problem and the AI tools. This is how I worked through it.' },
        { t: 'flow', title: 'My summer at Micron', steps: [
          { title: 'Learn the field', when: 'First weeks', note: 'PDT meetings, coffee chats and 10 interviews with program managers.' },
          { title: 'Ship v1', when: 'Midpoint', note: 'It worked, but accuracy was about 48%.' },
          { title: 'Teach it the domain', when: 'Second half', note: '9 context files. Accuracy rose to about 85%.' },
          { title: 'Rethink the newsletter', when: 'Summer', note: 'One brittle agent became 4 small agents and 2 automations.' },
          { title: 'Skip the agent', when: 'Final project', note: 'A macro with a dry run. About 2 hours saved a month.' },
        ] },
        { t: 'h', text: 'Day one: a new language' },
        { t: 'p', text: 'The PMO runs programs across 5 memory technologies: Graphics, Compute, HBM, Modules and NAND. Each program has a weekly product development team (PDT) meeting. It is one dense hour. Engineering, product, supply chain, forecasting and test all give updates, and every technology has its own acronyms. The same letters can mean two different things. The program manager hosts, takes notes live, then spends about 1.5 hours writing the minutes.' },
        { t: 'p', text: 'I didn’t know any of this on day one. So I sat in on PDT meetings to see how they ran, met weekly with my manager and my intern buddy, and set up coffee chats across the team to learn what each PMO expected.' },
        { t: 'h', text: 'Learning before building' },
        { t: 'p', text: 'I wrote a project charter with 3 success metrics: accuracy, time saved and flexibility for each PM. Then I ran two rounds of interviews. First, the technical team that had already built a similar agent nobody adopted, so I wouldn’t repeat their mistakes. Then 10 one-on-ones with program managers across all 5 technologies.' },
        { t: 'p', text: 'What I heard: they didn’t trust AI after bad first tries. Existing tools used the wrong template, misread acronyms, repeated content and missed risks unless someone literally said “risk.” Some said the shared process took longer than writing minutes by hand.' },
        { t: 'p', text: 'I scoped the MVP around that, and cut two things I wanted: pulling Zoom transcripts automatically (no approval yet) and Confluence retrieval (too inconsistent).' },
        { t: 'h', text: 'The agent that misread the field' },
        { t: 'p', text: 'v1 ran on M365 Copilot and followed each PM’s template. At the midpoint demo, the limits showed. Retrieval pulled only a few words from last week’s page, acronyms with two meanings came out wrong, and each response took about 10 minutes. Measured against the finalized minutes, it captured about 48% of the real discussion points.' },
        { t: 'p', text: 'A minutes agent that gets program names wrong is worse than no agent at all. v1 technically worked, but by my own metrics it wouldn’t last.' },
        { t: 'p', text: 'My manager felt M365 was enough. I brought the demo results instead of an opinion: one dense hour, acronyms that change by technology, and every program at a different stage gate. A generic tool can’t carry that context. I proposed rebuilding on Copilot Studio and stretching the project from 6 weeks to 12, with a plan for my other work. My manager agreed.' },
        { t: 'h', text: 'Teaching it the domain' },
        { t: 'p', text: 'I split the logic into 9 context files: behavior rules plus the knowledge a PM carries in their head. What a PDT is, what matters at each stage gate, how to resolve an acronym by context, how to track decisions week over week and what counts as a risk. Retrieval moved to RAG chunking, so the agent could read last week’s full page even 7 to 8 levels deep. I also set a source-of-truth order: the transcript first, then the current draft, then last week’s minutes.' },
        { t: 'chips', title: 'Source of truth, in order', steps: ['This week’s transcript', 'The current draft', 'Last week’s minutes'], hi: 0 },
        { t: 'p', text: 'To measure it, I scored each draft against the finalized human-written minutes. I tracked unresolved acronyms separately, because they were the top failure.' },
        { t: 'bars', title: 'The minutes agent, v1 to v2', charts: [
          { label: 'Minutes accuracy', hint: 'higher is better', max: 100, rows: [{ l: 'v1 · M365 Copilot', v: 48, txt: '~48%' }, { l: 'v2 · Copilot Studio', v: 85, txt: '~85%', hi: true }] },
          { label: 'Unresolved acronyms per meeting', hint: 'lower is better', max: 40, rows: [{ l: 'v1', v: 40, txt: '~40' }, { l: 'v2', v: 15, txt: '~15', hi: true }] },
          { label: 'Time to draft minutes', hint: 'lower is better', max: 90, rows: [{ l: 'By hand', v: 90, txt: '~90 min' }, { l: 'With the agent', v: 30, txt: '~30 min', hi: true }] },
        ] },
        { t: 'p', text: 'Two PMs pushed back, for different reasons. The first didn’t want the agent at all. Instead of selling harder, I ran a working session and asked what AI should do for him. His answer: support his workflow, not control it. I agreed. So the agent flags anything it isn’t sure of for the PM to confirm, instead of guessing.' },
        { t: 'p', text: 'The second was already strong with AI and didn’t want the agent asking clarifying questions. But each PM wanted a different template and different sections, and my goal was one agent for everyone that each PM could still customize. So I kept the questions, but cut them to one prompt with saved defaults.' },
        { t: 'quote', text: 'The PM stays the manager of the AI.', by: 'The rule I designed around' },
        { t: 'p', text: 'I rolled it out to 18 program managers across 5 technologies. About 8 were using it every week when my internship ended.' },
        { t: 'h', text: 'Picking the right tool' },
        { t: 'p', text: 'My second project started as one report on what was happening across programs. I turned it into a monthly pipeline instead. Copilot Studio couldn’t fetch enough notes at that scale, so I moved to Atlassian Rovo. My first version was one agent with 4 steps in a row: summarize, synthesize, check and publish. It was brittle in testing, and my mistake was adding features instead of fixing the design. I scrapped it and rebuilt it as 4 small agents and 2 automations, with a PM review and a director approval before anything ships.' },
        { t: 'pipeline', title: 'The monthly pipeline, rebuilt',
          before: { label: 'v1, scrapped', steps: ['Summarize', 'Synthesize', 'Check', 'Publish'], note: 'one agent, brittle in testing' },
          stages: [
            { label: 'Automation 1', name: 'Monthly program summaries', when: 'First Monday', agents: [
              { label: 'Agent 1', name: 'Find active programs', note: 'Searches Confluence for programs with PDT minutes that month.' },
              { label: 'Agent 2', name: 'Write program summaries', note: 'One Draft page per program: goals, 60-day milestones, lessons learned, risks and opportunities.' },
            ] },
            { name: 'PM review', note: 'Teams notification. Each PM edits their page and moves it from Draft to Approved.' },
            { label: 'Automation 2', name: 'Cross-program newsletter', via: 'Approved pages start it', agents: [
              { label: 'Agent 3', name: 'Collect summaries', note: 'Finds every approved page and gathers the links.' },
              { label: 'Agent 4', name: 'Cross-program analysis', note: 'Writes the newsletter: executive summary, wins, lessons, recurring risks, opportunities and upcoming milestones.' },
            ] },
            { name: 'Director approves and publishes', note: 'For example by Outlook.' },
          ],
          caption: 'Atlassian Rovo agents and Confluence automations. First run in June 2026, across 24 programs.' },
        { t: 'p', text: 'It ran for the first time in June 2026 across 24 programs. Now “one program failed a test” can become “five programs failed the same test,” so leadership can raise it once instead of 5 PMs fighting it alone.' },
        { t: 'p', text: 'My last project didn’t need AI at all. Every month, the module PMO re-ranked priorities across 4 pipelines, 30 to 100 modules each, by dragging them one at a time in ProChain Fusion. A teammate was building a macro, but it couldn’t connect to the tool. I suggested the tool might have its own API documentation, and we found it. I had 2 to 3 days to pitch the switch to the senior director, so I came with a shortest and latest timeline and named the risks.' },
        { t: 'p', text: 'The macro updates each module with one API call. A dry run shows every match before anything changes, and if it can’t match a module, it flags it instead of guessing. It saves about 2 hours a month, and other product teams can use the same route.' },
        { t: 'tools', title: 'The smallest tool that does the job', items: [
          { job: 'Meeting minutes', tool: 'Copilot Studio agent', why: 'Has to read a dense hour of acronyms, so it got 9 context files.' },
          { job: 'Monthly pipeline', tool: 'Rovo: 4 agents + 2 automations', why: 'Notes from 24 programs, so each step became its own small piece.' },
          { job: 'Module priorities', tool: 'Macro + API', why: 'Same task every month. One API call per module, with a dry run first.' },
        ] },
        { t: 'stats', items: [{ n: '18', l: 'program managers on the agent' }, { n: '24', l: 'programs in the monthly pipeline' }, { n: '~2 hrs', l: 'saved a month on scheduling' }] },
        { t: 'photos', items: [{ src: '/photos/micron-1.jpeg', w: 1536, h: 2048, caption: 'Micron, Boise' }, { src: '/photos/micron-2.jpeg', w: 2048, h: 1536, caption: 'Summer 2026' }, { src: '/photos/micron-3.jpeg', w: 2048, h: 1536, caption: 'Good people' }, { src: '/photos/darkroom/micron-hike.jpg', w: 1600, h: 1201, caption: 'Weekend hike' }] },
        { t: 'h', text: 'What changed in me' },
        { t: 'p', text: 'AI changes fast. New tools came out almost every week, so what I built in June might not be the best answer for the team by September. That doesn’t make it useless. Each project was an experiment, so I gave it my best and wrote down what worked and what didn’t with each tool: Copilot, Copilot Studio and Rovo. The next person can start from those notes instead of from zero.' },
        { t: 'p', text: 'The summer also pulled me toward product. In one coffee chat, a product manager told me the part he likes best is the “why” behind building a product. In PDT meetings, I watched program managers share weekly customer updates and make decisions with clear trade-offs and a backup plan. And in my own work, what I cared about most was sitting with 10 program managers, deciding what to build and what to cut.' },
        { t: 'p', text: 'Three months went fast. I didn’t make the uncertainty go away, but I learned to work through it with AI: learn the users first, measure against something real, pick the smallest tool that does the job and leave good notes behind.' },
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
      id: 'quiescent', company: 'Quiescent', role: 'Technical Product Manager', dates: 'Sep 2026 – Now',
      photo: 'quiescent',
      resp: [
        'Co-led discovery across 18 user interviews and a 5-tool competitive analysis, narrowing 3 personas into one segment: intentional readers',
        'Cut MVP scope from 18 features to 6 and wrote PRDs for 19 user stories',
        'Benchmarked 8 LLMs on cost, latency and risk for a planned AI assistant, with a daily usage cap and API key security rules',
        'Leading the Chrome Web Store submission (Manifest V3, least-privilege permissions, privacy policy, consent flow) and a beta of 30 to 50 testers',
      ],
      impact: ['Streak concept killed before any screen was built', '95% save success target', '~$0.0005 per query, under $5/month at 100 users', 'Team of 9, MVP on December 6'],
      links: [{ label: 'Full story', href: '#/story/quiescent' }, { label: 'Clickable prototype', href: 'https://quiescenttest.netlify.app/signin' }],
    },
    {
      id: 'micron', company: 'Micron Technology', role: 'Technical Program Manager Intern', dates: 'May – Aug 2026',
      photo: '/photos/micron-1.jpeg',
      photos: [{ src: '/photos/micron-2.jpeg', caption: 'Summer 2026' }, { src: '/photos/micron-3.jpeg', caption: 'Good people' }, { src: '/photos/darkroom/micron-hike.jpg', caption: 'Weekend hike' }],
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
      id: 'honors', company: 'USF Judy Genshaft Honors College', role: 'Product Analyst', dates: 'Jun 2024 – Now',
      photo: '/photos/honors-1.jpeg',
      photos: [{ src: '/photos/darkroom/honors-horns-up.jpg', caption: 'Horns up' }],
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
      photos: [{ src: '/photos/elevance-welcome.jpg', caption: 'Day one welcome card' }],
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
  fields: { problem: 'Problem', contribution: 'What I did', artifacts: 'What I made', tools: 'Tools', results: 'Results' },
  projects: [
    {
      id: 'quiescent', tab: 'product', name: 'Quiescent', poster: 'quiescent',
      line: 'A Chrome extension that helps readers save, revisit, and remember what they read.', dates: 'September 2026 – Present',
      problem: 'Readers save far more than they ever reopen. Highlights and links scatter across tabs, PDFs, and note apps. The job to be done: help me remember what mattered.',
      contribution: [
        'Co-led discovery: 18 user interviews and a 5-tool competitive teardown, synthesized into the core user problem',
        'Wrote PRDs for 19 user stories, then prioritized the backlog down to a 6-feature MVP',
        'Ran a build vs. buy evaluation of 8 LLMs on cost, latency, and risk for the AI recall assistant',
        'Owning go-to-market: Chrome Web Store submission and a closed beta of 30 to 50 testers',
      ],
      artifacts: ['Clickable prototype of the sign-in and save flow', 'PRDs and the MVP backlog', 'Interview synthesis', 'LLM evaluation matrix'],
      tools: ['Chrome Extensions (Manifest V3)', 'React + Vite', 'Neon Postgres', 'Netlify', 'Claude', 'User interviews', 'Competitive analysis'],
      results: ['Killed the streak concept in discovery, before any build', 'Scope cut from 18 features to 6', 'AI cost projected under $5/month at 100 users', 'Staging and production environments set up for beta'],
      links: [{ label: 'Full story', href: '#/story/quiescent', internal: true }, { label: 'Clickable prototype', href: 'https://quiescenttest.netlify.app/signin' }, { label: 'GitHub', href: 'https://github.com/quiescent-app/quiescent' }],
    },
    {
      id: 'shop', tab: 'product', name: "'Mai' Memoirs", poster: 'shop',
      line: 'My portfolio, designed as a little shop you can walk through.', dates: 'October 2026 – Present',
      problem: 'Recruiters skim a resume in seconds and forget most of it. I wanted a portfolio that is fast to scan and still memorable enough to keep.',
      contribution: [
        'Defined the concept and information architecture: five rooms, each mapped to a question a recruiter asks',
        'Prototyped three About directions on hidden routes, compared them, and shipped the winner',
        'Wrote and edited all the copy for clarity and voice',
        'Shipped in small releases, with phone and desktop QA before each one',
      ],
      artifacts: ['3 About prototypes', 'Darkroom photo gallery', 'Bookshelf with my notes', 'Receipt of what you viewed'],
      tools: ['React', 'Vite', 'Vercel', 'GitHub', 'Playwright', 'Claude'],
      results: ['20+ releases merged and deployed', 'About section cut to half its scroll length, with no content lost', 'The receipt tracks views in your browser only, no analytics'],
      links: [{ label: 'GitHub', href: 'https://github.com/tammai1610/Portfolio' }],
    },
    {
      id: 'observatory', tab: 'data', name: 'AI Displacement Observatory', poster: 'observatory',
      line: 'An ELT pipeline that joins public labor data to show which jobs are most exposed to AI, and whether they are already shrinking.', dates: 'August 2026 – Present',
      problem: 'For the occupations most exposed to AI, is employment already contracting, who is affected, and where? The answer is split across three federal sources with different grains and occupation codes.',
      contribution: [
        'Owned extract and load: an async O*NET API v2 client, the IPUMS CPS extract job queue, and BLS OEWS flat files',
        'Landed 1.69M CPS person records (10 years) and about 6M OEWS observations as Parquet',
        'Registered 9 raw views in DuckDB with zero-copy read_parquet, so dbt reads the lake directly',
        'Wrote the README and architecture docs',
      ],
      tools: ['Python 3.12', 'httpx (async)', 'pandas', 'Parquet', 'DuckDB', 'dbt Core', 'uv'],
      results: ['Extract runtime cut 6x with async I/O', 'Star schema with fct_displacement_risk at occupation × area × year grain (about 7.2M rows)', 'AI score coverage raised from 0% to 80% after a SOC join fix', '26 dbt tests passing'],
      links: [{ label: 'GitHub', href: 'https://github.com/tammai1610/ai-displacement-observatory' }],
    },
    {
      id: 'mindful', tab: 'data', name: 'Mindful App Pulse', poster: 'mindful',
      line: 'An ELT pipeline that turns public app store reviews into answers a product manager can act on.', dates: 'November 2026 – Present',
      problem: 'A PM at Calm or Headspace can see the star rating move, but not why. Was it the last release, a new paywall, or an AI feature?',
      contribution: [
        'Building a custom Fivetran Connector SDK source for Google Play and App Store reviews across 5 apps',
        'Designing the dbt models on Snowflake, plus a semantic view so Cortex Analyst can answer questions in plain English',
        'Scoped 5 questions first: release impact, monetization pain, developer response time, AI features, Gen Z vs. classic apps',
        'Reviewer names dropped at extraction; raw review text never committed',
      ],
      tools: ['Python', 'Fivetran Connector SDK', 'Snowflake', 'dbt Core', 'Cortex Analyst'],
      results: ['Phase 1 of 6: connector in progress', 'Medito (no paywall) set as the control group'],
      links: [{ label: 'GitHub', href: 'https://github.com/tammai1610/mindful-app-pulse' }],
    },
    {
      id: 'finpulse', tab: 'data', name: 'FinPulse Fraud Detection Pipeline', poster: 'finpulse',
      line: 'A Spark lakehouse on HDFS that turns five raw sources into one fraud feature table.', dates: 'April 2026',
      problem: 'A payments company loses an estimated $95M a year to fraud and false positives. The signal sits in 5 sources (transactions, customers, devices, merchants, fraud reports) in CSV and JSON, and only about 2% of rows are fraud.',
      contribution: [
        'Landed the raw files in an immutable HDFS landing zone, then curated them to Parquet partitioned by date',
        'Built the enriched fact table with broadcast joins to the dimension tables, keeping fraud labels out of the features to avoid leakage',
        'Engineered 26 features from transaction, customer, merchant, and device signals',
      ],
      tools: ['Python', 'PySpark', 'HDFS', 'Parquet', 'Kafka', 'Airflow', 'Docker Compose'],
      results: ['1.15M rows in one analytics-ready fact table', '26 features ready for modeling', 'Landing, curated, and analytics zones on HDFS'],
      links: [{ label: 'GitHub', href: 'https://github.com/alazzawiusf/Data-Wranglers-Final-Project' }],
    },
  ],
};

/* ---------- 04 · About: keychains on a rack, and one roll of film ----------
   Each keychain is a real photo. Pushing one slides the roll to the photos tagged with it (tags live in Prototypes.jsx, TAGS).
   Camera shows the whole roll. */
export const ABOUT = {
  label: 'About',
  title: 'Life, on film.',
  keys: [
    { id: 'vietnam', label: 'Vietnam', photo: 'vietnam-ao-dai' },
    { id: 'mountain', label: 'Mountain', photo: 'teton-barn' },
    { id: 'books', label: 'Books', photo: 'home-shelf' },
    { id: 'still', label: 'Stillness', photo: 'idaho-overlook' },
    { id: 'camera', label: 'Camera', photo: 'quicksnap' },
  ],
  rollEnd: 'The whole roll',
  books: 'Read, sip, reflect.',
  bookHint: 'Open a book for my note.',
  lab: { label: 'Visit the lab' },
  darkroom: { label: 'See all of Life, on film' },
};

/* ---------- The lab (#/lab): full shelf and kitchen ---------- */
export const SHELF = {
  label: 'The lab',
  title: 'Bookshelf.',
  books: [
    { title: 'Die with Zero', cover: 10433791, viz: 'zero', author: 'Bill Perkins', insight: 'Be intentional with time and energy. Optimize for meaningful experiences, not just accumulating more.' },
    { title: 'The Courage to be Disliked', isbn: '9781501197277', viz: 'tasks', author: 'Kishimi & Koga', insight: "Separate what you can control from what you can't." },
    { title: 'Fundamentals of Data Engineering', cover: 14831765, viz: 'lifecycle', author: 'Reis & Housley', insight: 'See the whole data ecosystem, and plan infrastructure around the business as well as the tech.' },
    { title: 'My Friends', cover: 15255151, viz: 'friends', author: 'Fredrik Backman', insight: 'A thoughtful lens on relationships, belonging, and what we owe the people who shape us.' },
    { title: '7 Habits of Highly Effective People', cover: 10079937, viz: 'circles', author: 'Stephen Covey', insight: 'Shaped how I work and collaborate, and honestly, just how to be a better person.' },
    { title: 'Supercommunicators', cover: 14591638, viz: 'conversations', author: 'Charles Duhigg', insight: "The best conversations come from matching the kind of conversation the other person is trying to have." },
    { title: 'The Seven Husbands of Evelyn Hugo', cover: 8354226, viz: 'reading', author: 'Taylor Jenkins Reid', insight: 'Currently reading.', now: true },
    { title: 'Thinking, Fast and Slow', cover: 13290711, viz: 'systems', author: 'Daniel Kahneman', insight: 'Currently reading.', now: true },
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
  shop: "'MAI' MEMOIRS",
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

/* ---------- The darkroom (#/darkroom): the photo collection ----------
   This is Tam as a person, off the clock. Work photos live in Experience (photos:) and the featured stories.
   Each roll is one chapter, and most charms on the keychain rack open one (charm.roll = roll id).
   To add a photo: put it in public/photos/darkroom/ and add a line to a roll. The layout places it on its own.
   w, h: the photo's size in pixels (only the shape matters). tone: a color shown while it loads.
   film: true = shot on the disposable (gets the film border). Captions marked (?) are guesses: check them. */
export const DARKROOM = {
  label: 'The darkroom',
  title: 'Life, on film.',
  intro: 'Me, off the clock.',
  hint: 'Tap a photo to open it.',
  back: 'Back to the shop',
  open: 'Open the roll',
  // the card the Camera charm opens: one print from each roll
  teaser: {
    cta: 'Step into the darkroom',
    picks: ['/photos/darkroom/film-shoshone.jpg', '/photos/darkroom/teton-barn.jpg', '/photos/darkroom/pike-flowers.jpg', '/photos/darkroom/home-bbq.jpg', '/photos/darkroom/idaho-overlook.jpg'],
  },
  rolls: [
    {
      id: 'film', n: '01', title: 'On a disposable', note: 'Moments, captured.',
      photos: [
        { src: '/photos/darkroom/quicksnap.jpg', w: 1200, h: 1600, tone: '#858674', caption: 'Favorite duo', place: 'Home' },
        { src: '/photos/darkroom/film-shoshone.jpg', w: 1600, h: 1081, tone: '#515148', caption: 'Shoshone Falls', place: 'Twin Falls, Idaho', film: true },
        { src: '/photos/darkroom/film-lodge.jpg', w: 1600, h: 1081, tone: '#324041', caption: 'Seeking memories', place: 'Yellowstone', film: true },
        { src: '/photos/darkroom/film-you-are-here.jpg', w: 1600, h: 1081, tone: '#868077', caption: 'You are here', place: 'Jenny Lake', film: true },
        { src: '/photos/darkroom/film-jenny-lake.jpg', w: 1600, h: 1081, tone: '#898F8D', caption: 'Jenny Lake from Inspiration Point', place: 'Grand Teton', film: true },
        { src: '/photos/darkroom/film-window.jpg', w: 1600, h: 1081, tone: '#9F928E', caption: 'Us in the window, waiting on bison burgers', place: 'Yellowstone', film: true },
      ],
    },
    {
      id: 'mountain', n: '02', title: 'Mountains', note: 'Where I go to clear my head.',
      photos: [
        { src: '/photos/darkroom/skyline-trail.jpg', w: 1066, h: 1600, tone: '#626C72', caption: 'Skyline Trail', place: 'Mt. Rainier' },
        { src: '/photos/darkroom/rainier-look.jpg', w: 1216, h: 1600, tone: '#4B514E', caption: 'Looking up', place: 'Paradise meadows' },
        { src: '/photos/darkroom/rainier-trail.jpg', w: 1067, h: 1600, tone: '#8B928D', caption: 'Tree pose on the trail', place: 'Mt. Rainier' },
        { src: '/photos/darkroom/rainier-lichen.jpg', w: 1600, h: 1066, tone: '#6D6E6A', caption: 'Lichen on the rocks', place: 'Mt. Rainier' },
        { src: '/photos/darkroom/paradise-sunset.jpg', w: 1200, h: 1600, tone: '#535658', caption: 'Last light', place: 'Mt. Rainier' },
        { src: '/photos/darkroom/teton-barn.jpg', w: 1066, h: 1600, tone: '#807F81', caption: 'Mormon Row', place: 'Grand Teton' },
        { src: '/photos/darkroom/teton-lake.jpg', w: 1066, h: 1600, tone: '#989D9E', caption: 'By the lake', place: 'Grand Teton' },
        { src: '/photos/darkroom/cascade-canyon.jpg', w: 1600, h: 1066, tone: '#6B726F', caption: 'Cascade Canyon', place: 'Grand Teton' },
        { src: '/photos/darkroom/micron-hike.jpg', w: 1600, h: 1201, tone: '#707375', caption: 'Weekend hike with the Micron interns', place: 'Bogus Basin, Idaho' },
        { src: '/photos/darkroom/bogus-basin.jpg', w: 1200, h: 1600, tone: '#5B7D93', caption: 'Above Boise', place: 'Bogus Basin, Idaho' },
        { src: '/photos/darkroom/canyon-falls.jpg', w: 1125, h: 1500, tone: '#666767', caption: 'Falls in the canyon', place: 'Idaho' },
      ],
    },
    {
      id: 'home', n: '03', title: 'Home', note: 'Vietnam, and the food that tastes like it.',
      photos: [
        { src: '/photos/darkroom/vietnam-ao-dai.jpg', w: 1067, h: 1600, tone: '#958E8D', caption: 'Last day of high school, in signed áo dài', place: 'Vietnam' },
        { src: '/photos/darkroom/home-meal.jpg', w: 1200, h: 1600, tone: '#7E706C', caption: 'Thịt luộc and canh chua', place: 'Home' },
        { src: '/photos/darkroom/home-bbq.jpg', w: 1020, h: 1020, tone: '#826950', caption: 'Thịt nướng and nem nướng', place: 'Home' },
        { src: '/photos/darkroom/home-fried-rice.jpg', w: 830, h: 590, tone: '#AE9A68', caption: 'Cơm chiên, by the tray', place: 'Asian Christmas potluck' },
        { src: '/photos/darkroom/home-tiramisu.jpg', w: 1125, h: 1500, tone: '#61646A', caption: 'Tiramisu, served perfect with green tea', place: 'Home' },
        { src: '/photos/darkroom/home-thit-kho.jpg', w: 1600, h: 1515, tone: '#A8865C', caption: 'Thịt kho trứng', place: 'Home' },
        { src: '/photos/darkroom/home-table.jpg', w: 1600, h: 1200, tone: '#A89185', caption: 'A warm home meal', place: 'Home' },
        { src: '/photos/darkroom/home-bun.jpg', w: 1020, h: 1020, tone: '#96846A', caption: 'Bún thịt nướng', place: 'Home' },
        { src: '/photos/darkroom/home-cookies.jpg', w: 1200, h: 1600, tone: '#9C7A5F', caption: 'Chocolate chip cookies', place: 'Home' },
        { src: '/photos/darkroom/home-tiramisu-2.jpg', w: 1200, h: 1600, tone: '#A9998F', caption: 'Tiramisu on Memorial Day, 2026', place: 'Home' },
      ],
    },
    {
      id: 'city', n: '04', title: 'Cities, in between', note: 'Streets I walked on the way somewhere.',
      photos: [
        { src: '/photos/darkroom/pike-flowers.jpg', w: 1066, h: 1600, tone: '#655955', caption: 'Flowers, for a flower lover', place: 'Pike Place Market' },
        { src: '/photos/darkroom/quad-tree.jpg', w: 1125, h: 1500, tone: '#453B25', caption: 'Golden hour under the tree', place: 'University of Washington' },
        { src: '/photos/darkroom/ivy-hall.jpg', w: 1200, h: 1600, tone: '#3E5368', caption: 'Ivy, turning', place: 'University of Washington' },
        { src: '/photos/darkroom/chicago-loop.jpg', w: 1125, h: 1500, tone: '#726964', caption: 'And when I’m back in', place: 'Chicago' },
        { src: '/photos/darkroom/anne-frank-memorial.jpg', w: 1200, h: 1600, tone: '#7D6C61', caption: 'My daily walk along the Boise River', place: 'Anne Frank Memorial, Boise' },
      ],
    },
    {
      id: 'quiet', n: '05', title: 'Quiet', note: 'Slow days and still places.',
      photos: [
        { src: '/photos/darkroom/idaho-overlook.jpg', w: 1125, h: 1500, tone: '#706D6C', caption: 'Sitting with the view', place: 'Idaho' },
        { src: '/photos/darkroom/park-bench.jpg', w: 1125, h: 1500, tone: '#62644C', caption: 'Peace', place: 'McKinney, Texas' },
        { src: '/photos/darkroom/idaho-dock.jpg', w: 1200, h: 1600, tone: '#526277', caption: 'Cool water on a hot day', place: 'Near Twin Falls, Idaho' },
        { src: '/photos/darkroom/kayak.jpg', w: 1600, h: 1200, tone: '#6F797B', caption: 'Kayaking', place: 'Rock Springs, Florida' },
        { src: '/photos/darkroom/home-shelf.jpg', w: 1200, h: 1600, tone: '#494038', caption: 'A streak of sunlight', place: 'Moji Bookstore, Tampa' },
      ],
    },
  ],
};
