export const CATEGORIES = ['All', 'Product', 'Engineering', 'Guides', 'Security', 'Company']

// Tag text colour and the tint of the glow behind each cover.
export const CATEGORY_STYLE = {
  Product: { text: 'text-[#00d488]', glow: '0,212,136' },
  Engineering: { text: 'text-[#7dd3fc]', glow: '125,211,252' },
  Guides: { text: 'text-[#fbbf24]', glow: '251,191,36' },
  Security: { text: 'text-[#f472b6]', glow: '244,114,182' },
  Company: { text: 'text-[#c4b5fd]', glow: '196,181,253' },
}

// Backend categories are free text: match case-insensitively, fall back to Product's look.
export const styleFor = (category = '') =>
  CATEGORY_STYLE[Object.keys(CATEGORY_STYLE).find((k) => k.toLowerCase() === String(category).toLowerCase())] ||
  CATEGORY_STYLE.Product


// Articles come from the backend (lib/blogApi.js). There are no bundled demo
// articles: without an API the blog shows its "coming soon" message.
export const ARTICLES = []
