import { useRef, useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import SliderDots from '../components/SliderDots.jsx'
import useAutoAdvance, { scrollTrackForward } from '../hooks/useAutoAdvance.js'
import story1 from '../assets/about/story-1.webp'
import story2 from '../assets/about/story-2.webp'
import story3 from '../assets/about/story-3.webp'
import story4 from '../assets/about/story-4.webp'
import mission from '../assets/about/mission.webp'
import missionUnderline from '../assets/about/mission-underline.svg'

const INTRO =
  'Payments are getting faster. Digital adoption is growing every day. But as the world continues to innovate around payments, one important question is often overlooked, where does consent fit in?'

// The rest of the story. `quote` renders as a pull-quote, `strong` as a highlighted line.
const STORY = [
  {
    text: "Every day, we add our cards to online platforms to try a new feature, pay for a tool once, or subscribe to a service like Netflix because we can afford it that month. Sometimes, we forget to cancel the subscription, remove our cards or revoke the merchant's authorization to charge us.",
  },
  { text: 'Before long, a payment we once agreed to becomes a payment we no longer want.' },
  { text: 'Consent once is not Consent forever.', quote: true },
  {
    text: 'Beyond subscriptions, we make payments trusting that we will receive exactly what we paid for. Yet, that trust is not always protected. From paying for goods and services that never arrive to dealing with fraudulent transactions, unexpected deductions and limited control over how money leaves an account, the payment experience can leave people vulnerable.',
  },
  { text: 'We believe there should be a better way.', strong: true },
  {
    text: 'PayyMe was born from a simple idea: people should have greater control over how money leaves their accounts and how they receive payments.',
  },
  {
    text: 'Sometimes, the best way forward is to bring back something we should never have lost: asking for permission. We do it the old-fashioned way. We ask for consent, without compromising on speed, convenience or technology.',
  },
  {
    text: 'We set out to build a payment system that puts people back in control, making every transaction more transparent, deliberate and secure. With PayyMe, payments are built around consent. Before approving a transaction, you should be able to understand who you are paying, how much you are paying and what the payment is for.',
  },
  { text: 'We believe paying should be a decision, not a leap of faith.', strong: true },
  {
    text: 'We are building a payment experience that makes transactions simpler, safer and more accountable for individuals and businesses alike.',
  },
  { text: 'Our journey is driven by one belief: trust should be built into the payment process, not left to chance.', strong: true },
]

const MISSION_STATEMENT =
  'To make payments safer, simpler and more transparent by giving people the only options that allow them to take control of every transaction.'

const MISSION = [
  'We are on a mission to create a payment system where individuals and businesses can transact with confidence, knowing that every payment is guided by transparency, security and consent.',
  'We want to make financial transactions less stressful and more dependable, giving people the freedom to pay with confidence and businesses the opportunity to build stronger relationships with their customers.',
]

// Dark and cream cards alternate in a checkerboard, as in the design; the fifth spans both columns.
const VALUES = [
  {
    icon: '✅',
    title: 'Consent',
    tagline: 'Your money. Your decision.',
    body: 'We believe every payment should be intentional. People deserve to understand and approve the transactions they make, with meaningful control over when and how their money is spent.',
    light: false,
  },
  {
    icon: '🤝',
    title: 'Trust',
    tagline: 'Trust is earned, not assumed.',
    body: 'We are building a system that encourages accountability between buyers and sellers. Through greater transaction transparency and safeguards, we want to make trust an integral part of everyday payments.',
    light: true,
  },
  {
    icon: '🔐',
    title: 'Security',
    tagline: 'Your financial safety matters.',
    body: 'We are committed to building with security at the forefront, protecting transactions and continuously improving the safeguards that help people use PayyMe with confidence.',
    light: true,
  },
  {
    icon: '✨',
    title: 'Simplicity',
    tagline: 'Payments should not be complicated.',
    body: 'We believe financial technology should make life easier, not introduce unnecessary complexity. We strive to create straightforward experiences that anyone can understand and use.',
    light: false,
  },
  {
    icon: '🔍',
    title: 'Transparency',
    tagline: 'No surprises. No unnecessary uncertainty.',
    body: 'We believe people should have clarity about their payments, including the amount, recipient and purpose of every transaction. Clear information creates better decisions and stronger relationships.',
    light: true,
    wide: true,
  },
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
      <SliderDots count={STORY_PHOTOS.length} active={active} onSelect={goTo} className="mt-[14px]" />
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

function StoryParagraph({ text, quote, strong }) {
  if (quote) {
    return (
      <blockquote className="my-[12px] border-l-[3px] border-brand py-[4px] pl-[20px] text-[24px] leading-[34px] font-semibold text-[#d3f8e2] md:text-[28px] md:leading-[40px]">
        {text}
      </blockquote>
    )
  }
  return <p className={`text-[18px] leading-[30px] ${strong ? 'font-medium text-[#d3f8e2]' : 'text-[#dbdbdb]'}`}>{text}</p>
}

export default function About() {
  return (
    <PageShell>
      <div className="mx-auto w-full max-w-[1200px] px-[16px] pt-[48px] xl:px-0 xl:pt-[104px]">
        <section className="mx-auto flex max-w-[1184px] flex-col items-center rounded-[20px] bg-[#f8f7e2] px-[20px] py-[72px] text-center md:px-[80px] md:py-[130px]">
          <p className="text-[11px] leading-[16.5px] tracking-[1.65px] text-[#09734d] uppercase">Our Story</p>
          <h1 className="mt-[8px] max-w-[970px] text-[36px] leading-[1.2] font-black text-[#293443] md:text-[60px] md:leading-[83px]">About PayyMe</h1>
          <p className="mt-[8px] max-w-[938px] text-[16px] leading-[1.7] text-[#757575] md:text-[18px] md:leading-[32.5px]">{INTRO}</p>
        </section>

        <div id="story" className="mt-[48px] border-b-[0.8px] border-[rgba(232,232,240,0.6)] md:mt-[61px]">
          <span className="inline-flex h-[53.6px] items-center border-b-[1.6px] border-brand px-[24px] text-[14px] leading-[20px] font-semibold text-brand">
            Our Story
          </span>
        </div>

        <section className="mt-[40px] flex flex-col gap-[24px] md:mt-[56px] lg:flex-row lg:items-start">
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
          <div className="flex flex-col gap-[20px] lg:w-[585px]">
            <h2 className="text-[36px] leading-[54px] font-semibold text-white md:text-[48px]">Our Story</h2>
            {STORY.map((p) => (
              <StoryParagraph key={p.text} {...p} />
            ))}
          </div>
        </section>

        <section id="mission" className="mt-[64px] flex flex-col gap-[24px] md:mt-[88px] lg:flex-row">
          <div className="relative h-[260px] overflow-hidden rounded-[20px] md:h-[387px] lg:h-auto lg:min-h-[387px] lg:w-[588px] lg:shrink-0">
            <img alt="" src={mission} className="absolute inset-0 size-full max-w-none object-cover" />
          </div>
          <div className="relative flex flex-1 flex-col items-center gap-[8px] rounded-[20px] bg-[#f8f7e2] px-[24px] pt-[48px] pb-[64px] md:px-[48px] md:pb-[72px]">
            <h2 className="text-[36px] leading-[1.5] font-medium text-[#043623] md:text-[48px]">Our Mission</h2>
            <img alt="" src={missionUnderline} className="h-[11.5px] w-[40.5px]" />
            <div className="mt-[8px] flex max-w-[490px] flex-col gap-[16px]">
              <p className="text-[18px] leading-[1.5] font-semibold text-[#043623] md:text-[20px]">{MISSION_STATEMENT}</p>
              {MISSION.map((text) => (
                <p key={text} className="text-[16px] leading-[1.5] text-[#293443] md:text-[18px]">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="values" className="mt-[64px] rounded-[16.815px] border-[0.841px] border-white/10 bg-white/5 px-[20px] py-[24px] md:mt-[88px] md:px-[37px] md:pb-[37px]">
          <h2 className="pt-[12px] text-[32px] leading-[40px] font-semibold text-[#fffffe] md:text-[40px]">Our Core Values</h2>
          <div className="mt-[48px] grid gap-[24px] md:grid-cols-2">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className={`flex flex-col gap-[16px] ${v.wide ? 'md:col-span-2' : ''} ${
                  v.light
                    ? 'rounded-[24px] border-[0.8px] border-[#e8e8f0] bg-[#f8f7e2] p-[32px]'
                    : 'rounded-[16.815px] border-[0.841px] border-white/10 bg-white/5 p-[25.222px]'
                }`}
              >
                <p className="text-[36px] leading-[40px]">{v.icon}</p>
                <div className="flex flex-col gap-[4px]">
                  <h3 className={`text-[24px] leading-[32px] font-bold ${v.light ? 'text-[#0b1c30]' : 'text-white'}`}>{v.title}</h3>
                  <p className={`text-[16px] leading-[24px] font-semibold ${v.light ? 'text-[#09734d]' : 'text-brand'}`}>{v.tagline}</p>
                </div>
                <p className={`text-[16px] leading-[26px] ${v.wide ? 'max-w-[760px]' : 'max-w-[482px]'} ${v.light ? 'text-[rgba(11,28,48,0.55)]' : 'text-white/55'}`}>
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-[64px] text-center text-[28px] leading-[1.3] font-semibold text-white md:mt-[88px] md:text-[40px]">
          PayyMe. <span className="text-brand">Pay with confidence.</span>
        </p>
      </div>
    </PageShell>
  )
}
