import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import ApplyModal from '../components/careers/ApplyModal.jsx'
import { CheckIcon } from '../components/Icons.jsx'
import { JOBS, WHO_WE_ARE } from '../data/careers.js'

function Section({ title, children }) {
  return (
    <section className="mt-[48px] first:mt-0">
      <h2 className="text-[22px] leading-[1.4] font-bold text-white">{title}</h2>
      <div className="mt-[16px]">{children}</div>
    </section>
  )
}

export default function CareerDetail() {
  const { ref } = useParams()
  const job = JOBS.find((j) => j.ref === ref)
  const [applying, setApplying] = useState(false)
  if (!job) return <Navigate to="/careers" replace />

  const facts = [
    ['Team', job.team],
    ['Location', job.location],
    ['Work model', job.model],
    ['Type', job.type],
    ['Level', job.level],
    ['Posted', job.posted],
    ['Reference', job.ref],
  ]

  return (
    <PageShell>
      <div className="mx-auto mt-[40px] max-w-[1200px] px-[16px] xl:mt-[91px] xl:px-0">
        <Link to="/careers#open-roles" className="text-[12px] text-white/50 hover:text-white">
          ‹&nbsp;&nbsp;All open roles
        </Link>
        <p className="mt-[24px] text-[10px] tracking-[1.65px] text-brand uppercase">
          {job.team} · {job.ref}
        </p>
        <h1 className="mt-[12px] text-[40px] leading-[1.2] font-black text-white md:text-[56px]">{job.title}</h1>
        <p className="mt-[16px] max-w-[760px] text-[18px] leading-[1.6] text-white/55">{job.summary}</p>
        <div className="mt-[24px] flex flex-wrap gap-[8px]">
          {[job.location, job.model, job.type, job.level, `Posted ${job.posted}`].map((t) => (
            <span key={t} className="rounded-full border border-white/12 px-[12px] py-[6px] text-[12px] text-white/70">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-[64px] grid gap-[24px] lg:grid-cols-[805px_378px] lg:items-start xl:gap-[16px]">
          <div>
            <Section title="Who we are">
              <p className="text-[16px] leading-[1.7] text-white/65">{WHO_WE_ARE}</p>
            </Section>
            <Section title="The role">
              <p className="text-[18px] leading-[1.7] text-white/85">{job.role || job.summary}</p>
            </Section>
            {job.duties && (
              <Section title="What you'll do">
                {job.duties.map(([k, v]) => (
                  <div key={k} className="grid gap-[8px] border-b border-white/8 py-[18px] md:grid-cols-[250px_1fr]">
                    <p className="text-[14px] font-semibold text-white">{k}</p>
                    <p className="text-[14px] leading-[1.6] text-white/55">{v}</p>
                  </div>
                ))}
              </Section>
            )}
            {job.bring && (
              <Section title="What you'll bring">
                <div className="grid gap-[12px] md:grid-cols-2">
                  {job.bring.map(([k, v]) => (
                    <div key={k} className="flex gap-[12px] rounded-[12px] border border-white/8 bg-white/[0.02] p-[16px]">
                      <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full bg-[rgba(0,168,107,0.2)] text-brand">
                        <CheckIcon size={12} />
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold text-white">{k}</p>
                        <p className="mt-[4px] text-[13px] leading-[1.55] text-white/50">{v}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}
            {job.nice && (
              <Section title="Nice to have">
                <div className="flex flex-wrap gap-[8px]">
                  {job.nice.map((t) => (
                    <span key={t} className="rounded-full border border-white/12 px-[14px] py-[7px] text-[12px] text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
              </Section>
            )}
          </div>

          <aside className="flex flex-col gap-[16px] lg:sticky lg:top-[24px]">
            <div className="rounded-[16px] border border-white/10 bg-white/[0.03] p-[24px]">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[1.65px] text-white/40 uppercase">Pay range</p>
                <span className="rounded-full bg-[rgba(0,168,107,0.15)] px-[8px] py-[2px] text-[10px] text-brand">Zero hidden fees</span>
              </div>
              <p className="mt-[8px] text-[30px] font-bold text-white">{job.pay}</p>
              <p className="text-[11px] text-white/40">Per month, gross · plus equity</p>
              <dl className="mt-[16px]">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between border-t border-white/8 py-[11px] text-[13px]">
                    <dt className="text-white/40">{k}</dt>
                    <dd className="text-white/85">{v}</dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                onClick={() => setApplying(true)}
                className="mt-[16px] h-[48px] w-full cursor-pointer rounded-full bg-brand-600 text-[15px] font-semibold text-white hover:brightness-110"
              >
                Apply for this role →
              </button>
              <p className="mt-[10px] text-center text-[11px] text-white/35">Takes about 5 minutes</p>
            </div>
            {job.lead && (
              <div className="rounded-[16px] border border-white/10 bg-white/[0.03] p-[20px]">
                <p className="text-[10px] tracking-[1.65px] text-white/40 uppercase">You&apos;d work with</p>
                <div className="mt-[12px] flex items-center gap-[12px]">
                  <span className="flex size-[40px] items-center justify-center rounded-[10px] bg-[#f97316] font-semibold text-white">{job.lead.initials}</span>
                  <div>
                    <p className="text-[15px] font-semibold text-white">{job.lead.name}</p>
                    <p className="text-[12px] text-brand">{job.lead.title}</p>
                  </div>
                </div>
                <p className="mt-[12px] text-[13px] leading-[1.6] text-white/50">{job.lead.note}</p>
              </div>
            )}
          </aside>
        </div>
      </div>
      {applying && <ApplyModal job={job} onClose={() => setApplying(false)} />}
    </PageShell>
  )
}
