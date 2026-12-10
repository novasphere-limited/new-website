import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import CarouselArrows from '../components/CarouselArrows.jsx'
import SliderDots from '../components/SliderDots.jsx'
import useAutoAdvance, { scrollTrackForward } from '../hooks/useAutoAdvance.js'
import { HOW_WE_WORK, JOBS, TEAMS } from '../data/careers.js'
import searchIcon from '../assets/blog/search.svg'
import shipIcon from '../assets/careers/ship.svg'
import ownIcon from '../assets/careers/own.svg'
import writeIcon from '../assets/careers/write.svg'
import trustIcon from '../assets/careers/trust.svg'

const ICONS = [shipIcon, ownIcon, writeIcon, trustIcon]

function HowWeWork() {
  const track = useRef(null)
  const [active, setActive] = useState(0)
  // One card plus the gap; cards are narrower on phones.
  const stepOf = (el) => el.firstElementChild.offsetWidth + parseFloat(getComputedStyle(el).columnGap || 0)
  const scroll = (dir) => track.current?.scrollBy({ left: dir * stepOf(track.current), behavior: 'smooth' })
  const goTo = (i) => track.current?.scrollTo({ left: i * stepOf(track.current), behavior: 'smooth' })
  const onScroll = () => setActive(Math.round(track.current.scrollLeft / stepOf(track.current)))
  const auto = useAutoAdvance(() => track.current && scrollTrackForward(track.current, stepOf(track.current)))
  return (
    <section className="mx-auto mt-[64px] max-w-[1200px] px-[16px] xl:mt-[96px] xl:px-0">
      <h2 className="pt-[16px] text-[36px] leading-[1.02] font-semibold tracking-[-1.2px] text-gray-200 md:text-[48px]">How we work</h2>
      <p className="mt-[16px] max-w-[946px] text-[18px] leading-[1.5] text-[#a7aaaf]">
        Every PayyMe team ships work that touches someone&apos;s rent, payroll or school fees. So we hire for judgment as much as skill, then give
        people the room to use it.
      </p>
      <div ref={track} onScroll={onScroll} {...auto} className="no-scrollbar mt-[32px] flex snap-x gap-[24px] overflow-x-auto xl:mr-[-120px]">
        {HOW_WE_WORK.map((c, i) => (
          <div
            key={c.n}
            className="flex h-[237.85px] w-[300px] shrink-0 snap-start flex-col gap-[12px] rounded-[15px] border-[0.841px] border-white/10 bg-white/5 p-[16px] md:w-[388px]"
          >
            <div className="flex items-center justify-between">
              <span className={`flex size-[44px] items-center justify-center rounded-[16px] ${i === 0 ? 'bg-[rgba(0,168,107,0.15)]' : 'bg-[rgba(0,168,107,0.1)]'}`}>
                <img alt="" src={ICONS[i]} className="size-[20px]" />
              </span>
              <span className="text-[12px] leading-[16px] font-semibold text-[#6b7280]">{c.n}</span>
            </div>
            <h3 className="text-[20px] leading-[28px] font-bold text-gray-200">{c.title}</h3>
            <p className="text-[14px] leading-[22.75px] text-[#9ca3af]">{c.body}</p>
          </div>
        ))}
      </div>
      <CarouselArrows onPrev={() => scroll(-1)} onNext={() => scroll(1)} className="mt-[20px] justify-end md:hidden" />
      <div className="hidden md:block">
        <SliderDots count={HOW_WE_WORK.length} active={active} onSelect={goTo} className="mt-[24px]" />
      </div>
    </section>
  )
}

