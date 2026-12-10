import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaqItem } from '../home/Faq.jsx'
import { FAQ_TOPICS } from '../../data/faq.js'

// The FAQ lives inside the blog page, behind the FAQ's button in the category
// row. The URL carries the state (/blog?faq, /blog?faq=2), laid out like
// payymenow.com/faq: topic cards, then one topic with the others beside it.
export const faqLink = (id = '') => `/blog?faq${id ? `=${id}` : ''}#faq`

function TopicCard({ topic }) {
  return (
    <Link
      to={faqLink(topic.id)}
      className="group flex items-center gap-[24px] rounded-[15px] border-[0.8px] border-white/10 bg-white/5 p-[24px] text-white transition hover:border-brand/60 hover:bg-white/8"
    >
      <div className="w-full">
        <div className="mb-[16px] flex size-[42px] items-center justify-center rounded-full bg-[#f5f5f5]">
          <img alt="" src={topic.icon} className="size-[24px]" />
        </div>
        <h3 className="text-[14px] font-semibold md:text-[16px]">{topic.title}</h3>
        <p className="mb-[12px] text-[12px] text-white/60 md:text-[14px]">FAQ’s and Common Issues</p>
      </div>
      <svg viewBox="0 0 8 16" fill="none" aria-hidden className="h-[16px] w-[8px] shrink-0 transition group-hover:translate-x-[3px]">
        <path d="m1 1 6 7-6 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  )
}

function Block({ block }) {
  if (block.h) return <h4 className="mb-[8px] text-[20px] font-semibold text-white md:text-[24px]">{block.h}</h4>
  if (block.list)
    return (
      <ul className="mb-[24px] ms-[20px] list-disc text-[16px] leading-[1.6] text-white/70">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  return <p className="mb-[24px] text-[16px] leading-[1.6] text-white/70">{block.p}</p>
}

function Topic({ topic }) {
  const [openIndex, setOpenIndex] = useState(null)
  const related = FAQ_TOPICS.filter((t) => t.id !== topic.id)

  return (
    <div className="flex flex-col gap-[40px] md:flex-row md:gap-[32px] xl:gap-[48px]">
      <article className="w-full">
        <Link to={faqLink()} className="mb-[16px] inline-block text-[14px] text-brand hover:underline">
          ← All FAQ topics
        </Link>
        <h3 className="mb-[16px] text-[24px] font-semibold text-white md:text-[30px] lg:text-[36px]">{topic.heading}</h3>
        <p className="mb-[24px] text-[14px] text-white/50">{topic.subtitle}</p>
        <img alt="" src={topic.image} className="mb-[24px] h-[250px] w-full rounded-[8px] object-cover" />
        {topic.blocks.map((b, i) => (
          <Block key={i} block={b} />
        ))}
        <div className="flex flex-col gap-[8px]">
          {topic.questions.map((item, i) => (
            <FaqItem key={item.q} item={item} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
          ))}
        </div>
      </article>
      <aside className="w-full">
        <h3 className="mb-[24px] text-[20px] font-semibold text-white sm:text-[24px] md:text-[30px] lg:text-[36px]">Related Articles</h3>
        <div className="flex flex-col gap-[16px]">
          {related.map((t) => (
            <TopicCard key={t.id} topic={t} />
          ))}
        </div>
      </aside>
    </div>
  )
}

export function FaqSection({ topicId }) {
  const topic = FAQ_TOPICS.find((t) => t.id === topicId)
  if (topic) return <Topic key={topic.id} topic={topic} />
  return (
    <div className="grid grid-cols-1 gap-[16px] pt-[40px] md:grid-cols-2 md:gap-[32px]">
      {FAQ_TOPICS.map((t) => (
        <TopicCard key={t.id} topic={t} />
      ))}
    </div>
  )
}
