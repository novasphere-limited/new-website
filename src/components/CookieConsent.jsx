import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getConsent, OPEN_SETTINGS_EVENT, setConsent } from '../lib/cookieConsent.js'

// Asks once, then remembers. On phones it sits above the floating menu bar
// (bottom 16px, 72px tall); from lg up that bar is gone, so it drops to the corner.
export default function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(getConsent() === null)
    // The footer's "Cookie settings" link asks again.
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen)
  }, [])

  if (!open) return null

  const choose = (value) => {
    setConsent(value)
    setOpen(false)
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-[16px] bottom-[104px] z-[60] mx-auto max-w-[420px] rounded-[16px] border border-white/12 bg-[rgba(10,20,16,0.95)] p-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md lg:inset-x-auto lg:bottom-[24px] lg:left-[24px] lg:mx-0"
    >
      <p className="text-[16px] leading-[1.5] font-semibold text-white">We use cookies</p>
      <p className="mt-[8px] text-[14px] leading-[1.6] text-gray-200">
        Some cookies keep the site working. With your consent we also use cookies to understand how the site is used and improve it.{' '}
        <Link to="/legal#cookies" className="text-brand underline underline-offset-2 hover:text-brand-500">
          Cookie policy
        </Link>
      </p>
      <div className="mt-[16px] flex gap-[12px]">
        <button
          type="button"
          onClick={() => choose('essential')}
          className="h-[40px] flex-1 cursor-pointer rounded-full border border-white/25 text-[14px] font-medium text-white transition hover:border-white/50"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => choose('all')}
          className="h-[40px] flex-1 cursor-pointer rounded-full bg-brand text-[14px] font-medium text-white transition hover:bg-brand-500"
        >
          Accept all
        </button>
      </div>
    </div>
  )
}