export default function Careers() {
  const [team, setTeam] = useState('All')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const roles = useMemo(() => {
    const q = query.trim().toLowerCase()
    return JOBS.filter((j) => team === 'All' || j.team === team).filter(
      (j) => !q || `${j.title} ${j.team} ${j.location} ${j.ref}`.toLowerCase().includes(q),
    )
  }, [team, query])

  const count = (t) => JOBS.filter((j) => t === 'All' || j.team === t).length

  return (
    <PageShell>
      <section className="mx-auto mt-[64px] flex max-w-[720px] flex-col items-center px-[16px] text-center xl:mt-[146px]">
        <h1 className="text-[40px] leading-[1.2] font-semibold text-white md:text-[56px]">Ambition Belongs Here</h1>
        <p className="mt-[12px] text-[20px] leading-[32px] text-brand-500 md:text-[24px]">Everyone at PayyMe is committed to something greater.</p>
        <a
          href="#open-roles"
          className="mt-[32px] flex items-center gap-[8px] rounded-full bg-brand-600 px-[24px] py-[10px] font-inter text-[14px] leading-[21px] font-medium text-white shadow-[0px_10px_15px_0px_rgba(20,236,9,0.08),0px_4px_6px_0px_rgba(9,236,35,0.12)] hover:brightness-110"
        >
          See open roles
          <span className="flex size-[20px] items-center justify-center rounded-full bg-white/20 text-[11px]">{JOBS.length}</span>
        </a>
      </section>

      <HowWeWork />

      <section id="open-roles" className="mx-auto mt-[64px] max-w-[1201px] scroll-mt-[24px] px-[16px] xl:mt-[97px] xl:px-0">
        <p className="text-[11px] leading-[16.5px] tracking-[1.65px] text-brand uppercase">Open roles</p>
        <h2 className="mt-[12px] text-[40px] leading-[1.2] font-black text-white md:text-[56px]">
          Pick your <span className="text-brand-500">next chapter.</span>
        </h2>

        <div className="mt-[32px] flex flex-col gap-[16px] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-[8px]">
            {['All', ...TEAMS].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTeam(t)}
                className={`flex h-[34px] cursor-pointer items-center gap-[6px] rounded-full px-[14px] text-[13px] transition ${
                  team === t ? 'bg-brand text-white' : 'border border-white/15 text-white/70 hover:text-white'
                }`}
              >
                {t}
                <span className={`text-[11px] ${team === t ? 'text-white/80' : 'text-white/35'}`}>{count(t)}</span>
              </button>
            ))}
          </div>
          <label className="relative h-[37.6px] w-full max-w-[288px]">
            <img alt="" src={searchIcon} className="absolute left-[12px] top-[10.8px] size-[16px]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles, teams or cities"
              className="h-full w-full rounded-full border-[0.8px] border-white/20 bg-white/5 pl-[36px] pr-[16px] text-[13px] text-white outline-none placeholder:text-white/30 focus:border-brand"
            />
          </label>
        </div>

        <div className="mt-[24px] overflow-hidden rounded-[16px] border border-white/10 bg-white/[0.02]">
          <div className="hidden grid-cols-[80px_1fr_200px_250px_150px_56px] items-center gap-[12px] border-b border-white/8 px-[24px] py-[12px] text-[10px] tracking-[1.2px] text-white/35 uppercase md:grid">
            <span>Ref</span>
            <span>Role</span>
            <span>Team</span>
            <span>Location</span>
            <span className="text-right">Pay / month</span>
            <span />
          </div>
          {roles.map((j) => (
            <div
              key={j.ref}
              role="link"
              tabIndex={0}
              onClick={() => navigate(`/careers/${j.ref}`)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/careers/${j.ref}`)}
              className="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-[12px] border-b border-white/8 px-[24px] py-[16px] transition last:border-b-0 hover:bg-white/[0.03] md:grid-cols-[80px_1fr_200px_250px_150px_56px]"
            >
              <span className="hidden text-[12px] text-white/30 md:block">{j.ref}</span>
              <span className="flex flex-col gap-[2px]">
                <span className="flex items-center gap-[8px] text-[15px] font-semibold text-white">
                  {j.title}
                  {j.isNew && <span className="rounded-full bg-[rgba(0,168,107,0.15)] px-[8px] py-[1px] text-[10px] font-medium text-brand">New</span>}
                </span>
                <span className="text-[11px] text-white/40">
                  {j.level} · {j.type} · Posted {j.posted}
                </span>
                <span className="text-[12px] text-white/55 md:hidden">
                  {j.team} · {j.location} · {j.pay}
                </span>
              </span>
              <span className="hidden text-[13px] text-white/70 md:block">{j.team}</span>
              <span className="hidden flex-col text-[13px] text-white/70 md:flex">
                {j.location}
                <span className="text-[11px] text-white/35">{j.model}</span>
              </span>
              <span className="hidden text-right text-[13px] font-semibold text-white md:block">{j.pay}</span>
              <Link
                to={`/careers/${j.ref}`}
                onClick={(e) => e.stopPropagation()}
                aria-label={`View ${j.title}`}
                className="flex size-[32px] items-center justify-center justify-self-end rounded-[8px] bg-white/8 text-white hover:bg-brand"
              >
                →
              </Link>
            </div>
          ))}
          {!roles.length && <p className="px-[24px] py-[48px] text-center text-[14px] text-white/50">No roles match your search.</p>}
          <div className="flex justify-between px-[24px] py-[14px] text-[11px] text-white/35">
            <span>
              {roles.length} of {JOBS.length} open roles
            </span>
            <span className="hidden md:block">Ranges are gross monthly base pay, before equity.</span>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
