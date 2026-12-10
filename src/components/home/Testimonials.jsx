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
import cardMobile from '../../assets/home/testimonial-card-mobile.svg'
import glowMobile from '../../assets/home/testimonial-glow-mobile.svg'
import orbitsMobile from '../../assets/home/testimonial-orbits-mobile.svg'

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

// The same spots on the mobile card, measured from the centre of its portrait box.
const MOBILE_SPOTS = [
  { x: -0.37, y: 2.38, size: 92.84 },
  { x: 64.83, y: -72.53, size: 46.09 },
  { x: 78.95, y: 72.53, size: 46.09 },
  { x: -69.97, y: 60.98, size: 46.09 },
  { x: -78.95, y: -72.53, size: 46.09 },
]

function Faces({ spots, turn }) {
  return AVATARS.map((src, i) => {
    const spot = spots[(i - turn + AVATARS.length * 100) % AVATARS.length]
    const centre = spot === spots[0]
    return (
      <div
        key={src}
        className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-[900ms] ease-in-out motion-reduce:transition-none ${centre ? 'z-10' : 'z-0'}`}
        style={{ left: `calc(50% + ${spot.x}px)`, top: `calc(50% + ${spot.y}px)`, width: spot.size, height: spot.size }}
      >
        <img alt="" src={src} className="block size-full max-w-none" />
      </div>
    )
  })
}

// Below xl the quote sits in its own card, with a smaller cluster in a
// 302×190 box at the top and the orbit rings spilling past it.
function MobileCluster({ turn }) {
  return (
    <>
      <img
        alt=""
        src={orbitsMobile}
        className="pointer-events-none absolute left-[calc(50%+4.86px)] top-[123.37px] size-[322.27px] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
      <div className="pointer-events-none relative h-[190px] w-[302px] shrink-0 overflow-hidden">
        <img
          alt=""
          src={glowMobile}
          className="absolute left-[calc(50%+0.53px)] top-[calc(50%+3.62px)] h-[201.26px] w-[209.26px] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
        <Faces spots={MOBILE_SPOTS} turn={turn} />
        <img
          alt=""
          src={quoteBadge}
          className="absolute z-20 left-[calc(50%+44.92px)] top-[calc(50%+2.62px)] size-[34.26px] -translate-x-1/2 -translate-y-1/2"
        />
        <img
          alt=""
          src={quoteMark}
          className="absolute z-20 left-[calc(50%+44.92px)] top-[calc(50%+1.9px)] h-[11.58px] w-[14.96px] -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    </>
  )
}

// The desktop cluster is drawn on a stage the size of the desktop card.
function AvatarCluster({ turn }) {
  return (
    <div className="pointer-events-none hidden xl:block">
      <div className="absolute left-0 top-0 h-[477px] w-[1203px]">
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
  
        <Faces spots={SPOTS} turn={turn} />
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
    <section id="reviews" className="mx-auto flex w-full max-w-[1203px] flex-col items-center px-[16px] md:gap-[8px] xl:px-0">
      <h2 className="max-w-[1124px] text-center text-[28px] leading-[37px] font-bold text-[#d4d5d7] md:text-[48px] md:leading-[1.5] md:font-medium md:tracking-[-0.5px]">
        What customers say about <span className="text-brand">PayyMe.</span>
      </h2>
      <div className="flex h-[31px] w-[14px] items-center justify-center md:h-[95px] md:w-[22px]">
        <img alt="" src={divider} className="h-[15px] w-[64.7px] max-w-none -rotate-90 md:h-[22px] md:w-[95px]" />
      </div>

      <div {...auto} className="relative w-full xl:h-[477.007px]">
        <img alt="" src={cardOutline} className="absolute left-[7px] top-[18px] hidden h-[443px] w-[1196px] max-w-none xl:block" />
        <AvatarCluster turn={turn} />

        <div className="relative mx-auto mt-[30px] flex max-w-[356px] flex-col items-center gap-[32px] overflow-hidden rounded-[18px] px-[16px] py-[24px] md:mt-0 md:max-w-[480px] xl:static xl:m-0 xl:block xl:max-w-none xl:overflow-visible xl:rounded-none xl:p-0">
          <img alt="" src={cardMobile} className="pointer-events-none absolute inset-0 size-full max-w-none xl:hidden" />
          <div className="contents xl:hidden">
            <MobileCluster turn={turn} />
          </div>
          <div className="relative flex w-full flex-col gap-[24px] xl:absolute xl:left-[446px] xl:top-[96px] xl:w-auto xl:gap-[86px]">
            <p className="text-[20px] leading-[30px] text-[#fffffe] md:text-[24px] md:leading-[1.5] xl:w-[712px] xl:text-[28px]">{t.quote}</p>
            <div className="flex flex-col gap-[5px] xl:gap-[10px]">
              <p className="text-[16px] leading-[24px] font-medium text-[#fffffe] xl:text-[24px] xl:leading-[1.5] xl:whitespace-nowrap">{t.name}</p>
              <p className="text-[13px] leading-[20px] text-gray-200 xl:text-[18px] xl:leading-[1.5] xl:text-[#bebebe]">{t.role}</p>
            </div>
          </div>
        </div>

        <CarouselArrows onPrev={() => step(-1)} onNext={() => step(1)} className="mx-auto mt-[28px] max-w-[356px] justify-end md:max-w-[480px] xl:hidden" />
        <div className="hidden xl:block">
          <SliderDots count={AVATARS.length} active={turn} onSelect={setTurn} className="absolute left-[446px] top-[420px]" />
        </div>
      </div>
    </section>
  )
}
