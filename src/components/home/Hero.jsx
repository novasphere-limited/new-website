import StoreButtons from '../StoreButtons.jsx'
import dot from '../../assets/home/dot.svg'
import googlePlay from '../../assets/home/google-play.png'
import appStore from '../../assets/home/app-store.png'
import phone1 from '../../assets/home/hero-phone-1.webp'
import phone2 from '../../assets/home/hero-phone-2.webp'
import phone3 from '../../assets/home/hero-phone-3.webp'
import phoneShadow from '../../assets/home/phone-shadow.png'
import qrCode from '../../assets/home/qr-code.png'
import qrLogo from '../../assets/home/qr-logo.png'

const TAGS = ['simple', 'safe', 'consent']

function PhoneShadow({ className }) {
  return (
    <div className={`col-1 row-1 flex h-[494.03px] w-[325.608px] items-center justify-center mix-blend-multiply ${className}`}>
      <div className="flex-none rotate-[9.62deg]">
        <div className="relative h-[458.266px] w-[252.578px] overflow-hidden">
          <img alt="" src={phoneShadow} className="absolute left-[-0.26%] top-[31.99%] size-full max-w-none" />
        </div>
      </div>
    </div>
  )
}

function HeroPhones() {
  return (
    <div className="inline-grid shrink-0 grid-cols-[max-content] grid-rows-[max-content] place-items-start leading-[0]">
      <div className="relative col-1 row-1 ml-[288.77px] mt-0 h-[483.677px] w-[289.227px] overflow-hidden">
        <img alt="" src={phone3} className="absolute left-[-17.87%] top-[-12.2%] h-[139.34%] w-[130.06%] max-w-none" />
      </div>
      <PhoneShadow className="ml-[305px] mt-[30px]" />
      <div className="relative col-1 row-1 ml-[168px] mt-[27.81px] h-[483.677px] w-[289.227px] overflow-hidden shadow-[0px_16px_40px_-8px_rgba(88,92,95,0.16)]">
        <img alt="" src={phone1} className="absolute left-[3.33%] top-0 h-full w-[93.34%] max-w-none" />
      </div>
      <PhoneShadow className="ml-[118.8px] mt-[9.88px]" />
      <div className="relative col-1 row-1 ml-0 mt-[46.81px] h-[483.677px] w-[289.227px] overflow-hidden shadow-[0px_16px_40px_-8px_rgba(88,92,95,0.16)]">
        <img alt="" src={phone2} className="absolute left-[3.33%] top-0 h-full w-[93.34%] max-w-none" />
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-[16px] pb-[64px] xl:h-[725px] xl:px-0 xl:pb-0">
      <div className="flex flex-col items-center gap-[48px] pt-[48px] xl:ml-[120px] xl:flex-row xl:gap-[4px] xl:pt-[90px]">
        <div className="flex w-full max-w-[709px] flex-col items-start gap-[32px]">
          <div className="flex flex-wrap items-center gap-[16px]">
            {TAGS.map((tag) => (
              <div key={tag} className="flex items-center gap-[8px]">
                <img alt="" src={dot} className="size-[7.708px]" />
                <p className="text-[16px] leading-[16px] tracking-[1.2px] uppercase text-brand md:text-[18px]">{tag}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-[8px]">
            <h1 className="text-[40px] leading-[1.25] font-bold text-brand-50 md:text-[52px] md:leading-[1.5] md:font-semibold xl:text-[60px]">
              Get More Control over payments with <span className="text-brand-500">PayyMe</span>
            </h1>
            <p className="max-w-[687px] text-[16px] leading-[1.5] capitalize text-gray-200 md:text-[18px]">
              Pay, Send and receive money,&nbsp; Request and Approve, pay bills or Transact with Escrow.
            </p>
          </div>
          <StoreButtons
            googlePlay={googlePlay}
            appStore={appStore}
            className="w-full flex-nowrap gap-[12px] sm:w-auto sm:gap-[7px]"
            buttonClassName="h-[49px] flex-1 sm:h-[50px] sm:w-[175px] sm:flex-none"
          />
        </div>

        <div className="-mt-[16px] -mb-[238px] origin-top scale-[0.55] sm:mt-0 sm:-mb-[132px] sm:scale-[0.75] md:-mb-[53px] md:scale-90 xl:mb-0 xl:scale-100">
          <HeroPhones />
        </div>
      </div>

      <a
        href="/#download"
        className="absolute right-[20px] top-[484px] hidden h-[163.425px] w-[136px] flex-col items-center rounded-[12px] bg-white pt-[12.8px] xl:flex"
        aria-label="Get the app"
      >
        <span className="relative size-[102.4px]">
          <img alt="" src={qrCode} className="size-full" />
          <img alt="" src={qrLogo} className="absolute left-[38.2px] top-[40.2px] h-[22.78px] w-[26.339px] object-bottom" />
        </span>
        <span className="mt-[10px] font-inter text-[15px] leading-[21.429px] font-medium tracking-[0.2625px] text-[#1b1b1b]">Get the app</span>
      </a>
    </section>
  )
}
