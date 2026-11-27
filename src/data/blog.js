import coverFeatured from '../assets/blog/cover-featured.svg'
import coverEngineering from '../assets/blog/cover-engineering.svg'
import coverGuides from '../assets/blog/cover-guides.svg'
import coverSecurity from '../assets/blog/cover-security.svg'
import coverCompany from '../assets/blog/cover-company.svg'
import coverProduct from '../assets/blog/cover-product.svg'
import coverGuides2 from '../assets/blog/cover-guides-2.svg'

export const CATEGORIES = ['All', 'Product', 'Engineering', 'Guides', 'Security', 'Company']

// Tag text colour and the tint of the glow behind each cover.
export const CATEGORY_STYLE = {
  Product: { text: 'text-[#00d488]', glow: '0,212,136' },
  Engineering: { text: 'text-[#7dd3fc]', glow: '125,211,252' },
  Guides: { text: 'text-[#fbbf24]', glow: '251,191,36' },
  Security: { text: 'text-[#f472b6]', glow: '244,114,182' },
  Company: { text: 'text-[#c4b5fd]', glow: '196,181,253' },
}

// Backend categories are free text: match case-insensitively, fall back to Product's look.
export const styleFor = (category = '') =>
  CATEGORY_STYLE[Object.keys(CATEGORY_STYLE).find((k) => k.toLowerCase() === String(category).toLowerCase())] ||
  CATEGORY_STYLE.Product

// Demo articles below are shown only when VITE_API_BASE_URL is not set.

// Only "Escrow 2.0" has full article copy in the design. The others open on
// their summary until the real articles are written.
export const ARTICLES = [
  {
    slug: 'escrow-2-milestone-payouts',
    category: 'Product',
    title: 'Escrow 2.0: milestone payouts that release themselves',
    excerpt: 'Split any contract into milestones, attach proof-of-delivery rules, and let funds move the moment both sides agree.',
    author: 'Amara Okafor',
    initials: 'AO',
    role: 'Product Lead',
    date: 'Oct 1, 2026',
    read: '6 min read',
    cover: coverFeatured,
    featured: true,
    body: [
      'When we launched Escrow last year, most agreements on PayyMe were single-payment: one buyer, one seller, one release. Within months, freelancers and contractors were stretching it to cover projects that ran for weeks, splitting one deal into five separate escrows by hand.',
      'Escrow 2.0 makes milestones first-class. You can now break any agreement into up to twelve stages, each with its own amount, due date and release condition. Funds are locked once at the start, so sellers know the money exists, and buyers only release what has been delivered.',
      'Release conditions can be manual approval, a delivery timestamp, or a confirmed upload. If nobody responds within the review window, the milestone auto-releases, which ends the most common source of disputes: silence.',
      'Escrow 2.0 is rolling out to all business accounts this week, with personal accounts following in November.',
    ],
  },
  {
    slug: 'ledger-settles-under-400ms',
    category: 'Engineering',
    title: 'How we rebuilt our ledger to settle in under 400ms',
    excerpt: 'A look inside the double-entry engine that now processes every PayyMe transfer, and the three designs we threw away first.',
    author: 'Tobi Adeyemi',
    initials: 'TA',
    date: 'Sep 24, 2026',
    read: '11 min',
    cover: coverEngineering,
  },
  {
    slug: 'automate-monthly-bills',
    category: 'Guides',
    title: 'Automate every monthly bill in ten minutes',
    excerpt: 'Electricity, data, rent and subscriptions — a step-by-step setup for never paying a late fee again.',
    author: 'Chibundo Eze',
    initials: 'CE',
    date: 'Sep 18, 2026',
    read: '4 min',
    cover: coverGuides,
  },
  {
    slug: 'zero-trust-explained',
    category: 'Security',
    title: 'Zero-trust, explained for people who just want their money safe',
    excerpt: 'Device binding, step-up verification and why we never trust a session just because it logged in correctly.',
    author: 'Ifeoma Nwosu',
    initials: 'IN',
    date: 'Sep 10, 2026',
    read: '7 min',
    cover: coverSecurity,
    coverInset: 'inset-[10.97%_32.5%_8.74%_32.5%]',
  },
  {
    slug: 'business-banking-40-markets',
    category: 'Company',
    title: 'PayyMe raises to bring business banking to 40 more markets',
    excerpt: "What the new funding means for our customers, our roadmap and the team we're building.",
    author: 'Kelechi Obi',
    initials: 'KO',
    date: 'Aug 29, 2026',
    read: '5 min',
    cover: coverCompany,
  },
  {
    slug: 'roles-and-limits',
    category: 'Product',
    title: 'Roles and limits: giving your team spending power safely',
    excerpt: 'New granular permissions let managers approve, branches spend, and finance see everything.',
    author: 'Amara Okafor',
    initials: 'AO',
    date: 'Aug 20, 2026',
    read: '5 min',
    cover: coverProduct,
  },
  {
    slug: 'how-disputes-work',
    category: 'Guides',
    title: 'What actually happens when you open a dispute',
    excerpt: 'From evidence upload to resolution: a transparent walkthrough of our 72-hour dispute process.',
    author: 'Ifeoma Nwosu',
    initials: 'IN',
    date: 'Aug 12, 2026',
    read: '6 min',
    cover: coverGuides2,
  },
  {
    slug: 'real-time-analytics',
    category: 'Engineering',
    title: 'Real-time analytics without a data warehouse bill',
    excerpt: 'Streaming aggregates, cheap rollups and the trick that made our spending charts instant.',
    author: 'Tobi Adeyemi',
    initials: 'TA',
    date: 'Jul 30, 2026',
    read: '9 min',
    cover: coverEngineering,
  },
]
