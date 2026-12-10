import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { FaqSection, faqLink } from '../components/faq/FaqParts.jsx'
import { AuthorMeta, BlogCard, BlogCover, NewsletterBox } from '../components/blog/BlogParts.jsx'
import { ARTICLES, CATEGORIES } from '../data/blog.js'
import { BLOG_API_ENABLED, listBlogs, listCategories } from '../lib/blogApi.js'
import heroMockup from '../assets/blog/hero-mockup.webp'
import divider from '../assets/blog/divider.svg'
import searchIcon from '../assets/blog/search.svg'
import arrowRight from '../assets/blog/arrow-right.svg'

const PER_PAGE = 9

// Typing settles for a moment before the API is queried.
function useDebounced(value, ms = 300) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return v
}

// Bundled demo articles, filtered and paged in the browser (no API configured).
function useStaticArticles(category, query, page) {
  return useMemo(() => {
    const q = query.trim().toLowerCase()
    const results = ARTICLES.filter((a) => !a.featured)
      .filter((a) => category === 'All' || a.category === category)
      .filter((a) => !q || `${a.title} ${a.excerpt} ${a.author}`.toLowerCase().includes(q))
    return {
      categories: CATEGORIES,
      featured: ARTICLES.find((a) => a.featured),
      articles: results.slice((page - 1) * PER_PAGE, page * PER_PAGE),
      total: results.length,
      pages: Math.max(1, Math.ceil(results.length / PER_PAGE)),
      status: 'ready',
      retry: () => {},
    }
  }, [category, query, page])
}

// Published posts from the backend. On an unfiltered first page the newest post is featured.
function useApiArticles(category, query, page) {
  const search = useDebounced(query.trim())
  const [categories, setCategories] = useState(['All'])
  const [state, setState] = useState({ status: 'loading', articles: [], meta: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const ctrl = new AbortController()
    listCategories(ctrl.signal)
      .then((list) => setCategories(['All', ...list.map((c) => c.category)]))
      .catch(() => {})
    return () => ctrl.abort()
  }, [attempt])

  useEffect(() => {
    const ctrl = new AbortController()
    setState((s) => ({ ...s, status: 'loading' }))
    listBlogs({ page, limit: PER_PAGE, search, category: category === 'All' ? '' : category }, ctrl.signal)
      .then(({ articles, meta }) => setState({ status: 'ready', articles, meta }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', articles: [], meta: null })
      })
    return () => ctrl.abort()
  }, [category, search, page, attempt])

  const showFeatured = page === 1 && category === 'All' && !search
  const featured = showFeatured ? state.articles[0] : undefined
  return {
    categories,
    featured,
    articles: featured ? state.articles.slice(1) : state.articles,
    total: state.meta?.total ?? 0,
    pages: Math.max(1, state.meta?.totalPages ?? 1),
    status: state.status,
    retry: () => setAttempt((n) => n + 1),
  }
}

const useArticles = BLOG_API_ENABLED ? useApiArticles : useStaticArticles

function CardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-[20px]">
      <div className="h-[197.688px] rounded-[16px] border-[0.8px] border-white/8 bg-white/5" />
      <div className="h-[24px] w-3/4 rounded bg-white/8" />
      <div className="h-[40px] rounded bg-white/5" />
      <div className="h-[14px] w-1/2 rounded bg-white/5" />
    </div>
  )
}

