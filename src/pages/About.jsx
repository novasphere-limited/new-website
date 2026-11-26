import { useRef, useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import useAutoAdvance, { scrollTrackForward } from '../hooks/useAutoAdvance.js'
import story1 from '../assets/about/story-1.png'
import story2 from '../assets/about/story-2.png'
import story3 from '../assets/about/story-3.png'
import story4 from '../assets/about/story-4.png'
import mission from '../assets/about/mission.png'
import missionUnderline from '../assets/about/mission-underline.svg'

const STORY = [
  { text: 'Financial technology is evolving quickly, but financial freedom should not depend on how well someone understands technology.' },
  { text: 'PayyMe exists to close that gap.', strong: true },
  { text: 'We build simple, accessible financial services that empower everyone to send, receive, and manage money confidently.' },
  { text: 'Because technology should not be a barrier to financial participation. It should be the bridge.' },
  { text: 'At PayyMe, we blend innovation and inclusion to create intuitive, trustworthy financial experiences for real people.' },
]

// Dark and cream cards alternate in a checkerboard, as in the design.
const VALUES = [
  { icon: '🤝', title: 'Inclusion First', body: 'Every product decision starts with a question: does this work for the person with slow internet in a rural area?', light: false },
  { icon: '🔐', title: 'Security Always', body: 'Bank-grade encryption, biometric auth, and 24/7 fraud monitoring. Your money is safer here than anywhere else.', light: true },
  { icon: '⚡', title: 'Speed & Reliability', body: 'Payments should land in seconds, every time. We obsess over uptime and latency so you never have to.', light: true },
  { icon: '🌍', title: 'Built for Africa', body: 'Designed from the ground up for African economies, currencies, and cultural contexts. Not adapted — native.', light: false },
]

const STORY_PHOTOS = [story1, story2, story3, story4]

// Phones and tablets: the story photos one at a time, full width, sliding on their own.
function StorySlider() {
  const track = useRef(null)
  const [active, setActive] = useState(0)
  const auto = useAutoAdvance(() => scrollTrackForward(track.current, track.current?.clientWidth ?? 0), 4000)

  const onScroll = () => {
    const el = track.current
    if (el) setActive(Math.round(el.scrollLeft / el.clientWidth))
  }
  const goTo = (i) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' })

  return (
    <div className="lg:hidden" {...auto}>
      <div ref={track} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-[16px]">
        {STORY_PHOTOS.map((src) => (
          <img key={src} alt="" src={src} className="h-[280px] w-full shrink-0 snap-start object-cover sm:h-[380px]" />
        ))}
      </div>
      <div className="mt-[14px] flex justify-center gap-[8px]">
        {STORY_PHOTOS.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-[8px] cursor-pointer rounded-full transition-all ${i === active ? 'w-[24px] bg-brand' : 'w-[8px] bg-white/30'}`}
          />
        ))}
      </div>
    </div>
  )
}

function Photo({ src, className, imgClassName = 'absolute inset-0 size-full object-cover' }) {
  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <img alt="" src={src} className={`max-w-none ${imgClassName}`} />
    </div>
  )
}

export default function About() {
  return (
    <PageShell>
      <div className="mx-auto w-full max-w-[1200px] px-[16px] pt-[48px] xl:px-0 xl:pt-[104px]">
        <section className="mx-auto flex max-w-[1184px] flex-col items-center rounded-[20px] bg-[#f8f7e2] px-[20px] py-[72px] text-center md:px-[80px] md:py-[130px]">
          <p className="text-[11px] leading-[16.5px] tracking-[1.65px] text-[#09734d] uppercase">About PayyMe</p>
          <h1 className="mt-[8px] max-w-[970px] text-[36px] leading-[1.2] font-black text-[#293443] md:text-[60px] md:leading-[83px]">
            Payment tools for individuals and businesses
          </h1>
          <p className="mt-[8px] max-w-[938px] text-[16px] leading-[1.7] text-[#757575] md:text-[18px] md:leading-[32.5px]">
            We started PayyMe because we saw something broken: payment technology that excluded the very people who needed it most. We are here
            to fix that.
          </p>
        </section>

        <div id="story" className="mt-[48px] border-b-[0.8px] border-[rgba(232,232,240,0.6)] md:mt-[61px]">
          <span className="inline-flex h-[53.6px] items-center border-b-[1.6px] border-brand px-[24px] text-[14px] leading-[20px] font-semibold text-brand">
            Our Story
          </span>
        </div>

        <section className="mt-[40px] flex flex-col gap-[24px] md:mt-[56px] lg:flex-row">
          <StorySlider />
          <div className="hidden flex-col gap-[24px] lg:flex lg:w-[587.975px] lg:shrink-0">
            <div className="flex gap-[19px]">
              <Photo src={story1} className="h-[193.837px] flex-1 rounded-[15.433px]" />
              <Photo src={story2} className="h-[193.837px] flex-1 rounded-[15.433px]" />
            </div>
            <div className="flex">
              <Photo
                src={story3}
                className="h-[298.96px] flex-1 rounded-l-[15px] border-y-[0.9px] border-l-[0.9px] border-white/20"
                imgClassName="absolute left-0 top-[-4.78%] h-[140.88%] w-full"
              />
              <Photo
                src={story4}
                className="h-[298.96px] flex-1 rounded-r-[15px] border-y-[0.9px] border-r-[0.9px] border-white/20"
                imgClassName="absolute left-[-16.33%] top-[-0.06%] h-[100.12%] w-[154.76%]"
              />
            </div>
          </div>
          <div className="flex flex-col gap-[10px] lg:w-[585px]">
            <h2 className="text-[36px] leading-[54px] font-semibold text-white md:text-[48px]">Our Story</h2>
            <p className="text-[20px] leading-[30px] font-medium text-[#dbdbdb] uppercase md:text-[24px]">Why we built PayyMe</p>
            {STORY.map((p) => (
              <p key={p.text} className={`pt-[20px] text-[18px] leading-[30px] ${p.strong ? 'font-medium text-[#d3f8e2]' : 'text-[#dbdbdb]'}`}>
                {p.text}
              </p>
            ))}
          </div>
        </section>

        <section id="mission" className="mt-[64px] flex flex-col gap-[24px] md:mt-[88px] lg:flex-row">
          <div className="relative h-[260px] overflow-hidden rounded-[20px] md:h-[387px] lg:w-[588px] lg:shrink-0">
            <img alt="" src={mission} className="absolute left-0 top-[-24.52%] h-[134.72%] w-[103.32%] max-w-none" />
          </div>
          <div className="relative flex flex-1 flex-col items-center gap-[8px] rounded-[20px] bg-[#f8f7e2] px-[24px] pt-[48px] pb-[64px] md:px-[48px] md:pb-[97px]">
            <h2 className="text-[36px] leading-[1.5] font-medium text-[#043623] md:text-[48px]">Our Mission</h2>
            <img alt="" src={missionUnderline} className="h-[11.5px] w-[40.5px]" />
            <p className="max-w-[490px] text-[16px] leading-[1.5] text-[#293443] md:text-[18px]">
              To revolutionize payments through inclusion and innovation. We believe that everyone deserves to be included in the fintech
              ecosystem, regardless of location or access to technology. To do this, we’re committed to breaking down payment barriers and creating
              possibilities for total financial inclusivity using a text-based approach.
            </p>
          </div>
        </section>

        <section id="values" className="mt-[64px] rounded-[16.815px] border-[0.841px] border-white/10 bg-white/5 px-[20px] py-[24px] md:mt-[88px] md:px-[37px]">
          <p className="text-[12px] leading-[16px] font-bold tracking-[1.2px] text-brand uppercase">What We Believe</p>
          <h2 className="pt-[12px] text-[32px] leading-[40px] font-semibold text-[#fffffe] md:text-[40px]">Our Core Values</h2>
          <div className="mt-[48px] grid gap-[24px] md:grid-cols-2">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className={`flex flex-col gap-[16px] ${
                  v.light
                    ? 'rounded-[24px] border-[0.8px] border-[#e8e8f0] bg-[#f8f7e2] p-[32px]'
                    : 'rounded-[16.815px] border-[0.841px] border-white/10 bg-white/5 p-[25.222px]'
                }`}
              >
                <p className="text-[36px] leading-[40px]">{v.icon}</p>
                <h3 className={`text-[24px] leading-[32px] font-bold ${v.light ? 'text-[#0b1c30]' : 'text-white'}`}>{v.title}</h3>
                <p className={`max-w-[482px] text-[16px] leading-[26px] ${v.light ? 'text-[rgba(11,28,48,0.55)]' : 'text-white/55'}`}>{v.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  )
}
