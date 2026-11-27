import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { AuthorMeta, BlogCard, BlogCover, NewsletterBox } from '../components/blog/BlogParts.jsx'
import { ARTICLES, styleFor } from '../data/blog.js'
import { BLOG_API_ENABLED, getBlog, listBlogs, sanitizeHtml } from '../lib/blogApi.js'

// Bundled demo article by slug (no API configured).
function useStaticPost(id) {
  return useMemo(() => {
    const article = ARTICLES.find((a) => a.slug === id)
    return {
      status: article ? 'ready' : 'notfound',
      article,
      more: ARTICLES.filter((a) => a.slug !== id).slice(0, 6),
      retry: () => {},
    }
  }, [id])
}

function useApiPost(id) {
  const [state, setState] = useState({ status: 'loading', article: null })
  const [more, setMore] = useState([])
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const ctrl = new AbortController()
    setState({ status: 'loading', article: null })
    getBlog(id, ctrl.signal)
      .then((article) => setState({ status: 'ready', article }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        // 400 = not a valid id, 404 = missing or unpublished.
        setState({ status: err.status === 404 || err.status === 400 ? 'notfound' : 'error', article: null })
      })
    return () => ctrl.abort()
  }, [id, attempt])

  useEffect(() => {
    const ctrl = new AbortController()
    listBlogs({ page: 1, limit: 7 }, ctrl.signal)
      .then(({ articles }) => setMore(articles.filter((a) => a.id !== id).slice(0, 6)))
      .catch(() => setMore([]))
    return () => ctrl.abort()
  }, [id])

  return { ...state, more, retry: () => setAttempt((n) => n + 1) }
}

const usePost = BLOG_API_ENABLED ? useApiPost : useStaticPost

function BackLink() {
  return (
    <Link to="/blog" className="text-[12px] leading-[16px] text-white/50 hover:text-white">
      ‹&nbsp;&nbsp;All articles
    </Link>
  )
}

function Message({ title, children }) {
  return (
    <div className="flex flex-col items-start gap-[16px] py-[80px]">
      <h1 className="text-[36px] leading-[1.35] font-bold text-white md:text-[48px]">{title}</h1>
      {children}
    </div>
  )
}

export default function BlogPost() {
  const { id } = useParams()
  const { status, article, more, retry } = usePost(id)
  const html = useMemo(() => (article?.content ? sanitizeHtml(article.content) : ''), [article])

  useEffect(() => {
    if (!article?.title) return
    const previous = document.title
    document.title = `${article.title} | PayyMe`
    return () => {
      document.title = previous
    }
  }, [article])

  return (
    <PageShell>
      <article className="mx-auto mt-[40px] max-w-[1201px] px-[16px] xl:mt-[56px] xl:px-0">
        <BackLink />

        {status === 'loading' && (
          <div className="animate-pulse" aria-busy="true" aria-label="Loading article">
            <div className="mt-[16px] h-[16px] w-[100px] rounded bg-white/8" />
            <div className="mt-[16px] h-[56px] max-w-[800px] rounded bg-white/8" />
            <div className="mt-[24px] h-[24px] max-w-[600px] rounded bg-white/5" />
            <div className="mt-[40px] h-[260px] rounded-[16px] bg-white/5 md:h-[463px]" />
          </div>
        )}

        {status === 'notfound' && (
          <Message title="Article not found">
            <p className="text-[18px] leading-[1.6] text-white/50">This article doesn’t exist or is no longer available.</p>
            <Link to="/blog" className="rounded-[35px] bg-brand px-[24px] py-[7px] text-[16px] leading-[24px] font-semibold text-white hover:brightness-110">
              Back to the blog
            </Link>
          </Message>
        )}

        {status === 'error' && (
          <Message title="Something went wrong">
            <p className="text-[18px] leading-[1.6] text-white/50">We couldn’t load this article right now.</p>
            <button
              type="button"
              onClick={retry}
              className="cursor-pointer rounded-[35px] bg-brand px-[24px] py-[7px] text-[16px] leading-[24px] font-semibold text-white hover:brightness-110"
            >
              Try again
            </button>
          </Message>
        )}

        {status === 'ready' && article && (
          <>
            <p className={`mt-[16px] text-[11px] leading-[16.5px] font-semibold tracking-[1.98px] uppercase ${styleFor(article.category).text}`}>
              {article.category}
              {article.tag && <span className="text-white/35"> · {article.tag}</span>}
            </p>
            <h1 className="mt-[16px] max-w-[1007px] text-[36px] leading-[1.35] font-bold text-white md:text-[60px]">{article.title}</h1>
            {article.excerpt && <p className="mt-[24px] max-w-[1007px] text-[18px] leading-[1.6] text-white/50">{article.excerpt}</p>}
            <div className="mt-[24px]">
              <AuthorMeta article={article} size="sm" />
            </div>

            <BlogCover article={article} className="mt-[40px] h-[260px] border-white/17 md:h-[463px]" />

            {html ? (
              <div
                className="blog-content mx-auto mt-[64px] max-w-[996px] text-[16px] leading-[1.75] text-white/75 md:text-[18px]"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            ) : (
              <div className="mx-auto mt-[64px] max-w-[996px] space-y-[20px] text-[16px] leading-[1.75] text-white/75 md:text-[18px]">
                {(article.body || [article.excerpt]).filter(Boolean).map((p, i) => (
                  <p key={i} className={i === 0 ? 'text-white' : ''}>
                    {p}
                  </p>
                ))}
              </div>
            )}
            <div className="mx-auto mt-[40px] flex max-w-[996px] items-center justify-between border-t-[0.8px] border-white/10 pt-[24px]">
              <AuthorMeta article={article} size="sm" />
              {article.role && <span className="text-[12px] text-white/35">{article.role}</span>}
            </div>
          </>
        )}

        {status !== 'loading' && more.length > 0 && (
          <section className="mt-[48px]">
            <p className="text-[11px] leading-[16.5px] tracking-[1.65px] text-brand uppercase">Keep reading</p>
            <div className="grid gap-[48px] pt-[24px] sm:grid-cols-2 lg:grid-cols-3">
              {more.map((a) => (
                <BlogCard key={a.slug} article={a} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-[64px]">
          <NewsletterBox />
        </div>
      </article>
    </PageShell>
  )
}
