// Public, no-auth blog API on the PayyMe backend.
// VITE_API_BASE_URL must include the `/api` prefix, e.g. https://test.api.payymenow.com/api
// (a trailing slash is fine). Vite inlines it at build time, so changing it needs a rebuild.
import coverFeatured from '../assets/blog/cover-featured.svg'
import coverEngineering from '../assets/blog/cover-engineering.svg'
import coverGuides from '../assets/blog/cover-guides.svg'
import coverSecurity from '../assets/blog/cover-security.svg'
import coverCompany from '../assets/blog/cover-company.svg'
import coverProduct from '../assets/blog/cover-product.svg'

const RAW_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim()
const BASE = RAW_BASE.replace(/\/+$/, '')

// Without a base URL the blog shows the bundled demo articles instead.
export const BLOG_API_ENABLED = Boolean(BASE)

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

async function request(path, params, signal) {
  const url = new URL(`${BASE}/${path}`)
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v)
  })
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new ApiError(`Request failed (${res.status})`, res.status)
  return res.json()
}

// Generic artwork for posts without an uploaded cover image.
const FALLBACK_COVERS = {
  product: coverProduct,
  engineering: coverEngineering,
  guides: coverGuides,
  security: coverSecurity,
  company: coverCompany,
}

const initialsOf = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'P'

const formatDate = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const readTime = (html) => {
  if (!html) return ''
  const words = html.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 220))} min read`
}

// Map an API post onto the shape the blog components already render.
export function toArticle(post) {
  const category = post.category || 'Product'
  return {
    id: post.id,
    slug: post.id,
    category,
    tag: post.tag,
    title: post.title,
    excerpt: post.excerpt || '',
    author: post.author || 'PayyMe Team',
    initials: initialsOf(post.author || 'PayyMe Team'),
    date: formatDate(post.publishedAt),
    read: readTime(post.content),
    cover: post.coverImageUrl || FALLBACK_COVERS[category.toLowerCase()] || coverFeatured,
    content: post.content,
  }
}

export async function listBlogs({ page = 1, limit = 9, search = '', category = '' } = {}, signal) {
  const res = await request('blogs', { page, limit, search, category }, signal)
  return {
    articles: (res?.data || []).map(toArticle),
    meta: res?.meta || { total: 0, page, limit, totalPages: 0 },
  }
}

export async function listCategories(signal) {
  const res = await request('blogs/categories', null, signal)
  return (Array.isArray(res) ? res : []).filter((c) => c?.category && c.count > 0)
}

export async function getBlog(id, signal) {
  return toArticle(await request(`blogs/${encodeURIComponent(id)}`, null, signal))
}

// Minimal clean-up of editor HTML: drop executable/embedding elements, inline event
// handlers and script URLs. The content is authored by staff, so this is a safety net.
const DROP_TAGS = 'script,style,iframe,object,embed,form,input,button,textarea,select,link,meta,base,frame,frameset'
const URL_ATTRS = ['href', 'src', 'xlink:href', 'action', 'formaction', 'poster', 'background']

export function sanitizeHtml(html) {
  if (!html || typeof DOMParser === 'undefined') return ''
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html')
  doc.body.querySelectorAll(DROP_TAGS).forEach((el) => el.remove())
  doc.body.querySelectorAll('*').forEach((el) => {
    for (const attr of [...el.attributes]) {
      const name = attr.name.toLowerCase()
      const value = attr.value.replace(/[\s\u0000-\u001f]+/g, '').toLowerCase()
      if (name.startsWith('on') || name === 'srcdoc') el.removeAttribute(attr.name)
      else if (URL_ATTRS.includes(name) && /^(javascript|vbscript):/.test(value)) el.removeAttribute(attr.name)
      else if (URL_ATTRS.includes(name) && value.startsWith('data:') && !value.startsWith('data:image/')) el.removeAttribute(attr.name)
      else if (name === 'srcset' && /(javascript|vbscript):/.test(value)) el.removeAttribute(attr.name)
    }
    if (el.tagName === 'A' && el.getAttribute('target') === '_blank') el.setAttribute('rel', 'noopener noreferrer')
  })
  return doc.body.innerHTML
}
