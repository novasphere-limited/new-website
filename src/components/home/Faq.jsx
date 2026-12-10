import { useState } from 'react'
import plusIcon from '../../assets/home/faq-plus.svg'

// Answers are not in the design; confirm this copy with the product team before launch.
const FAQS = [
  {
    q: 'How can I reset my password?',
    a: 'On the login screen, tap “Forgot password” and follow the steps to verify your account and set a new password.',
  },
  {
    q: 'Can I request payment in a different currency?',
    a: 'When you create a payment request, choose the currency you want to be paid in from the currencies available on your account.',
  },
  {
    q: 'What documents can I use to verify my identity?',
    a: 'The app lists the accepted government-issued IDs for your country during verification. Have a clear photo of your ID ready.',
  },
  {
    q: 'How long does PayyMe hold money in escrow?',
    a: 'Funds stay in escrow until the release conditions agreed by the sender and the recipient are met.',
  },
  {
    q: 'Can I change my daily transaction limit?',
    a: 'Your limits depend on your verification level. Complete further verification in the app to raise them, or contact support.',
  },
  {
    q: 'How to pay bills on PayyMe?',
    a: 'Open Pay Bills in the app, pick the biller, enter the details and confirm the payment.',
  },
]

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
      {open && <p className="px-[16px] pb-[16px] text-[15px] leading-[1.6] text-white/60 md:px-[24px] md:pb-[20px]">{item.a}</p>}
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
