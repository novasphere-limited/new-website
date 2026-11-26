import logo from '../assets/home/logo.webp'

// The logo PNG holds the mark and the wordmark; each is cropped out of it as in the design.
export default function Logo({ className = '' }) {
  return (
    <span className={`flex h-[32px] items-center gap-[2px] ${className}`} aria-label="PayyMe">
      <span className="relative block h-[32px] w-[37px] shrink-0 overflow-hidden">
        <img alt="" src={logo} className="absolute left-[-15.58%] top-[-83.91%] h-[276.93%] w-[263.15%] max-w-none" />
      </span>
      <span className="relative block h-[26px] w-[94.25px] shrink-0 overflow-hidden">
        <img alt="" src={logo} className="absolute left-[-91.02%] top-[-284.77%] h-[692.32%] w-[209.84%] max-w-none" />
      </span>
    </span>
  )
}
