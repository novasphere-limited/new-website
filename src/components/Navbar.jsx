import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { CloseIcon } from './Icons.jsx'
import arrowDown from '../assets/home/arrow-down.svg'
import arrowForward from '../assets/home/arrow-forward.svg'
import { ABOUT_LINK, NAV_MENUS } from '../data/site.js'

// Leaving the bar for a moment (on the way down into the panel) should not close it.
const CLOSE_DELAY = 180

function MenuTrigger({ menu, open, onOpen, onToggle }) {
  return (
    <button
      type="button"
      onMouseEnter={onOpen}
      onFocus={onOpen}
      onClick={onToggle}
      aria-expanded={open}
      aria-haspopup="true"
      className="flex cursor-pointer items-center gap-[8px] font-inter text-[16px] leading-[24px] font-medium text-gray-200 hover:text-white"
    >
      {menu.label}
      <img alt="" src={arrowDown} className={`size-[24px] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
    </button>
  )
}

function MenuItem({ item, onNavigate }) {
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className="flex items-center gap-[12px] rounded-[12px] px-[12px] py-[10px] transition hover:bg-white/5"
    >
      <span className="flex pt-[2px]">
        <span className={`flex size-[24px] items-center justify-center rounded-[8px] ${item.tile}`}>
          <img alt="" src={item.icon} className="size-[13px]" />
        </span>
      </span>
      <span className="flex flex-col">
        <span className="text-[12px] leading-[16px] font-semibold whitespace-nowrap text-white">{item.label}</span>
        <span className="pt-[2px] text-[11px] leading-[16.5px] whitespace-nowrap text-white/40">{item.hint}</span>
      </span>
    </Link>
  )
}

function MenuPanel({ menu, onNavigate }) {
  return (
    <div className="flex items-start gap-[8px] px-[33px] py-[42px]">
      <p className="w-[201px] shrink-0 text-[32px] leading-[1.5] font-medium text-gray-200">{menu.title}</p>
      <div className="flex flex-col">
        <p className="px-[12px] pt-[6px] pb-[4px] text-[10px] leading-[15px] font-bold tracking-[1px] text-[#9ca3af] uppercase">
          {menu.group}
        </p>
        <div className="grid grid-cols-4 gap-x-[21px] gap-y-[8px]">
          {menu.items.map((item) => (
            <MenuItem key={item.label} item={item} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </div>
  )
}

const Chevron = ({ open }) => (
  <svg viewBox="0 0 24 24" className={`size-[24px] transition-transform ${open ? 'rotate-180' : ''}`} fill="none" aria-hidden>
    <path d="M6 9l6 6 6-6" stroke="#fffffe" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Phones: a floating bar at the bottom of the screen with the menu button and
// the account button. The menu opens above it as an accordion, as in the
// mobile design.
function MobileDock({ open, setOpen, onNavigate }) {
  const [section, setSection] = useState(null)
  useEffect(() => {
    if (!open) setSection(null)
  }, [open])

  return (
    <div className="fixed inset-x-0 bottom-[16px] z-50 flex justify-center px-[16px] lg:hidden">
      <div className="w-full max-w-[358px]">
        {open && (
          <nav
            aria-label="Menu"
            className="mb-[12px] max-h-[calc(100dvh-140px)] overflow-y-auto rounded-[24px] border border-white/10 bg-[#0e0e0e]/98 px-[16px] py-[12px] shadow-2xl"
          >
            {NAV_MENUS.map((menu) => {
              const expanded = section === menu.label
              return (
                <div key={menu.label}>
                  <button
                    type="button"
                    onClick={() => setSection(expanded ? null : menu.label)}
                    aria-expanded={expanded}
                    className="flex w-full cursor-pointer items-center justify-between py-[14px] text-left text-[18px] leading-[1.5] font-semibold text-white"
                  >
                    {menu.label}
                    <Chevron open={expanded} />
                  </button>
                  {expanded && (
                    <div className="pb-[8px] pl-[8px]">
                      <p className="px-[12px] pt-[4px] pb-[6px] text-[11px] font-bold tracking-[1px] text-[#9ca3af] uppercase">{menu.group}</p>
                      {menu.items.map((item) => (
                        <MenuItem key={item.label} item={item} onNavigate={onNavigate} />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
            <Link to={ABOUT_LINK.to} onClick={onNavigate} className="block py-[14px] text-[18px] leading-[1.5] font-semibold text-white">
              {ABOUT_LINK.label}
            </Link>
          </nav>
        )}
        <div className="flex h-[72px] items-center justify-between rounded-full border border-white/12 bg-[rgba(10,20,16,0.85)] px-[12px] shadow-[inset_0px_4px_4px_0px_rgba(255,255,255,0.07),0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md">
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex size-[48px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-brand"
          >
            {open ? (
              <CloseIcon size={18} className="text-white" />
            ) : (
              <>
                <span className="h-[2px] w-[20px] rounded bg-white" />
                <span className="h-[2px] w-[20px] rounded bg-white" />
                <span className="h-[2px] w-[20px] rounded bg-white" />
              </>
            )}
          </button>
          <Link
            to="/get-started"
            onClick={onNavigate}
            className="flex h-[48px] items-center gap-[4px] rounded-full bg-brand-600 px-[18px] font-inter text-[15px] font-medium text-white shadow-[0px_10px_15px_0px_rgba(20,236,9,0.08)]"
          >
            Open PayyMe account
            <img alt="" src={arrowForward} className="size-[20px]" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef(null)
  const ref = useRef(null)
  const location = useLocation()

  const open = (label) => {
    clearTimeout(closeTimer.current)
    setOpenMenu(label)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenMenu(null), CLOSE_DELAY)
  }
  const closeAll = () => {
    clearTimeout(closeTimer.current)
    setOpenMenu(null)
    setMobileOpen(false)
  }

  // A new page closes whatever was open.
  useEffect(closeAll, [location.pathname, location.hash])

  useEffect(() => {
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpenMenu(null)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') closeAll()
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
      clearTimeout(closeTimer.current)
    }
  }, [])

  const activeMenu = NAV_MENUS.find((m) => m.label === openMenu)

  return (
    <>
      {/* Fixed height: the open panel is laid over the page instead of pushing it down. */}
      <header ref={ref} className="relative z-40 mx-auto h-[64px] w-full max-w-[1199.25px] lg:h-[72px]">
        <div
          onMouseLeave={scheduleClose}
          onMouseEnter={() => clearTimeout(closeTimer.current)}
          className={`absolute inset-x-0 top-0 overflow-hidden lg:border lg:border-white/12 lg:shadow-[inset_0px_-4px_17.7px_0px_rgba(255,255,255,0.02),inset_0px_4px_17.7px_0px_rgba(255,255,255,0.02),inset_0px_4px_4px_0px_rgba(255,255,255,0.07)] lg:backdrop-blur-md lg:transition-[border-radius,background-color] lg:duration-200 ${
            activeMenu ? 'lg:rounded-t-[66px] lg:rounded-b-[100px] lg:bg-black/50' : 'lg:rounded-[512px] lg:bg-[rgba(7,81,52,0.04)]'
          }`}
        >
          <div className="flex h-[64px] items-center justify-between lg:h-[70px] lg:px-[25px]">
            <Link to="/" aria-label="PayyMe home">
              <Logo />
            </Link>

            <nav className="hidden items-center gap-[16px] lg:flex" onMouseEnter={() => clearTimeout(closeTimer.current)}>
              {NAV_MENUS.map((menu) => (
                <MenuTrigger
                  key={menu.label}
                  menu={menu}
                  open={openMenu === menu.label}
                  onOpen={() => open(menu.label)}
                  onToggle={() => (openMenu === menu.label ? setOpenMenu(null) : open(menu.label))}
                />
              ))}
              <Link
                to={ABOUT_LINK.to}
                onMouseEnter={scheduleClose}
                className="font-inter text-[16px] leading-[24px] font-medium text-gray-200 hover:text-white"
              >
                {ABOUT_LINK.label}
              </Link>
            </nav>

            <Link
              to="/get-started"
              className="hidden items-center rounded-full bg-brand-600 px-[16px] py-[10px] font-inter text-[14px] leading-[21px] font-medium text-white shadow-[0px_10px_15px_0px_rgba(20,236,9,0.08),0px_4px_6px_0px_rgba(9,236,35,0.12)] transition hover:brightness-110 lg:flex"
            >
              Open Account with PayyMe
              <img alt="" src={arrowForward} className="size-[20px]" />
            </Link>
          </div>

          {activeMenu && (
            <div className="hidden border-t border-white/10 lg:block">
              <MenuPanel menu={activeMenu} onNavigate={closeAll} />
            </div>
          )}
        </div>
      </header>
      <MobileDock open={mobileOpen} setOpen={setMobileOpen} onNavigate={closeAll} />
    </>
  )
}