export default function Blog() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const { categories, featured, articles, total, pages, status, retry } = useArticles(category, query, page)
  const filtering = category !== 'All' || query.trim() !== ''
  // ?faq swaps the articles for the FAQ topics; ?faq=2 opens one topic.
  const [params, setParams] = useSearchParams()
  const faqOpen = params.has('faq')

  const pick = (c) => {
    setCategory(c)
    setPage(1)
    if (faqOpen) setParams({})
  }

  const goTo = (n) => {
    setPage(n)
    document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pick(c)}
                className={`h-[33.6px] cursor-pointer rounded-full px-[16px] text-[14px] leading-[20px] transition ${
                  category === c && !faqOpen ? 'border-[0.8px] border-brand bg-brand text-white' : 'border border-white/30 text-white/55 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
            <Link
              to={faqLink()}
              className={`flex h-[33.6px] items-center rounded-full px-[16px] text-[14px] leading-[20px] transition ${
                faqOpen ? 'border-[0.8px] border-brand bg-brand text-white' : 'border border-white/30 text-white/55 hover:text-white'
              }`}
            >
              FAQ’s
            </Link>
          </div>
          <label className={`relative h-[37.6px] w-full max-w-[288px] ${faqOpen ? 'hidden' : ''}`}>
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

        {featured && !filtering && !faqOpen && (
          <Link to={`/blog/${featured.slug}`} className="group mt-[24px] grid items-center gap-[40px] pt-[16px] lg:grid-cols-[636px_523px]">
            <BlogCover article={featured} className="h-[300px] border-white/17 md:h-[420px]" />
            <div className="flex flex-col gap-[24px]">
              <p className="text-[12px] leading-[16px] tracking-[2.4px] text-white/50 uppercase">Featured · Latest release</p>
              <h2 className="text-[32px] leading-[1.1] font-bold text-white group-hover:text-[#d3f8e2] md:text-[48px] md:leading-[51.84px]">
                {featured.title}
              </h2>
              {featured.excerpt && <p className="max-w-[443px] text-[18px] leading-[29.25px] text-white/50">{featured.excerpt}</p>}
              <AuthorMeta article={featured} />
              <span className="flex items-center gap-[8px] text-[14px] leading-[20px] font-semibold text-[#00d488]">
                Read article
                <img alt="" src={arrowRight} className="size-[16px] transition group-hover:translate-x-[3px]" />
              </span>
            </div>
          </Link>
        )}
      </section>

      {faqOpen ? (
        <section id="faq" className="mx-auto mt-[24px] max-w-[1198px] scroll-mt-[24px] px-[16px] py-[56px] xl:px-[24px] xl:py-[80px]">
          <div className="mb-[32px] flex h-[44.8px] items-start border-b-[0.8px] border-white/8">
            <h2 className="text-[18px] leading-[28px] font-semibold text-white">Frequently asked questions</h2>
          </div>
          <FaqSection topicId={params.get('faq')} />
        </section>
      ) : (
      <section id="articles" className="mx-auto mt-[24px] max-w-[1198px] px-[16px] py-[56px] xl:px-[24px] xl:py-[80px]">
        <div className="flex h-[44.8px] items-start justify-between border-b-[0.8px] border-white/8">
          <p className="text-[18px] leading-[28px] font-semibold text-white">{category === 'All' ? 'All articles' : category}</p>
          {status === 'ready' && (
            <p className="pt-[4.8px] text-[14px] leading-[20px] text-white/50">
              {total} {total === 1 ? 'article' : 'articles'}
            </p>
          )}
        </div>
        {status === 'loading' ? (
          <div className="grid gap-[48px] pt-[40px] sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading articles">
            {Array.from({ length: 6 }, (_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="flex flex-col items-center gap-[16px] py-[80px] text-center">
            <p className="text-[16px] text-white/50">We couldn’t load articles right now.</p>
            <button
              type="button"
              onClick={retry}
              className="cursor-pointer rounded-[35px] bg-brand px-[24px] py-[7px] text-[16px] leading-[24px] font-semibold text-white hover:brightness-110"
            >
              Try again
            </button>
          </div>
        ) : articles.length ? (
          <div className="grid gap-[48px] pt-[40px] sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <BlogCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <p className="py-[80px] text-center text-[16px] text-white/50">
            {filtering ? 'No articles match your search.' : featured ? 'More articles are on the way.' : 'Articles are coming soon. Check back shortly.'}
          </p>
        )}
        {status !== 'error' && pages > 1 && (
          <div className="mt-[48px] flex flex-wrap justify-center gap-[12px]">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => goTo(n)}
                aria-current={n === page ? 'page' : undefined}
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
      )}

      <div className="mx-auto max-w-[1198px] px-[16px] xl:px-0">
        <NewsletterBox />
      </div>
    </PageShell>
  )
}
