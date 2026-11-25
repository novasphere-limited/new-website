import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'
import arrowDown from '../assets/home/arrow-down.svg'
import arrowForward from '../assets/home/arrow-forward.svg'
import { NAV_MENUS } from '../data/site.js'

function NavMenu({ menu, open, onToggle }) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-[8px] font-inter text-[16px] leading-[24px] font-medium text-gray-200"
      >
        {menu.label}
        <img alt="" src={arrowDown} className={`size-[24px] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-[calc(100%+16px)] z-20 min-w-[220px] rounded-[16px] border border-white/10 bg-[#0b1411]/95 p-[8px] shadow-xl backdrop-blur">
          {menu.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block rounded-[10px] px-[14px] py-[10px] font-inter text-[15px] text-gray-200 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpenMenu(null)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  return (
    <header ref={ref} className="relative z-30 mx-auto w-full max-w-[1199.25px]">
      <div className="relative rounded-[512px] bg-[rgba(7,81,52,0.04)] shadow-[inset_0px_-4px_17.7px_0px_rgba(255,255,255,0.02),inset_0px_4px_17.7px_0px_rgba(255,255,255,0.02),inset_0px_4px_4px_0px_rgba(255,255,255,0.07)] backdrop-blur-sm">
        <div className="flex h-[72px] items-center justify-between rounded-[512px] border border-white/12 px-[25px]">
          <a href="/" aria-label="PayyMe home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-[16px] lg:flex">
            {NAV_MENUS.map((menu) => (
              <NavMenu
                key={menu.label}
                menu={menu}
                open={openMenu === menu.label}
                onToggle={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
              />
            ))}
            <a href="/#" className="font-inter text-[16px] leading-[24px] font-medium text-gray-200 hover:text-white">
              About PayyMe
            </a>
          </nav>

          <a
            href="/#download"
            className="hidden items-center rounded-full bg-brand-600 px-[16px] py-[10px] font-inter text-[14px] leading-[21px] font-medium text-white shadow-[0px_10px_15px_0px_rgba(20,236,9,0.08),0px_4px_6px_0px_rgba(9,236,35,0.12)] transition hover:brightness-110 sm:flex"
          >
            Open Account with PayyMe
            <img alt="" src={arrowForward} className="size-[20px]" />
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex size-[40px] cursor-pointer flex-col items-center justify-center gap-[5px] lg:hidden"
          >
            <span className="h-[2px] w-[22px] bg-gray-200" />
            <span className="h-[2px] w-[22px] bg-gray-200" />
            <span className="h-[2px] w-[22px] bg-gray-200" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="absolute inset-x-0 top-[84px] rounded-[24px] border border-white/10 bg-[#0b1411]/95 p-[20px] backdrop-blur lg:hidden">
          {NAV_MENUS.map((menu) => (
            <div key={menu.label} className="mb-[16px]">
              <p className="mb-[6px] font-inter text-[13px] uppercase tracking-wide text-white/50">{menu.label}</p>
              {menu.items.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)} className="block py-[6px] font-inter text-gray-200">
                  {item.label}
                </a>
              ))}
            </div>
          ))}
          <a href="/#" className="block py-[6px] font-inter text-gray-200">About PayyMe</a>
          <a
            href="/#download"
            onClick={() => setMobileOpen(false)}
            className="mt-[16px] flex items-center justify-center gap-[4px] rounded-full bg-brand-600 px-[16px] py-[10px] font-inter text-[14px] font-medium text-white"
          >
            Open Account with PayyMe
            <img alt="" src={arrowForward} className="size-[20px]" />
          </a>
        </div>
      )}
    </header>
  )
}
