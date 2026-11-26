import { useEffect, useRef, useState } from 'react'
import CarouselArrows from '../CarouselArrows.jsx'
import useAutoAdvance, { scrollTrackForward } from '../../hooks/useAutoAdvance.js'
import escrowBg from '../../assets/home/card-escrow-bg.png'
import escrowObject from '../../assets/home/card-escrow-object.png'
import splitBg from '../../assets/home/card-split-bg.png'
import requestBg from '../../assets/home/card-request-bg.png'
import requestPhoto from '../../assets/home/card-request-photo.png'
import invoiceBg from '../../assets/home/card-invoice-bg.png'

const CARD_STEP = 824 // card width + gap

const CARD = 'relative h-[440px] w-[86vw] shrink-0 snap-start overflow-hidden rounded-[12px] md:h-[560px] md:w-[800px]'
const LABEL = 'absolute left-[6%] top-[62px] -translate-y-1/2 text-[16px] leading-[1.5] uppercase whitespace-nowrap text-white md:text-[18.917px]'
const BODY = 'absolute bottom-[8.57%] left-[6%] right-[9%] text-[22px] leading-[1.5] font-medium text-white md:text-[32px]'

function EscrowCard() {
  return (
    <div className={CARD}>
      <img alt="" src={escrowBg} className="pointer-events-none absolute inset-0 size-full max-w-none rounded-[12px] object-cover" />
      <div className="absolute inset-[0_6.75%_0_56.5%] overflow-hidden">
        <img alt="" src={escrowObject} className="absolute left-0 top-[2.97%] h-[94.06%] w-full max-w-none" />
      </div>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(54.14deg, rgb(41, 7, 75) 84.82%, rgba(41, 7, 75, 0) 100.85%)' }} />
      <p className={BODY}>Escrow lets sender and recipient control payment. Money is held until conditions are met.</p>
      <p className={LABEL}>Escrow</p>
    </div>
  )
}

function SplitCard() {
  return (
    <div className={CARD}>
      <img alt="" src={splitBg} className="pointer-events-none absolute inset-0 size-full max-w-none rounded-[12px] object-cover" />
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(53.95deg, rgb(41, 7, 75) 35.814%, rgba(41, 7, 75, 0) 70.861%)' }} />
      <p className={BODY}>Split a bill with family or friends and pay your share.</p>
      <p className={LABEL}>Split a Bill</p>
    </div>
  )
}

function RequestCard() {
  return (
    <div className={CARD}>
      <img alt="" src={requestBg} className="pointer-events-none absolute inset-0 size-full max-w-none rounded-[12px] object-cover" />
      {/* The photo is stored portrait and rotated into the landscape card, as in the design. */}
      <div className="absolute left-1/2 top-1/2 h-[800px] w-[560px] -translate-x-1/2 -translate-y-1/2 rotate-90 overflow-hidden">
        <img alt="" src={requestPhoto} className="absolute left-[-33.35%] top-[-0.31%] h-[100.62%] w-[214.26%] max-w-none" />
      </div>
      <div
        className="absolute inset-0 -scale-y-100 opacity-50"
        style={{ backgroundImage: 'linear-gradient(54.54deg, rgb(5, 68, 7) 11.286%, rgba(8, 75, 7, 0) 46.551%)' }}
      />
      <p className={BODY}>Send a payment request to easily track what you’re owed and get paid faster</p>
      <p className={LABEL}>Request</p>
    </div>
  )
}

function InvoiceCard() {
  return (
    <div className={CARD}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[12px]">
        <img alt="" src={invoiceBg} className="absolute left-[-3.03%] top-[-5.71%] h-[105.71%] w-[106.06%] max-w-none" />
      </div>
      <div
        className="absolute left-[calc(50%+1px)] top-1/2 h-[592px] w-[814px] -translate-x-1/2 -translate-y-1/2 opacity-30"
        style={{ backgroundImage: 'linear-gradient(54.99deg, rgb(41, 7, 75) 35.814%, rgba(41, 7, 75, 0) 70.861%)' }}
      />
      <p className={BODY}>Create polished invoices and get paid faster by your clients.</p>
      <p className={LABEL}>Invoicing</p>
    </div>
  )
}

export default function FeatureCarousel() {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const updateEdges = () => {
    const el = trackRef.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }

  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [])

  const scroll = (dir) => {
    const el = trackRef.current
    const step = Math.min(CARD_STEP, el.clientWidth * 0.86 + 24)
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const auto = useAutoAdvance(() => {
    const el = trackRef.current
    if (el) scrollTrackForward(el, Math.min(CARD_STEP, el.clientWidth * 0.86 + 24))
  })

  return (
    <section id="features" className="relative mx-auto w-full max-w-[1440px] overflow-hidden md:h-[840px]">
      <h2 className="mx-[16px] max-w-[757px] text-[32px] leading-[1.25] font-semibold text-white md:mx-0 md:ml-[117px] md:text-[48px] md:leading-[60px]">
        Everything you need to pay , Get <span className="text-brand">Paid</span> and <span className="text-brand">Get Paid.</span>
      </h2>

      <div
        ref={trackRef}
        onScroll={updateEdges}
        {...auto}
        className="no-scrollbar mt-[40px] flex snap-x snap-mandatory gap-[24px] overflow-x-auto px-[16px] md:mt-[60px] md:px-0"
      >
        <EscrowCard />
        <SplitCard />
        <RequestCard />
        <InvoiceCard />
      </div>

      <CarouselArrows
        onPrev={() => scroll(-1)}
        onNext={() => scroll(1)}
        prevDisabled={atStart}
        nextDisabled={atEnd}
        className="mt-[24px] justify-end px-[16px] md:absolute md:right-[120.25px] md:top-[772px] md:mt-0 md:px-0"
      />
    </section>
  )
}
