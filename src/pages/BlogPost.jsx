import { Link, Navigate, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { AuthorMeta, BlogCard, BlogCover, NewsletterBox } from '../components/blog/BlogParts.jsx'
import { ARTICLES, CATEGORY_STYLE } from '../data/blog.js'

export default function BlogPost() {
  const { slug } = useParams()
  const article = ARTICLES.find((a) => a.slug === slug)
  if (!article) return <Navigate to="/blog" replace />

  const body = article.body || [article.excerpt]
  const more = ARTICLES.filter((a) => a.slug !== slug).slice(0, 6)

  return (
    <PageShell>
      <article className="mx-auto mt-[40px] max-w-[1201px] px-[16px] xl:mt-[56px] xl:px-0">
        <Link to="/blog" className="text-[12px] leading-[16px] text-white/50 hover:text-white">
          ‹&nbsp;&nbsp;All articles
        </Link>
        <p className={`mt-[16px] text-[11px] leading-[16.5px] font-semibold tracking-[1.98px] uppercase ${CATEGORY_STYLE[article.category].text}`}>
          {article.category}
        </p>
        <h1 className="mt-[16px] max-w-[1007px] text-[36px] leading-[1.35] font-bold text-white md:text-[60px]">{article.title}</h1>
        <p className="mt-[24px] max-w-[1007px] text-[18px] leading-[1.6] text-white/50">{article.excerpt}</p>
        <div className="mt-[24px]">
          <AuthorMeta article={article} size="sm" />
        </div>

        <BlogCover article={article} className="mt-[40px] h-[260px] border-white/17 md:h-[463px]" />

        <div className="mx-auto mt-[64px] max-w-[996px] space-y-[20px] text-[16px] leading-[1.75] text-white/75 md:text-[18px]">
          {body.map((p, i) => (
            <p key={i} className={i === 0 ? 'text-white' : ''}>
              {p}
            </p>
          ))}
        </div>
        <div className="mx-auto mt-[40px] flex max-w-[996px] items-center justify-between border-t-[0.8px] border-white/10 pt-[24px]">
          <AuthorMeta article={article} size="sm" />
          {article.role && <span className="text-[12px] text-white/35">{article.role}</span>}
        </div>

        <section className="mt-[48px]">
          <p className="text-[11px] leading-[16.5px] tracking-[1.65px] text-brand uppercase">Keep reading</p>
          <div className="grid gap-[48px] pt-[24px] sm:grid-cols-2 lg:grid-cols-3">
            {more.map((a) => (
              <BlogCard key={a.slug} article={a} />
            ))}
          </div>
        </section>

        <div className="mt-[64px]">
          <NewsletterBox />
        </div>
      </article>
    </PageShell>
  )
}
