import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import footerLine from '../assets/home/footer-line.svg'
import arrowDown from '../assets/home/arrow-down.svg'
import mailIcon from '../assets/home/icon-mail.svg'
import facebook from '../assets/home/social-facebook.svg'
import instagram from '../assets/home/social-instagram.svg'
import linkedin from '../assets/home/social-linkedin.svg'
import xLogo from '../assets/home/social-x.svg'
import newsletterMail from '../assets/home/newsletter-mail.svg'
import { FOOTER_COLUMNS, SUPPORT_EMAIL } from '../data/site.js'
import { openCookieSettings } from '../lib/cookieConsent.js'

// Each icon shows only once its profile URL is filled in.
const SOCIALS = [
  { label: 'Facebook', icon: facebook, href: 'https://www.facebook.com/share/1JPYzLcB1e/' },
  { label: 'Instagram', icon: instagram, href: 'https://www.instagram.com/payyme_hq/' },
  { label: 'LinkedIn', icon: linkedin, href: 'https://www.linkedin.com/company/payyme/' },
  { label: 'X', icon: xLogo, href: 'https://x.com/Payyme_hq' },
].filter((s) => s.href)

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [openColumn, setOpenColumn] = useState(null)

  const subscribe = (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="mx-auto flex w-full max-w-[1232px] flex-col items-center gap-[16px] px-[16px] lg:gap-[40px]">
      <div className="flex w-full flex-col items-center gap-[20px] lg:gap-[96px]">
        <img alt="" src={footerLine} className="h-px w-full" />
        {/* Phones: one column, with each link group a dropdown under the logo. */}
        <div className="flex w-full flex-col lg:flex-row lg:flex-wrap lg:items-start lg:justify-center lg:gap-x-[45px] lg:gap-y-[32px] xl:flex-nowrap xl:justify-between xl:gap-x-[24px]">
          <div className="mb-[8px] flex flex-col gap-[8px] lg:mb-0 lg:gap-[16px]">
            <Link to="/" aria-label="PayyMe home">
              <Logo />
            </Link>
            <div className="flex items-center gap-[8px]">
              <img alt="" src={mailIcon} className="size-[24px]" />
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[16px] leading-[26px] lowercase text-muted underline">
                {SUPPORT_EMAIL}
              </a>
            </div>
            {SOCIALS.length > 0 && (
              <div className="flex items-center gap-[24px]">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer" className="transition hover:opacity-80">
                    <img alt="" src={s.icon} className="size-[20px]" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {FOOTER_COLUMNS.map((col) => {
            const open = openColumn === col.title
            return (
              <div key={col.title} className="flex min-w-[64px] flex-col capitalize text-muted lg:gap-[16px]">
                <p className="hidden text-[20px] leading-[1.5] font-semibold whitespace-nowrap lg:block">{col.title}</p>
                <button
                  type="button"
                  onClick={() => setOpenColumn(open ? null : col.title)}
                  aria-expanded={open}
                  className="flex cursor-pointer items-center justify-between py-[8px] text-left capitalize text-[18px] leading-[1.5] font-bold text-white lg:hidden"
                >
                  {col.title}
                  <img alt="" src={arrowDown} className={`size-[22px] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                </button>
                <div className={`flex-col gap-[8px] text-[16px] leading-[26px] max-lg:pb-[8px] lg:flex lg:gap-[16px] ${open ? 'flex' : 'hidden'}`}>
                  {col.links.map((link) => (
                    <Link key={link.label} to={link.to} className="hover:text-white lg:whitespace-nowrap">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="mt-[16px] flex flex-col gap-[12px] lg:mt-0 lg:gap-[29px]">
            <div className="flex w-[166px] flex-col gap-[4px] capitalize text-muted lg:gap-[16px]">
              <p className="text-[20px] leading-[1.5] font-semibold">Newsletter</p>
              <p className="text-[16px] leading-[26px]">{subscribed ? 'Thanks for subscribing!' : 'Stay up to date'}</p>
            </div>
            <form onSubmit={subscribe} className="rounded-full border border-[#c9c7c7] p-[2px]">
              <div className="flex items-center justify-between gap-[16px] sm:gap-[32px]">
                <label className="flex min-w-0 flex-1 items-center gap-[8px] pl-[12px] lg:flex-none">
                  <span className="relative block size-[24px] shrink-0 overflow-hidden">
                    <span className="absolute inset-[16.67%_8.33%]">
                      <span className="absolute inset-[-6.25%_-5%]">
                        <img alt="" src={newsletterMail} className="block size-full max-w-none" />
                      </span>
                    </span>
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address"
                    className="w-full min-w-0 bg-transparent text-[16px] sm:text-[18px] lg:w-[150px] text-white outline-none placeholder:text-[#ababab]"
                  />
                </label>
                <button
                  type="submit"
                  className="min-h-[22px] cursor-pointer rounded-[100px] bg-[#e7eaec] px-[24px] py-[8px] text-center text-[14px] leading-[1.5] font-medium text-[#425465] transition hover:bg-white"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <p className="max-w-[1090px] text-center text-[14px] leading-[1.6] text-[#ccc] md:text-[16px] md:leading-[1.5]">
        PayyMe is a fintech company and is not a bank or an NDIC-insured bank. Banking and related financial services are provided through our
        partners, who are licensed Payment Solution Service Providers (PSSPs) and work with licensed banking institutions to provide banking services.
      </p>
      <div className="flex w-full max-w-[1090px] flex-col items-center justify-center gap-[4px] pt-0 pb-[104px] md:flex-row md:gap-[24px] lg:h-[104px] lg:py-0">
        <p className="text-[14px] leading-[26px] whitespace-nowrap capitalize text-muted">© 2026 PayyMe. All rights reserved.</p>
        <button type="button" onClick={openCookieSettings} className="cursor-pointer text-[14px] leading-[26px] text-muted underline hover:text-white">
          Cookie settings
        </button>
      </div>
    </footer>
  )
}
