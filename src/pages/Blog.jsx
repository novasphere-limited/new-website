import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { AuthorMeta, BlogCard, BlogCover, NewsletterBox } from '../components/blog/BlogParts.jsx'
import { ARTICLES, CATEGORIES } from '../data/blog.js'
import heroMockup from '../assets/blog/hero-mockup.webp'
import divider from '../assets/blog/divider.svg'
import searchIcon from '../assets/blog/search.svg'
import arrowRight from '../assets/blog/arrow-right.svg'

const PER_PAGE = 9

export default function Blog() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const featured = ARTICLES.find((a) => a.featured)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ARTICLES.filter((a) => !a.featured)
      .filter((a) => category === 'All' || a.category === category)
      .filter((a) => !q || `${a.title} ${a.excerpt} ${a.author}`.toLowerCase().includes(q))
  }, [category, query])

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const pick = (c) => {
    setCategory(c)
    setPage(1)
  }

  return (
    <PageShell>
      <section className="mx-auto mt-[40px] flex max-w-[1440px] flex-col items-center xl:mt-[56px]">
        <div className="flex w-full max-w-[1183px] flex-col items-center gap-[40px] px-[16px] lg:flex-row lg:gap-[119px] xl:px-0">
          <div className="flex max-w-[631px] flex-col gap-[8px]">
            <p className="text-[11px] leading-[16.5px] tracking-[1.65px] text-brand uppercase">The PayyMe Journal</p>
            <h1 className="max-w-[620px] text-[40px] leading-[1.35] font-semibold text-brand-50 md:text-[60px]">News and guides from PayyMe</h1>
            <p className="text-[18px] leading-[1.5] text-[#a7aaaf] lowercase">
              Read PayyMe product updates, payment guides and stories from our engineering team.
            </p>
          </div>
          <div className="relative h-[398.591px] w-full max-w-[444px] shrink-0 overflow-hidden rounded-[22.563px]">
            <img alt="" src={heroMockup} className="absolute left-[-32.61%] top-[-9.36%] h-[109.28%] w-[147.1%] max-w-none" />
          </div>
        </div>
        <img alt="" src={divider} className="h-px w-full" />
      </section>

      <section className="mx-auto mt-[40px] max-w-[1199px] px-[16px] xl:mt-[58px] xl:px-0">
        <div className="flex flex-col items-center gap-[16px] px-[24px] py-[16px] lg:flex-row lg:justify-between">
          <div className="flex flex-wrap justify-center gap-[12px]">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pick(c)}
                className={`h-[33.6px] cursor-pointer rounded-full px-[16px] text-[14px] leading-[20px] transition ${
                  category === c ? 'border-[0.8px] border-brand bg-brand text-white' : 'border border-white/30 text-white/55 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative h-[37.6px] w-full max-w-[288px]">
            <img alt="" src={searchIcon} className="absolute left-[12px] top-[10.8px] size-[16px]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder="Search articles"
              className="h-full w-full rounded-full border-[0.8px] border-white/30 bg-white/5 pl-[36px] pr-[16px] text-[14px] text-white outline-none placeholder:text-white/30 focus:border-brand"
            />
          </label>
        </div>

        {featured && category === 'All' && !query && (
          <Link to={`/blog/${featured.slug}`} className="group mt-[24px] grid items-center gap-[40px] pt-[16px] lg:grid-cols-[636px_523px]">
            <BlogCover article={featured} className="h-[300px] border-white/17 md:h-[420px]" />
            <div className="flex flex-col gap-[24px]">
              <p className="text-[12px] leading-[16px] tracking-[2.4px] text-white/50 uppercase">Featured · Latest release</p>
              <h2 className="text-[32px] leading-[1.1] font-bold text-white group-hover:text-[#d3f8e2] md:text-[48px] md:leading-[51.84px]">
                {featured.title}
              </h2>
              <p className="max-w-[443px] text-[18px] leading-[29.25px] text-white/50">{featured.excerpt}</p>
              <AuthorMeta article={featured} />
              <span className="flex items-center gap-[8px] text-[14px] leading-[20px] font-semibold text-[#00d488]">
                Read article
                <img alt="" src={arrowRight} className="size-[16px] transition group-hover:translate-x-[3px]" />
              </span>
            </div>
          </Link>
        )}
      </section>

      <section id="articles" className="mx-auto mt-[24px] max-w-[1198px] px-[16px] py-[56px] xl:px-[24px] xl:py-[80px]">
        <div className="flex h-[44.8px] items-start justify-between border-b-[0.8px] border-white/8">
          <p className="text-[18px] leading-[28px] font-semibold text-white">{category === 'All' ? 'All articles' : category}</p>
          <p className="pt-[4.8px] text-[14px] leading-[20px] text-white/50">
            {results.length} {results.length === 1 ? 'article' : 'articles'}
          </p>
        </div>
        {shown.length ? (
          <div className="grid gap-[48px] pt-[40px] sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((a) => (
              <BlogCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <p className="py-[80px] text-center text-[16px] text-white/50">No articles match your search.</p>
        )}
        {pages > 1 && (
          <div className="mt-[48px] flex justify-center gap-[12px]">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`size-[32px] cursor-pointer rounded-full border text-[14px] ${
                  n === page ? 'border-brand-600 bg-[#2c2c2c] font-medium text-brand-600' : 'border-[rgba(223,227,232,0.24)] bg-[#3b3a3a] text-[#a7aaaf]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </section>

      <div className="mx-auto max-w-[1198px] px-[16px] xl:px-0">
        <NewsletterBox />
      </div>
    </PageShell>
  )
}
