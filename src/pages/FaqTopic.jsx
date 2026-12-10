import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell.jsx'
import { FaqHero, JournalTabs, TopicCard } from '../components/faq/FaqParts.jsx'
import { FaqItem } from '../components/home/Faq.jsx'
import { FAQ_TOPICS } from '../data/faq.js'

function Block({ block }) {
  if (block.h) return <h3 className="mb-[8px] text-[20px] font-medium text-white md:text-[24px]">{block.h}</h3>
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

// One topic from /faq: the article on the left, the other topics on the right
// (stacked under it on phones), as on payymenow.com/faq/:id.
export default function FaqTopic() {
  const { id } = useParams()
  const [openIndex, setOpenIndex] = useState(null)
  const topic = FAQ_TOPICS.find((t) => t.id === id)
  if (!topic) return <Navigate to="/faq" replace />
  const related = FAQ_TOPICS.filter((t) => t.id !== id)

  return (
    <PageShell>
      <div className="px-[16px] xl:px-0">
        <FaqHero />
        <div className="mx-auto max-w-[1199px]">
          <JournalTabs className="mt-[32px] mb-[24px] sm:mb-[40px] lg:mb-[68px]" />
          <div className="flex flex-col gap-[40px] md:flex-row md:gap-[32px] xl:gap-[48px]">
            <article className="w-full">
              <h2 className="mb-[24px] text-[24px] font-medium text-white md:text-[30px] lg:text-[36px] xl:text-[48px]">{topic.heading}</h2>
              <p className="mb-[32px] text-[14px] text-white/50">{topic.subtitle}</p>
              <img alt="" src={topic.image} className="mb-[24px] h-[250px] w-full rounded-[8px] object-cover" />
              {topic.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
              {topic.questions.length > 0 && (
                <div className="mt-[8px] flex flex-col gap-[8px]">
                  {topic.questions.map((item, i) => (
                    <FaqItem key={item.q} item={item} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
                  ))}
                </div>
              )}
            </article>
            <aside className="w-full">
              <h2 className="mb-[24px] text-[20px] font-medium text-white sm:text-[24px] md:text-[30px] lg:text-[36px] xl:text-[48px]">Related Articles</h2>
              <div className="flex flex-col gap-[16px]">
                {related.map((t) => (
                  <TopicCard key={t.id} topic={t} />
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
