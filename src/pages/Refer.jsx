import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import DownloadApp from '../components/home/DownloadApp.jsx'
import arrowForward from '../assets/home/arrow-forward.svg'
import heroBg from '../assets/refer/hero-bg.webp'
import joinImg from '../assets/refer/join.webp'
import referImg from '../assets/refer/refer.webp'
import earnImg from '../assets/refer/earn.png'
import starJoin from '../assets/refer/star-join.svg'
import starRefer from '../assets/refer/star-refer.svg'
import starEarn from '../assets/refer/star-earn.svg'

// Each step card crops its illustration differently in the design.
const STEPS = [
  {
    title: 'Join',
    body: 'Sign up for PayyMe, then share your referral link with a friend.',
    bg: 'bg-[#fef1c7]',
    star: starJoin,
    img: joinImg,
    frame: 'left-[85px] top-0 h-[276px] w-[299px]',
    imgClass: 'left-[2.2%] top-0 h-[131.72%] w-[97.94%]',
  },
  {
    title: 'Refer',
    body: 'Your friend signs up using your link and completes the steps in the referral terms.',
    bg: 'bg-[#d3f8e2]',
    star: starRefer,
    img: referImg,
    frame: 'left-[29px] top-[28px] h-[205px] w-[327px]',
    imgClass: 'left-[-2.1%] top-[-15.19%] h-[133.92%] w-[104.23%]',
  },
  {
    title: 'Earn',
    body: 'Once the referral meets the programme conditions, the reward is paid as set out in the referral terms.',
    bg: 'bg-[#f3f4f6]',
    star: starEarn,
    img: earnImg,
    frame: 'left-[90px] top-[-3px] h-[228.688px] w-[298.988px]',
    imgClass: 'inset-0 size-full object-cover',
  },
]

function StepCard({ step }) {
  return (
    <div className={`relative h-[452px] overflow-hidden rounded-[15px] ${step.bg}`}>
      <div className={`absolute ${step.frame} overflow-hidden`}>
        <img alt="" src={step.img} className={`absolute max-w-none ${step.imgClass}`} />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-[4px] px-[29px] pt-[15px] pb-[40px]">
        <div className="flex items-center gap-[4px]">
          <img alt="" src={step.star} className="size-[24px]" />
          <h3 className="text-[24px] leading-[1.5] font-medium text-[#0a5b3e] uppercase">{step.title}</h3>
        </div>
        <p className="max-w-[327px] text-[18px] leading-[1.5] text-[#33353e]">{step.body}</p>
      </div>
    </div>
  )
}

export default function Refer() {
  return (
    <PageShell>
      <div className="mx-auto w-full max-w-[1200px] px-[16px] pt-[40px] xl:px-0 xl:pt-[56px]">
        <section className="grid gap-[23px] lg:grid-cols-[586px_590px] lg:items-start">
          <div className="rounded-[20px] border border-white/38 bg-[rgba(242,248,226,0.1)] p-[32px] md:p-[80px] lg:h-[659px]">
            <div className="flex max-w-[424px] flex-col gap-[64px] md:gap-[120px]">
              <div className="flex flex-col gap-[32px]">
                <div className="flex flex-col gap-[8px]">
                  <h1 className="text-[40px] leading-[1.5] font-semibold text-[#d3f8e2] md:text-[60px]">Refer a friend to PayyMe</h1>
                  <p className="text-[18px] leading-[1.5] text-[#fffffe]">
                    Invite a friend to PayyMe. Check the referral terms for the qualifying transfer, reward and eligibility requirements.
                  </p>
                </div>
                <Link
                  to="/#download"
                  className="flex h-[40px] w-fit items-center gap-[4px] rounded-full bg-brand-600 px-[24px] py-[10px] font-inter text-[14px] leading-[21px] font-medium text-white shadow-[0px_10px_15px_0px_rgba(20,236,9,0.08),0px_4px_6px_0px_rgba(9,236,35,0.12)] transition hover:brightness-110"
                >
                  Refer a friend
                  <img alt="" src={arrowForward} className="size-[20px]" />
                </Link>
              </div>
              <Link to="/legal#terms" className="text-[20px] leading-[1.5] text-brand-600 underline md:text-[24px]">
                Terms and conditions apply
              </Link>
            </div>
          </div>
          <div className="relative h-[360px] overflow-hidden rounded-[20px] border border-white/38 bg-white/10 lg:mt-[2px] lg:h-[594px]">
            <div className="absolute bottom-[-13px] left-[-30.78px] h-[402px] w-[655.2px]">
              <img alt="" src={heroBg} className="absolute left-[-6.16%] top-[-70.96%] h-[182.43%] w-[111.93%] max-w-none" />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mt-[48px] xl:mt-[49px]">
          <h2 className="text-center text-[36px] leading-[75px] font-semibold text-white md:text-[48px]">How referrals work</h2>
          <div className="mt-[24px] grid gap-[24px] md:grid-cols-3 xl:mt-[40px]">
            {STEPS.map((step) => (
              <StepCard key={step.title} step={step} />
            ))}
          </div>
        </section>
      </div>
      <div className="mt-[64px] xl:mt-[80px]">
        <DownloadApp title="Get the PayyMe app" id="get-app" />
      </div>
    </PageShell>
  )
}
