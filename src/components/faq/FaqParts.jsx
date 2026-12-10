import { Link, useLocation } from 'react-router-dom'

// The tabs under the journal pages, as on payymenow.com: the one for the page
// you're on is underlined in brand green.
const JOURNAL_TABS = [
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ’s', to: '/faq' },
]

export function JournalTabs({ className = '' }) {
  const { pathname } = useLocation()
  return (
    <nav className={`flex justify-center border-b-2 border-white/8 ${className}`}>
      {JOURNAL_TABS.map((t) => {
        const active = pathname.startsWith(t.to)
        return (
          <Link
            key={t.to}
            to={t.to}
            aria-current={active ? 'page' : undefined}
            className={`-mb-[2px] px-[8px] py-[12px] text-[13px] md:px-[16px] md:text-[14px] ${
              active ? 'border-b-4 border-brand-600 font-semibold text-brand-600' : 'text-white/60 hover:text-white'
            }`}
          >
            {t.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function FaqHero() {
  return (
    <section className="mx-auto mt-[24px] flex h-[209px] max-w-[1199px] items-center justify-center rounded-[16px] border-[0.8px] border-white/10 bg-black/75 px-[8px] backdrop-blur-sm sm:h-[309px] sm:px-[16px] md:h-[456px] xl:mt-[56px]">
      <div className="max-w-[728px] text-center">
        <p className="mb-[8px] flex items-center gap-[12px] text-[14px] font-medium text-[#b4b4b4] sm:text-[20px] md:ps-[12px] md:text-[22px]">
          <span className="h-[3.5px] w-[29px] bg-brand-600" />
          FAQS
        </p>
        <h1 className="mb-[8px] text-[20px] text-[#fdfbfb] sm:text-[36px] md:mb-[16px] md:text-[42px] lg:text-[54px]">Frequently asked Questions</h1>
        <p className="mb-[16px] text-[14px] text-[#d3d0d0] md:mb-[24px] md:px-[32px] md:text-[16px]">
          PayyMe is a leading payment and financial service platform dedicated to fostering financial inclusion. Here are the questions our visitors ask most.
        </p>
      </div>
    </section>
  )
}

export function TopicCard({ topic, className = '' }) {
  return (
    <Link
      to={`/faq/${topic.id}`}
      className={`group flex items-center gap-[24px] rounded-[15px] border-[0.8px] border-white/10 bg-white/5 p-[24px] text-white transition hover:border-brand/60 hover:bg-white/8 ${className}`}
    >
      <div className="w-full">
        <div className="mb-[16px] flex size-[42px] items-center justify-center rounded-full bg-[#f5f5f5]">
          <img alt="" src={topic.icon} className="size-[24px]" />
        </div>
        <h2 className="text-[14px] font-semibold md:text-[16px]">{topic.title}</h2>
        <p className="mb-[12px] text-[12px] text-white/60 md:text-[14px]">FAQ’s and Common Issues</p>
      </div>
      <svg viewBox="0 0 8 16" fill="none" aria-hidden className="h-[16px] w-[8px] shrink-0 transition group-hover:translate-x-[3px]">
        <path d="m1 1 6 7-6 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}
