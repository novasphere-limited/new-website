// Applications are composed as an email until a careers backend exists.
export const CAREERS_EMAIL = 'careers@payymenow.com'

export const WHO_WE_ARE =
  'PayyMe is the financial workspace for individuals and businesses: wallet, transfers, escrow, bills, teams and analytics in one secure place. Founded in Lagos in 2020, we now serve 2M+ people across 40+ countries and have processed more than $500M in payments. We’re 130+ PayyMers who speak 14 languages between us, working across three time zones.'

export const TEAMS = ['Engineering', 'Design', 'Legal & Compliance', 'Marketing', 'Product', 'Security']

// Only Frontend Engineer is written up in full in the design.
export const JOBS = [
  { ref: 'PRD-005', title: 'Product Manager, Escrow', isNew: true, level: 'Senior', type: 'Full-time', posted: 'today', team: 'Product', location: 'Lagos / Remote', model: 'Hybrid', pay: '₦3.3M – ₦4.7M', summary: 'Own Escrow end to end: the milestones, release rules and dispute flows that thousands of buyers and sellers rely on every day.' },
  {
    ref: 'ENG-104',
    title: 'Frontend Engineer',
    level: 'Mid-Senior',
    type: 'Full-time',
    posted: '2d ago',
    team: 'Engineering',
    location: 'Lagos / Remote',
    model: 'Hybrid',
    pay: '₦2.6M – ₦3.8M',
    summary: 'Build beautiful, high-performance UI for millions of PayyMe users. You love React, TypeScript, and obsessing over micro-interactions.',
    role: "You'll join the Wallet squad and own the screens people open first: balances, transfers and the moment money lands. It's React and TypeScript at scale, on every kind of device and connection, and you'll have a real say in how it's built.",
    duties: [
      ['Own core flows', 'Build and maintain the wallet, transfer and request experiences across web and our React Native app.'],
      ['Make it fast everywhere', 'Hit our performance budgets on low-end Android phones and patchy 3G, not just on a fast laptop.'],
      ['Grow the system', 'Extend our shared component library with Design so every squad ships consistent, accessible UI.'],
      ['Ship safely', 'Use feature flags, staged rollouts and good tests. We move real money, so we move carefully and often.'],
    ],
    bring: [
      ['Experience', '3+ years building production React and TypeScript apps used by real customers.'],
      ['Craft', 'You notice a 4px misalignment and a 200ms delay, and you care about fixing both.'],
      ['Accessibility', 'Practical knowledge of semantic HTML, keyboard flows and screen-reader behaviour.'],
      ['Ownership', 'You take features from rough spec to production, unglamorous edge cases included.'],
    ],
    nice: ['React Native', 'Fintech or payments UI', 'Design-system work', 'Web performance tooling'],
    lead: { initials: 'FO', name: 'Femi Olumide', title: 'Head of Engineering', note: 'Loves clean code and even cleaner APIs. Leads a team of 40 engineers across three time zones.' },
  },
  { ref: 'CMP-007', title: 'Compliance Officer', level: 'Senior', type: 'Full-time', posted: '3d ago', team: 'Legal & Compliance', location: 'Abuja', model: 'On-site', pay: '₦2.9M – ₦4.2M', summary: 'Keep PayyMe licensed, audited and ahead of regulation as we grow into new markets.' },
  { ref: 'ENG-108', title: 'Backend Engineer', level: 'Senior', type: 'Full-time', posted: '4d ago', team: 'Engineering', location: 'Lagos', model: 'Hybrid', pay: '₦3.4M – ₦4.9M', summary: 'Build the ledger, payment rails and APIs that move money safely for millions of people.' },
  { ref: 'ENG-115', title: 'DevOps Engineer', level: 'Senior', type: 'Full-time', posted: '5d ago', team: 'Engineering', location: 'Remote', model: 'Remote', pay: '₦3.2M – ₦4.6M', summary: 'Run the infrastructure, pipelines and observability that keep payments up around the clock.' },
  { ref: 'SEC-003', title: 'Security Operations Engineer', level: 'Mid-Senior', type: 'Full-time', posted: '6d ago', team: 'Security', location: 'Remote', model: 'Remote', pay: '₦2.8M – ₦4.0M', summary: 'Detect, investigate and stop threats to our customers and their money.' },
  { ref: 'DES-021', title: 'Product Designer', level: 'Mid-Senior', type: 'Full-time', posted: '1w ago', team: 'Design', location: 'Lagos / Remote', model: 'Hybrid', pay: '₦2.4M – ₦3.5M', summary: 'Design simple, trustworthy money experiences for people on every kind of phone.' },
  { ref: 'GRO-012', title: 'Growth Manager', level: 'Mid-Level', type: 'Full-time', posted: '1w ago', team: 'Marketing', location: 'Lagos', model: 'Hybrid', pay: '₦1.9M – ₦2.8M', summary: 'Bring PayyMe to new customers and markets through campaigns, partnerships and referrals.' },
]

export const HOW_WE_WORK = [
  { n: '01', title: 'Ship to the pocket', body: "Work isn't done when it merges. It's done when it lands, reliably, on a ₦60,000 Android phone on a patchy 3G connection." },
  { n: '02', title: 'Own the outcome', body: "No ticket-takers. You'll own a surface end to end: the metric, the roadmap and, occasionally, the 2 a.m. page." },
  { n: '03', title: 'Write it down', body: 'We work across three time zones, so decisions live in docs, not hallways. Clear writing is a core skill here.' },
  { n: '04', title: 'Trust is the product', body: "We move other people's money. Careful rollouts, security reviews and honest post-mortems are how we earn the right to." },
]
