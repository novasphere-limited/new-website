import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'

const LEGAL_EMAIL = 'legal@payyme.com'

// Only "Acceptance of terms" has full wording in the design. The other clauses
// and the privacy and cookie policies must come from the legal team; until
// then each shows its summary and says the full text is on its way.
const TABS = {
  terms: {
    label: 'Terms',
    code: 'T',
    section: 'Terms & Conditions',
    rows: [
      {
        title: 'Acceptance of terms',
        summary: 'Using PayyMe means you agree to these terms.',
        body: [
          'By creating an account, accessing our apps or using any PayyMe service, you agree to be bound by these Terms and any policies referenced in them.',
          'If you are using PayyMe on behalf of a business, you confirm you have authority to bind that business to these Terms.',
        ],
      },
      { title: 'Eligibility', summary: 'Who can open a PayyMe account.' },
      { title: 'Your account', summary: 'Keeping your account accurate and secure.' },
      { title: 'Payments & transfers', summary: 'How sending, receiving and escrow work.' },
      { title: 'Fees & limits', summary: 'What we charge and when.' },
      { title: 'Prohibited use', summary: 'Things you cannot use PayyMe for.' },
      { title: 'Disputes & complaints', summary: 'How we resolve problems.' },
      { title: 'Termination', summary: 'Closing your account.' },
    ],
  },
  privacy: {
    label: 'Privacy',
    code: 'P',
    section: 'Privacy & Cookies',
    rows: [
      { title: 'Privacy policy', summary: 'How we collect, use and protect your data.' },
      {
        title: 'Cookie policy',
        summary: 'How we use cookies on our website.',
        body: [
          'Cookies are small files a website stores in your browser. Essential cookies keep this site working, including the one that remembers your cookie choice for a year. They are always on.',
          'Optional cookies, such as analytics that show us how the site is used, are only set if you choose "Accept all". You can change your choice at any time with "Cookie settings" at the bottom of every page.',
        ],
      },
    ],
  },
}

export default function Legal() {
  const { hash } = useLocation()
  const tabFromHash = (h) => (h === '#privacy' || h === '#cookies' ? 'privacy' : 'terms')
  const [tab, setTab] = useState(tabFromHash(hash))
  const [row, setRow] = useState(hash === '#cookies' ? 1 : 0)

  useEffect(() => {
    setTab(tabFromHash(hash))
    setRow(hash === '#cookies' ? 1 : 0)
  }, [hash])

  const current = TABS[tab]
  const item = current.rows[row] ?? current.rows[0]

  return (
    <PageShell>
      <div className="relative mx-auto mt-[40px] max-w-[1200px] px-[16px] xl:mt-[61px] xl:px-0">
        {/* Footer links land here; the tab and row follow the hash. */}
        <span id="terms" className="absolute top-0" />
        <span id="privacy" className="absolute top-0" />
        <span id="cookies" className="absolute top-0" />
        <section className="flex flex-col gap-[24px] border-b border-white/8 pb-[32px] md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] leading-[16.5px] font-semibold tracking-[3.3px] text-brand uppercase">Legal Centre</p>
            <h1 className="mt-[16px] text-[44px] leading-[1.05] font-bold text-white md:text-[60px]">
              Terms, privacy
              <br />
              &amp; security.
            </h1>
            <p className="mt-[24px] max-w-[480px] text-[15px] leading-[1.6] text-white/55">
              Everything that governs how PayyMe works, laid out like a sheet. Pick a tab, select a row, read the detail.
            </p>
          </div>
          <p className="text-[12px] text-white/40">Last updated · 1 June 2025</p>
        </section>

        <section className="mt-[46px] overflow-hidden rounded-[12px] border border-white/15 bg-white/[0.02]">
          <div className="flex h-[48px] items-center border-b border-white/15 text-[14px] text-white/80">
            <span className="flex h-full w-[91px] items-center justify-center border-r border-white/15">
              {current.code}
              {row + 1}
            </span>
            <span className="px-[18px]">
              {current.section} › {item.title}
            </span>
          </div>
          <div className="flex flex-col md:flex-row">
            <aside className="flex flex-col border-white/15 md:w-[386px] md:shrink-0 md:border-r">
              <div className="flex h-[38px] items-center border-b border-white/8 pl-[64px] text-[11px] tracking-[1.2px] text-white/35 uppercase">
                {current.code} · Subtopic
              </div>
              <ol>
                {current.rows.map((r, i) => (
                  <li key={r.title}>
                    <button
                      type="button"
                      onClick={() => setRow(i)}
                      className={`flex w-full cursor-pointer border-b border-white/8 text-left transition ${i === row ? 'bg-[rgba(0,168,107,0.12)]' : 'hover:bg-white/[0.03]'}`}
                    >
                      <span className="w-[50px] shrink-0 pt-[13px] text-center text-[12px] text-white/35">{i + 1}</span>
                      <span className="flex flex-col py-[13px] pr-[14px] pl-[14px]">
                        <span className={`text-[14px] leading-[23px] ${i === row ? 'font-semibold text-white' : 'text-white/85'}`}>{r.title}</span>
                        <span className="text-[12px] leading-[19px] text-white/40">{r.summary}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="mt-auto grid grid-cols-2 border-t border-white/8">
                {Object.entries(TABS).map(([key, t]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key)
                      setRow(0)
                    }}
                    className={`h-[46px] cursor-pointer text-[13px] ${tab === key ? 'border-t-2 border-brand bg-black/30 font-semibold text-brand' : 'text-white/50 hover:text-white'}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </aside>
            <article className="px-[24px] py-[40px] md:px-[24px] md:py-[54px]">
              <p className="text-[12px] font-semibold tracking-[2.4px] text-brand uppercase">
                {current.code}
                {row + 1} · {current.section}
              </p>
              <h2 className="mt-[14px] text-[32px] leading-[1.25] font-bold text-white md:text-[36px]">{item.title}</h2>
              <p className="mt-[14px] text-[18px] leading-[1.6] text-white/55">{item.summary}</p>
              <div className="mt-[36px] max-w-[752px] space-y-[22px] text-[16px] leading-[1.6] text-white/80">
                {item.body ? (
                  item.body.map((p) => <p key={p}>{p}</p>)
                ) : (
                  <p className="text-white/50">
                    The full wording of this section is being finalised. For questions in the meantime, contact{' '}
                    <a href={`mailto:${LEGAL_EMAIL}`} className="text-brand underline">
                      {LEGAL_EMAIL}
                    </a>
                    .
                  </p>
                )}
              </div>
            </article>
          </div>
        </section>
        <p className="mt-[28px] border-b border-white/8 pb-[12px] text-[12px] text-white/35">
          Questions about these policies? Contact{' '}
          <a href={`mailto:${LEGAL_EMAIL}`} className="hover:text-white">
            {LEGAL_EMAIL}
          </a>
          .
        </p>
      </div>
    </PageShell>
  )
}
