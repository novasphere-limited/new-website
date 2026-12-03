import { Link } from 'react-router-dom'
import qrCode from '../assets/home/qr-code.png'
import qrLogo from '../assets/home/qr-logo.png'

// The "Get the app" card on every page. Fixed to the bottom-right corner so it
// stays in view as the page scrolls, and kept inside the side gutter so it
// never sits on the content: the gutter is 120px from xl, so the card is
// shrunk to 88px there and shown full size from 2xl, where the gutter is wider.
export default function QrCard({ className = '' }) {
  return (
    <Link
      to="/#download"
      aria-label="Get the app"
      className={`fixed bottom-[24px] right-[16px] z-40 hidden h-[163.425px] w-[136px] origin-bottom-right scale-[0.65] flex-col items-center rounded-[12px] bg-white pt-[12.8px] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform hover:scale-[0.7] xl:flex 2xl:right-[24px] 2xl:scale-100 2xl:hover:scale-105 ${className}`}
    >
      <span className="relative size-[102.4px]">
        <img alt="" src={qrCode} className="size-full" />
        <img alt="" src={qrLogo} className="absolute left-[38.2px] top-[40.2px] h-[22.78px] w-[26.339px] object-bottom" />
      </span>
      <span className="mt-[10px] font-inter text-[15px] leading-[21.429px] font-medium tracking-[0.2625px] text-[#1b1b1b]">Get the app</span>
    </Link>
  )
}
