import { APP_STORE_URL, GOOGLE_PLAY_URL } from '../data/site.js'

export default function StoreButtons({ googlePlay, appStore, className = '', buttonClassName = 'h-[50px] w-[175px]' }) {
  return (
    <div className={`flex flex-wrap gap-[7px] ${className}`}>
      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Get it on Google Play"
        className={`relative ${buttonClassName} overflow-hidden rounded-[8px] border-[0.8px] border-[#3b3b3b] transition hover:brightness-125`}
      >
        <img alt="" src={googlePlay} className="absolute left-0 top-0 h-[100.57%] w-full max-w-none" />
      </a>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Download on the App Store"
        className={`relative ${buttonClassName} overflow-hidden rounded-[8px] border-[0.8px] border-[#333] transition hover:brightness-125`}
      >
        <img alt="" src={appStore} className="absolute left-0 top-0 h-[100.57%] w-full max-w-none" />
      </a>
    </div>
  )
}
