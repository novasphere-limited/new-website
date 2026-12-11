import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CAREERS_EMAIL } from '../../data/careers.js'
import { BriefcaseIcon, CheckIcon, CloseIcon, UploadIcon } from '../Icons.jsx'

const EMPTY = { firstName: '', lastName: '', email: '', phone: '', linkedin: '', portfolio: '', why: '', cv: null, consent: false }
const REQUIRED = ['firstName', 'lastName', 'email', 'phone', 'why']

function Field({ label, required, children }) {
  return (
    <label className="flex flex-col gap-[8px] text-[13px] text-white/75">
      <span>
        {label} {required && <span className="text-[#f87171]">*</span>}
      </span>
      {children}
    </label>
  )
}

const INPUT =
  'h-[42px] rounded-[10px] border border-white/10 bg-[#1b1d27] px-[16px] text-[15px] text-white outline-none placeholder:text-white/25 focus:border-brand'

function Steps({ step }) {
  const items = ['Browse', 'Application', 'Review']
  return (
    <div className="flex items-center gap-[12px] border-y border-white/8 bg-white/[0.02] px-[32px] py-[12px] text-[13px]">
      {items.map((label, i) => {
        const n = i + 1
        const done = n < step
        const active = n === step
        return (
          <div key={label} className="flex items-center gap-[12px]">
            {i > 0 && <span className="h-px w-[24px] bg-white/15" />}
            <span className={`flex items-center gap-[8px] ${active ? 'text-brand' : done ? 'text-white/70' : 'text-white/35'}`}>
              <span
                className={`flex size-[20px] items-center justify-center rounded-full text-[11px] ${
                  active ? 'bg-brand text-white' : done ? 'bg-white/15 text-white' : 'bg-white/8'
                }`}
              >
                {done ? <CheckIcon size={12} /> : n}
              </span>
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export default function ApplyModal({ job, onClose }) {
  const [step, setStep] = useState(2)
  const [form, setForm] = useState(EMPTY)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const ready = REQUIRED.every((k) => String(form[k]).trim()) && form.cv && form.consent

  const send = () => {
    const subject = `Application: ${job.title} (${job.ref})`
    const body = [
      `Role: ${job.title} (${job.ref})`,
      `Name: ${form.firstName} ${form.lastName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      form.linkedin && `LinkedIn: ${form.linkedin}`,
      form.portfolio && `Portfolio: ${form.portfolio}`,
      '',
      'Why PayyMe?',
      form.why,
      '',
      `CV: ${form.cv?.name} (please attach it to this email)`,
    ]
      .filter((l) => l !== false && l !== undefined)
      .join('\n')
    window.location.href = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 px-[16px] py-[40px] backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Apply for ${job.title}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[768px] overflow-hidden rounded-[24px] border border-white/20 bg-[#0e0f16]"
      >
        <div className="flex items-start justify-between px-[32px] pt-[24px] pb-[20px]">
          <div>
            <p className="text-[11px] tracking-[1.65px] text-brand uppercase">Careers at PayyMe</p>
            <h2 className="mt-[6px] text-[20px] font-bold text-white">Apply — {job.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex size-[32px] cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <CloseIcon size={16} />
          </button>
        </div>
        <Steps step={step} />

        <div className="flex flex-col gap-[20px] px-[24px] py-[24px] md:px-[24px]">
          <div className="flex items-center justify-between rounded-[12px] border border-brand/30 bg-[rgba(0,168,107,0.08)] px-[16px] py-[14px]">
            <div className="flex items-center gap-[12px]">
              <span className="flex size-[32px] items-center justify-center rounded-[8px] bg-[rgba(0,168,107,0.2)] text-brand">
                <BriefcaseIcon size={18} />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-white">{job.title}</p>
                <p className="text-[12px] text-brand">
                  {job.location} · {job.type}
                </p>
              </div>
            </div>
            <Link to="/careers#open-roles" onClick={onClose} className="text-[12px] text-white/45 hover:text-white">
              Change
            </Link>
          </div>

          {step === 2 ? (
            <>
              <div className="grid gap-[16px] md:grid-cols-2">
                <Field label="First Name" required>
                  <input className={INPUT} value={form.firstName} onChange={set('firstName')} placeholder="Amara" autoComplete="given-name" />
                </Field>
                <Field label="Last Name" required>
                  <input className={INPUT} value={form.lastName} onChange={set('lastName')} placeholder="Osei" autoComplete="family-name" />
                </Field>
                <Field label="Email" required>
                  <input className={INPUT} type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
                </Field>
                <Field label="Phone" required>
                  <input className={INPUT} type="tel" value={form.phone} onChange={set('phone')} placeholder="+234 801 000 0000" autoComplete="tel" />
                </Field>
                <Field label="LinkedIn URL">
                  <input className={INPUT} value={form.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/you" />
                </Field>
                <Field label="Portfolio / Website">
                  <input className={INPUT} value={form.portfolio} onChange={set('portfolio')} placeholder="yoursite.com" />
                </Field>
              </div>
              <Field label="Why PayyMe?" required>
                <textarea
                  className={`${INPUT} h-[100px] resize-none py-[12px]`}
                  value={form.why}
                  maxLength={1000}
                  onChange={set('why')}
                  placeholder="Tell us what excites you about this role and what you would bring to the team..."
                />
                <span className="self-end text-[11px] text-white/30">{form.why.length}/1000</span>
              </Field>
              <Field label="CV / Resume" required>
                <span className="flex cursor-pointer items-center gap-[16px] rounded-[12px] border border-dashed border-white/20 px-[20px] py-[20px] hover:border-brand">
                  <span className="flex size-[32px] items-center justify-center rounded-[8px] bg-white/8 text-white/70">
                    <UploadIcon size={18} />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[14px] font-medium text-white/70">{form.cv ? form.cv.name : 'Upload CV (PDF, DOC, DOCX)'}</span>
                    <span className="text-[11px] text-white/35">Max 5 MB</span>
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file && file.size <= 5 * 1024 * 1024) setForm({ ...form, cv: file })
                    }}
                  />
                </span>
              </Field>
              <label className="flex items-start gap-[12px] text-[13px] text-white/55">
                <input type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-[2px] size-[18px] accent-[#00a86b]" />
                <span>
                  I consent to PayyMe storing my data to process this application in accordance with their{' '}
                  <Link to="/legal#privacy" className="text-brand underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </>
          ) : (
            <dl className="grid gap-x-[24px] gap-y-[12px] rounded-[12px] border border-white/10 p-[20px] text-[14px] md:grid-cols-[160px_1fr]">
              {[
                ['Name', `${form.firstName} ${form.lastName}`],
                ['Email', form.email],
                ['Phone', form.phone],
                ['LinkedIn', form.linkedin || '—'],
                ['Portfolio', form.portfolio || '—'],
                ['CV', form.cv?.name],
                ['Why PayyMe?', form.why],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-white/40">{k}</dt>
                  <dd className="whitespace-pre-wrap text-white/85">{v}</dd>
                </div>
              ))}
              <p className="text-[12px] text-white/45 md:col-span-2">
                Sending opens your email app with these details addressed to {CAREERS_EMAIL}. Attach your CV before you send it.
              </p>
            </dl>
          )}

          <div className="flex gap-[12px]">
            <button
              type="button"
              onClick={() => (step === 3 ? setStep(2) : onClose())}
              className="h-[42px] cursor-pointer rounded-[12px] border border-white/15 px-[24px] text-[15px] text-white/80 hover:bg-white/5"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!ready}
              onClick={() => (step === 2 ? setStep(3) : send())}
              className="h-[42px] flex-1 cursor-pointer rounded-[12px] bg-brand text-[15px] font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:bg-[#0f4a35] disabled:text-white/40"
            >
              {step === 2 ? 'Review Application' : 'Send Application'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
