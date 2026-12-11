import StoreButtons from '../StoreButtons.jsx'
import googlePlay from '../../assets/home/download-google-play.png'
import appStore from '../../assets/home/download-app-store.png'
import shadow from '../../assets/home/download-shadow.png'
import phone5 from '../../assets/home/download-phone-5.webp'
import phone6 from '../../assets/home/download-phone-6.webp'
import phone7 from '../../assets/home/download-phone-7.webp'
import ringsLeft from '../../assets/home/download-rings-left.svg'
import ringsRight from '../../assets/home/download-rings-right.svg'
import swirl from '../../assets/home/download-swirl.svg'
import star7 from '../../assets/home/star-7.svg'
import star6 from '../../assets/home/star-6.svg'

// Positions below are box centres taken from the 1202×575 design frame.
function Shadow({ x, y, angle }) {
  return (
    <div
      className="absolute h-[458.266px] w-[252.578px] overflow-hidden mix-blend-multiply"
      style={{ left: x, top: y, transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
    >
      <img alt="" src={shadow} className="absolute left-[-0.26%] top-[31.99%] size-full max-w-none" />
    </div>
  )
}

// The screenshots' white screens and saturated cards glare on the dark panel,
// so they're dimmed and muted a little to sit in it.
function Phone({ src, x, y, w, h, angle }) {
  return (
    <img
      alt=""
      src={src}
      className="pointer-events-none absolute max-w-none object-cover brightness-[0.82] saturate-[0.75]"
      style={{ left: x, top: y, width: w, height: h, transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
    />
  )
}

function Star({ src, x, y, size, box, angle }) {
  return (
    <div className="absolute flex items-center justify-center" style={{ left: x, top: y, width: box, height: box, transform: 'translateX(-50%)' }}>
      <div className="relative flex-none" style={{ width: size, height: size, transform: `rotate(${angle}deg)` }}>
        <div className="absolute inset-[0_2.45%_9.55%_2.45%]">
          <img alt="" src={src} className="block size-full max-w-none" />
        </div>
      </div>
    </div>
  )
}

// The three phones and their shadows, laid out in the 1202×575 desktop frame.
function PhoneFan() {
  return (
    <>
      <Phone src={phone6} x={1094.2} y={270.4} w={309.401} h={391.493} angle={-8.92} />
      <Shadow x={1102.2} y={273} angle={18.11} />
      <Phone src={phone7} x={955.5} y={273.5} w={299.812} h={379.359} angle={-5.21} />
      <Shadow x={999.8} y={267.6} angle={27.89} />
      <Phone src={phone5} x={799.5} y={276.2} w={305.06} h={386} angle={-3.73} />
    </>
  )
}

// Phones and tablets, from the mobile design: the same fan at 62% size under the
// buttons, over a faint warm glow and three faint rings, running off the right edge.
const MOBILE_SCALE = 0.6245
const FAN_ORIGIN = { x: 634.77, y: 73.48 } // top-left of the fan in the desktop frame

function MobilePhones() {
  return (
    <div className="pointer-events-none relative -mx-[16px] mt-[24px] h-[320px] xl:hidden">
      <div className="absolute -top-[110px] left-[4%] h-[470px] w-[100%] rounded-full bg-[radial-gradient(closest-side,#fff0b0,#ffc27a_45%,#ff8a5c_72%,transparent)] opacity-12 blur-[32px]" />
      <div className="absolute inset-0 overflow-hidden">
        {[0, 17.27, 34.54].map((d) => (
          <div
            key={d}
            className="absolute size-[351px] rounded-full border-[0.54px] border-white/25"
            style={{ left: 16 + 67.6 + d, top: -35.25 + d * 0.98 }}
          />
        ))}
        <div
          className="absolute left-0 top-0 h-[575px] w-[1202px] origin-top-left"
          style={{ transform: `translate(${16 - FAN_ORIGIN.x * MOBILE_SCALE}px, ${-FAN_ORIGIN.y * MOBILE_SCALE}px) scale(${MOBILE_SCALE})` }}
        >
          <PhoneFan />
        </div>
      </div>
    </div>
  )
}

export default function DownloadApp({ title = 'Download the PayyMe app', id = 'download' }) {
  return (
    <section id={id} className="mx-auto w-full max-w-[1202px] px-[16px] xl:px-0">
      <div className="relative pt-[32px] xl:h-[575px] xl:overflow-hidden xl:rounded-[15px] xl:border xl:border-white/33 xl:bg-[#1a1a1a] xl:p-0">
        <div className="hidden xl:block">
          <Shadow x={889.3} y={292} angle={18.11} />
          <img alt="" src={ringsLeft} className="absolute left-[calc(50%-514.26px)] top-[229px] size-[719.488px] max-w-none -translate-x-1/2" />
          <img alt="" src={ringsRight} className="absolute left-[calc(50%+543.74px)] top-[-214px] size-[719.488px] max-w-none -translate-x-1/2" />
          <div className="absolute left-[calc(50%+375.08px)] top-[136px] flex h-[367.508px] w-[378.154px] -translate-x-1/2 items-center justify-center">
            <div className="flex-none -scale-y-100 rotate-[39.87deg]">
              <div className="relative h-[222.591px] w-[306.792px]">
                <div className="absolute inset-[-85.88%_-62.31%]">
                  <img alt="" src={swirl} className="block size-full max-w-none" />
                </div>
              </div>
            </div>
          </div>
          <Star src={star7} x="calc(50% + 179px)" y={42.42} box={81.166} size={64} angle={18.74} />
          <Star src={star6} x="calc(50% - 100.06px)" y={375} box={67.882} size={48} angle={45} />
        </div>

        <div className="relative z-10 flex flex-col gap-[20px] xl:absolute xl:left-[48px] xl:top-1/2 xl:-translate-y-1/2 xl:gap-[40px]">
          <div className="flex flex-col gap-[20px] text-white xl:gap-[8px] xl:capitalize">
            <h2 className="text-[30px] leading-[1.23] font-bold md:text-[48px] xl:min-w-[633px] xl:leading-[1.5] xl:font-semibold xl:whitespace-nowrap">{title}</h2>
            <p className="text-[16px] leading-[1.56] capitalize text-[#e5e7eb] md:text-[18px] xl:text-white">
              Download PayyMe to send money, request a payment or pay a bill.
            </p>
          </div>
          <StoreButtons
            googlePlay={googlePlay}
            appStore={appStore}
            className="flex-wrap gap-[24px] xl:gap-[7px]"
            buttonClassName="h-[42.3px] w-[148px] xl:h-[50px] xl:w-[175px]"
          />
        </div>

        <MobilePhones />

        <div className="hidden xl:block">
          <PhoneFan />
        </div>
      </div>
    </section>
  )
}
