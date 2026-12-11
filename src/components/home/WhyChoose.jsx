import ring from '../../assets/home/why-ring.svg'
import phone from '../../assets/home/why-phone.webp'

const REASONS = [
  {
    title: 'Control',
    body: 'You decide when your money moves. Review every payment request and choose to approve or decline before your money leaves your account.',
  },
  {
    title: 'Security',
    body: 'Bank-grade security, biometric verification, multi-layer authentication and 24/7 fraud monitoring to keep your money and personal information secure.',
  },
  {
    title: 'Speed',
    body: 'Real-time payment processing gets your money where it needs to be in seconds. Make payments quickly and seamlessly, without unnecessary delays.',
  },
  {
    title: 'Convenience',
    body: 'Manage everyday payments, transfers, bills and payment requests, all from one mobile app.',
  },
]

// Three offset copies of the same ring sit behind the phone.
const RING_OFFSETS = [
  'left-[calc(50%+413.52px)] top-[calc(50%+11.44px)]',
  'left-[calc(50%+480.5px)] top-[calc(50%-1px)]',
  'left-[calc(50%+547.48px)] top-[calc(50%-13.44px)]',
]

export default function WhyChoose() {
  return (
    <section className="w-full bg-[#0d0d0d]">
      <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden px-[16px] py-[72px] xl:h-[959px] xl:px-[119px] xl:pb-0 xl:pt-[111px]">
        <div className="hidden xl:block">
          {RING_OFFSETS.map((pos) => (
            <div key={pos} className={`absolute flex h-[913.987px] w-[712.757px] -translate-x-1/2 -translate-y-1/2 items-center justify-center ${pos}`}>
              <div className="flex-none rotate-[-10.52deg]">
                <img alt="" src={ring} className="block h-[823.361px] w-[571.988px] max-w-none opacity-11" />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute left-[1119.4px] top-[-140px] size-[384px] rounded-full bg-brand opacity-30 blur-[120px]" />
        <div className="absolute left-[-49px] top-[715px] size-[256px] rounded-full bg-[#fde598] opacity-30 blur-[120px]" />

        <h2 className="relative text-[30px] leading-[1.5] font-bold text-white md:pt-[12px] md:text-[48px] md:font-semibold">
          Why Choose <span className="text-brand">PayyMe?</span>
        </h2>

        {/* Phones and tablets: the app screen sits between the heading and the cards. */}
        <div className="relative mx-auto mt-[24px] h-[290px] w-[173.5px] overflow-hidden xl:hidden">
          <img alt="" src={phone} className="absolute left-[-17.87%] top-[-12.2%] h-[139.34%] w-[130.06%] max-w-none" />
        </div>

        <div className="relative mt-[32px] grid gap-[24px] sm:grid-cols-2 xl:mt-[56px] xl:grid-cols-[332px_330px] xl:gap-x-[29px]">
          {REASONS.map((r, i) => (
            <div
              key={r.title}
              className="flex flex-col items-start rounded-[16.815px] border-[0.841px] border-white/10 bg-white/5 p-[25.222px] xl:min-h-[289px]"
            >
              <p className="text-[31.528px] leading-[37.834px] font-bold text-brand">{String(i + 1).padStart(2, '0')}.</p>
              <h3 className="pt-[16.815px] text-[18.917px] leading-[29.426px] font-bold text-white">{r.title}</h3>
              <p className="pt-[8.407px] text-[16px] leading-[1.45] text-white/80 md:max-w-[282px] md:text-[16.815px] md:leading-[23.909px] md:text-white/50">{r.body}</p>
              <div className="hidden pt-[16.815px] md:block">
                <div className="h-[2.102px] w-[33.63px] bg-brand" />
              </div>
            </div>
          ))}
        </div>

        <div className="absolute left-[876px] top-[119px] hidden h-[764.417px] w-[457.102px] overflow-hidden xl:block">
          <img alt="" src={phone} className="absolute left-[-17.87%] top-[-12.2%] h-[139.34%] w-[130.06%] max-w-none" />
        </div>
      </div>
    </section>
  )
}
