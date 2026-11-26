import { useState } from 'react'
import CarouselArrows from '../CarouselArrows.jsx'
import SliderDots from '../SliderDots.jsx'
import useAutoAdvance from '../../hooks/useAutoAdvance.js'
import divider from '../../assets/home/testimonial-divider.svg'
import cardOutline from '../../assets/home/testimonial-card.svg'
import glow1 from '../../assets/home/testimonial-glow-1.svg'
import glow2 from '../../assets/home/testimonial-glow-2.svg'
import ringA from '../../assets/home/testimonial-ring-a.svg'
import ringB from '../../assets/home/testimonial-ring-b.svg'
import avatarMain from '../../assets/home/avatar-main.png'
import avatar2 from '../../assets/home/avatar-2.png'
import avatar3 from '../../assets/home/avatar-3.png'
import avatar4 from '../../assets/home/avatar-4.png'
import avatar5 from '../../assets/home/avatar-5.png'
import quoteBadge from '../../assets/home/quote-badge.svg'
import quoteMark from '../../assets/home/quote-mark.svg'

const TESTIMONIALS = [
  {
    quote: 'I no longer have to reject opportunities. Thanks to PayyMe, receiving foreign payments in Tanzania has become much easier!',
    name: 'Oyinda Bankole',
    role: 'CEO and Cofounder, TWA Africa',
  },
]

const RINGS = [
  { src: ringA, pos: 'left-[calc(50%-384.21px)] top-[calc(50%+21.22px)]' },
  { src: ringA, pos: 'left-[calc(50%-363px)] top-1/2' },
  { src: ringB, pos: 'left-[calc(50%-341.78px)] top-[calc(50%-21.22px)]' },
]

const AVATARS = [avatarMain, avatar2, avatar3, avatar4, avatar5]

// Spots around the rings, centre first, then clockwise from top-right. On each
// turn every photo glides to the next spot and a new face lands in the centre.
const SPOTS = [
  { x: -363.08, y: 6.2, size: 142.835 },
  { x: -261.5, y: -110.5, size: 70 },
  { x: -239.5, y: 115.5, size: 70 },
  { x: -471.5, y: 97.5, size: 70 },
  { x: -485.5, y: -110.5, size: 70 },
]

// The cluster is drawn on a stage the size of the desktop card. On desktop the
// stage covers the card; on smaller screens it is shrunk around the cluster's
// centre (238.5, 244.5) and shown on its own above the quote.
function AvatarCluster({ turn }) {
  return (
    <div className="pointer-events-none relative mb-[16px] h-[300px] overflow-hidden xl:static xl:m-0 xl:h-auto xl:overflow-visible">
      <div className="absolute left-1/2 top-1/2 h-[477px] w-[1203px] origin-[238.5px_244.5px] -translate-x-[238.5px] -translate-y-[244.5px] scale-[0.66] xl:left-0 xl:top-0 xl:translate-none xl:scale-100">
        <div className="absolute left-[calc(50%-363.02px)] top-[calc(50%+28.62px)] h-[55.759px] w-[89.069px] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-[-141.72%_-88.72%]">
            <img alt="" src={glow2} className="block size-full max-w-none" />
          </div>
        </div>
        <div className="absolute left-[calc(50%-353.96px)] top-[calc(50%+0.38px)] h-[55.759px] w-[86.897px] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-[-141.72%_-90.94%]">
            <img alt="" src={glow1} className="block size-full max-w-none" />
          </div>
        </div>
  
        {RINGS.map((ring) => (
          <div key={ring.pos} className={`absolute flex size-[434.573px] -translate-x-1/2 -translate-y-1/2 items-center justify-center ${ring.pos}`}>
            <div className="flex-none -rotate-45">
              <img alt="" src={ring.src} className="block h-[362.648px] w-[251.931px] max-w-none" />
            </div>
          </div>
        ))}
  
        {AVATARS.map((src, i) => {
          const spot = SPOTS[(i - turn + AVATARS.length * 100) % AVATARS.length]
          const centre = spot === SPOTS[0]
          return (
            <div
              key={src}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-[900ms] ease-in-out motion-reduce:transition-none ${centre ? 'z-10' : 'z-0'}`}
              style={{ left: `calc(50% + ${spot.x}px)`, top: `calc(50% + ${spot.y}px)`, width: spot.size, height: spot.size }}
            >
              <img alt="" src={src} className="block size-full max-w-none" />
            </div>
          )
        })}
        <img
          alt=""
          src={quoteBadge}
          className="absolute z-20 left-[calc(50%-292.52px)] top-[calc(50%+6.58px)] size-[53.375px] -translate-x-1/2 -translate-y-1/2"
        />
        <img
          alt=""
          src={quoteMark}
          className="absolute z-20 left-[calc(50%-292.51px)] top-[calc(50%+5.45px)] h-[18.042px] w-[23.305px] -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  )
}

export default function Testimonials() {
  // One turn per photo; quotes cycle alongside as more are added to TESTIMONIALS.
  const [turn, setTurn] = useState(0)
  const t = TESTIMONIALS[turn % TESTIMONIALS.length]
  const step = (dir) => setTurn((i) => (i + dir + AVATARS.length) % AVATARS.length)
  const auto = useAutoAdvance(() => step(1), 3500)

  return (
    <section id="reviews" className="mx-auto flex w-full max-w-[1203px] flex-col items-center gap-[8px] px-[16px] xl:px-0">
      <h2 className="max-w-[1124px] text-center text-[32px] leading-[1.5] font-bold tracking-[-0.5px] text-[#d4d5d7] md:text-[48px] md:font-medium">
        What customers say about <span className="text-brand">PayyMe.</span>
      </h2>
      <div className="flex h-[95px] w-[22px] items-center justify-center">
        <img alt="" src={divider} className="h-[22px] w-[95px] max-w-none -rotate-90" />
      </div>

      <div {...auto} className="relative w-full xl:h-[477.007px]">
        <img alt="" src={cardOutline} className="absolute left-[7px] top-[18px] hidden h-[443px] w-[1196px] max-w-none xl:block" />
        <AvatarCluster turn={turn} />

        <div className="relative flex flex-col gap-[32px] xl:absolute xl:left-[446px] xl:top-[96px] xl:gap-[86px]">
          <p className="text-[20px] leading-[1.5] text-[#fffffe] md:text-[28px] xl:w-[712px]">{t.quote}</p>
          <div className="flex flex-col gap-[10px]">
            <p className="text-[20px] leading-[1.5] font-medium whitespace-nowrap text-[#fffffe] md:text-[24px]">{t.name}</p>
            <p className="text-[16px] leading-[1.5] text-[#bebebe] md:text-[18px]">{t.role}</p>
          </div>
        </div>

        <SliderDots count={AVATARS.length} active={turn} onSelect={setTurn} className="mt-[32px] xl:hidden" />
        <div className="hidden xl:block">
          <CarouselArrows onPrev={() => step(-1)} onNext={() => step(1)} className="absolute left-[1019px] top-[399px]" />
        </div>
      </div>
    </section>
  )
}
