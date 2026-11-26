import StoreButtons from '../StoreButtons.jsx'
import googlePlay from '../../assets/home/download-google-play.png'
import appStore from '../../assets/home/download-app-store.png'
import shadow from '../../assets/home/download-shadow.png'
import phone5 from '../../assets/home/download-phone-5.png'
import phone6 from '../../assets/home/download-phone-6.png'
import phone7 from '../../assets/home/download-phone-7.png'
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

function Phone({ src, x, y, w, h, angle }) {
  return (
    <img
      alt=""
      src={src}
      className="pointer-events-none absolute max-w-none object-cover"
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

export default function DownloadApp({ title = 'Download the PayyMe app', id = 'download' }) {
  return (
    <section id={id} className="mx-auto w-full max-w-[1202px] px-[16px] xl:px-0">
      <div className="relative overflow-hidden rounded-[15px] border border-white/33 bg-[#1a1a1a] px-[24px] py-[56px] md:px-[48px] xl:h-[575px] xl:p-0">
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

        <div className="relative flex flex-col gap-[40px] xl:absolute xl:left-[48px] xl:top-1/2 xl:-translate-y-1/2">
          <div className="flex flex-col gap-[8px] capitalize text-white">
            <h2 className="text-[32px] leading-[1.5] font-semibold md:text-[48px] xl:min-w-[633px] xl:whitespace-nowrap">{title}</h2>
            <p className="text-[16px] leading-[1.5] md:text-[18px]">Download PayyMe to send money, request a payment or pay a bill.</p>
          </div>
          <StoreButtons googlePlay={googlePlay} appStore={appStore} />
        </div>

        <div className="hidden xl:block">
          <Phone src={phone6} x={1094.2} y={270.4} w={309.401} h={391.493} angle={-8.92} />
          <Shadow x={1102.2} y={273} angle={18.11} />
          <Phone src={phone7} x={955.5} y={273.5} w={299.812} h={379.359} angle={-5.21} />
          <Shadow x={999.8} y={267.6} angle={27.89} />
          <Phone src={phone5} x={799.5} y={276.2} w={305.06} h={386} angle={-3.73} />
        </div>
      </div>
    </section>
  )
}
