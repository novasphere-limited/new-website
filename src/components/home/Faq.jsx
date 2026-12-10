import { useState } from 'react'
import plusIcon from '../../assets/home/faq-plus.svg'
import { HOME_FAQS as FAQS } from '../../data/faq.js'

export function FaqItem({ item, open, onToggle }) {
  return (
    // Phones: flush dark cards with a chevron, as in the mobile design; desktop keeps the bordered cards.
    <div className="overflow-hidden rounded-[10px] bg-[#09130e] md:min-h-[85.6px] md:rounded-[16px] md:border-[0.8px] md:border-white/10 md:bg-white/5">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-[16px] p-[16px] text-left md:items-start md:px-[24px] md:py-[20px]"
      >
        <span className="max-w-[327px] text-[16px] leading-[1.5] font-bold text-[#fffffe] md:font-medium md:text-white">{item.q}</span>
        <span className="flex shrink-0 md:pt-[2px]">
          <span className="flex size-[24px] items-center justify-center rounded-full border-[0.8px] border-[#6b7280] md:border-white/20">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className={`size-[16px] transition-transform md:hidden ${open ? 'rotate-180' : ''}`}>
              <path d="M6.4 9.2 12 14.8l5.6-5.6" stroke="#fffffe" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <img alt="" src={plusIcon} className={`hidden size-[10px] transition-transform md:block ${open ? 'rotate-45' : ''}`} />
          </span>
        </span>
      </button>
      {open && (
        <div className="flex flex-col gap-[12px] px-[16px] pb-[16px] text-[15px] leading-[1.6] text-white/60 md:px-[24px] md:pb-[20px]">
          {[].concat(item.a).map((part, i) =>
            typeof part === 'string' ? (
              <p key={i}>{part}</p>
            ) : (
              <ul key={i} className="ms-[20px] list-disc">
                {part.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ),
          )}
        </div>
      )}
    </div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="relative mx-auto w-full max-w-[1440px] overflow-hidden rounded-t-[32px] bg-[rgba(6,6,6,0.47)] pb-[64px] md:min-h-[501px] md:pb-[16px]">
      <div className="absolute left-[1070.4px] top-[320.61px] size-[256px] rounded-full bg-brand opacity-30 blur-[133px]" />
      <div className="relative mx-auto w-full max-w-[896px] px-[16px] pt-[27px] md:px-[24px]">
        <div className="h-[21px]" />
        <h2 className="pt-[12px] text-[30px] leading-[1.23] font-bold text-white md:text-center md:text-[48px] md:leading-[1.5] md:font-semibold">Frequently Asked Questions</h2>
        <div className="grid items-start gap-0 pt-[16px] md:grid-cols-2 md:gap-[16px] md:pt-[56px]">
          {FAQS.map((item, i) => (
            <FaqItem key={item.q} item={item} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}
