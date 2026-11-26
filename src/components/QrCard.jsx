import { Link } from 'react-router-dom'
import qrCode from '../assets/home/qr-code.png'
import qrLogo from '../assets/home/qr-logo.png'

// The "Get the app" card pinned to the right of every page in the design.
export default function QrCard({ className = '' }) {
  return (
    <Link
      to="/#download"
      aria-label="Get the app"
      className={`hidden h-[163.425px] w-[136px] flex-col items-center rounded-[12px] bg-white pt-[12.8px] xl:flex ${className}`}
    >
      <span className="relative size-[102.4px]">
        <img alt="" src={qrCode} className="size-full" />
        <img alt="" src={qrLogo} className="absolute left-[38.2px] top-[40.2px] h-[22.78px] w-[26.339px] object-bottom" />
      </span>
      <span className="mt-[10px] font-inter text-[15px] leading-[21.429px] font-medium tracking-[0.2625px] text-[#1b1b1b]">Get the app</span>
    </Link>
  )
}
