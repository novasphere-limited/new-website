import PageShell from '../components/PageShell.jsx'
import { FaqHero, JournalTabs, TopicCard } from '../components/faq/FaqParts.jsx'
import { FAQ_TOPICS } from '../data/faq.js'

export default function Faq() {
  return (
    <PageShell>
      <div className="px-[16px] xl:px-0">
        <FaqHero />
        <div className="mx-auto max-w-[1199px]">
          <JournalTabs className="mt-[32px] mb-[24px] sm:mb-[40px] lg:mb-[68px]" />
          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 md:gap-[32px]">
            {FAQ_TOPICS.map((t) => (
              <TopicCard key={t.id} topic={t} />
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  )
}
