import { useState } from 'react'
import { Link } from 'react-router-dom'
import { styleFor } from '../../data/blog.js'

export function CategoryTag({ category, className = '' }) {
  return (
    <span
      className={`absolute left-[16px] top-[16px] rounded-full border-[0.8px] border-white/10 bg-black/50 px-[10px] py-[4px] text-[11px] leading-[16.5px] font-semibold tracking-[1.98px] uppercase backdrop-blur-[8px] ${styleFor(category).text} ${className}`}
    >
      {category}
    </span>
  )
}

// The tinted glow, the category artwork and the tag, as every cover in the design.
export function BlogCover({ article, className = '' }) {
  const glow = styleFor(article.category).glow
  return (
    <div className={`relative overflow-hidden rounded-[16px] border-[0.8px] border-white/8 bg-[#0d0d0d] ${className}`}>
      <div
        className="absolute inset-0 opacity-60"
        style={{ backgroundImage: `radial-gradient(circle at 70% 30%, rgba(${glow},0.2) 0%, rgba(${glow},0) 60%)` }}
      />
      {article.coverInset ? (
        <div className={`absolute ${article.coverInset}`}>
          <img alt="" src={article.cover} className="block size-full max-w-none" />
        </div>
      ) : (
        <img alt="" src={article.cover} className="absolute inset-0 size-full max-w-none object-cover" />
      )}
      <CategoryTag category={article.category} />
    </div>
  )
}

export function BlogCard({ article }) {
  return (
    <Link to={`/blog/${article.slug}`} className="group flex flex-col gap-[20px]">
      <BlogCover article={article} className="h-[197.688px] transition group-hover:border-white/25" />
      <div className="flex flex-col gap-[12px]">
        <h3 className="text-[20px] leading-[27.5px] font-semibold text-white group-hover:text-[#d3f8e2]">{article.title}</h3>
        <p className="line-clamp-2 h-[45.5px] text-[14px] leading-[22.75px] text-white/45">{article.excerpt}</p>
        <p className="text-[12px] leading-[16px] text-white/30">
          {[article.author, article.date, article.read].filter(Boolean).join(' · ')}
        </p>
      </div>
    </Link>
  )
}

export function AuthorMeta({ article, size = 'md' }) {
  return (
    <div className="flex items-center gap-[12px]">
      <span className="flex size-[32px] items-center justify-center rounded-full bg-[#f97316] text-[14px] leading-[21px] font-semibold text-white">
        {article.initials}
      </span>
      <span className="flex flex-col">
        <span className={`leading-[20px] text-white/80 ${size === 'sm' ? 'text-[12px]' : 'text-[14px]'}`}>{article.author}</span>
        <span className="text-[12px] leading-[16px] text-white/35">
          {[article.date, article.read].filter(Boolean).join(' · ')}
        </span>
      </span>
    </div>
  )
}

export function NewsletterBox() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <section className="relative overflow-hidden rounded-[24px] border-[0.9px] border-white/31 bg-[#0d0d0d] px-[24px] py-[40px] md:px-[57.9px] md:py-[55.9px]">
      <div className="absolute left-[876.7px] top-[-5.6px] size-[320px] rounded-full bg-[rgba(0,168,107,0.15)] blur-[100px]" />
      <div className="relative flex flex-col gap-[24px] lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[482.4px]">
          <p className="text-[11px] leading-[16.5px] tracking-[1.65px] text-brand uppercase">Newsletter</p>
          <h2 className="pt-[16px] text-[28px] leading-[1.25] font-bold text-white md:text-[36px] md:leading-[45px]">
            One email a month.
            <br />
            Only the good stuff.
          </h2>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!email) return
            setDone(true)
            setEmail('')
          }}
          className="flex h-[49.6px] w-full items-center justify-between gap-[12px] rounded-[32px] border-[0.8px] border-white/10 bg-white/5 pl-[16px] pr-[6px] lg:w-[482.4px]"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={done ? 'Thanks for subscribing!' : 'you@company.com'}
            aria-label="Email address"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-white/30"
          />
          <button type="submit" className="cursor-pointer rounded-[35px] bg-brand px-[24px] py-[7px] text-[16px] leading-[24px] font-semibold text-white hover:brightness-110">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}
