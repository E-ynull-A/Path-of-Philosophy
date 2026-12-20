import { lazy, Suspense, type CSSProperties, type ReactNode } from 'react'
import { absolute } from './assetUrl'
import { domainVisuals } from './domainVisuals'
import { lib, sp, tp, t } from './copy'
import type { Progress } from './progress'
import { findQuestion } from './questionData'
import { href } from './router'
import { featuredTopic, groupOf, topic, topicGroups, topicHref, type DomainIcon } from './topicsData'
import type { Lang } from './types'

/*
 * #/learn/topics — the philosophical topics inside Learn, as an atlas: one
 * featured question, then the areas of philosophy with their questions. A topic opens its real page: the question
 * of God its own page, the others their question page (inside Learn).
 */

/** Learn › Philosophical topics › <current> */
export function TopicCrumbs({ lang, current }: { lang: Lang; current: string }) {
  return (
    <nav className="tp-crumbs" aria-label={t(lang, sp.crumbs)}>
      <ol>
        <li>
          <a href={href.learn}>{t(lang, lib.title)}</a>
        </li>
        <li>
          <a href={href.topics}>{t(lang, tp.title)}</a>
        </li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  )
}

/** Line drawings for the areas — one per area, in the same stroke style. */
function DomainGlyph({ icon }: { icon: DomainIcon }) {
  const paths: Record<DomainIcon, ReactNode> = {
    // the ground of being: a source of light
    being: (
      <>
        <circle cx="12" cy="12" r="3.2" />
        <circle cx="12" cy="12" r="6.6" strokeDasharray="1.2 2.2" />
        <path d="M12 1.8v2.6M12 19.6v2.6M1.8 12h2.6M19.6 12h2.6M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8" />
      </>
    ),
    // freedom: a bird taking off
    freedom: (
      <>
        <circle cx="12" cy="6.3" r="1.3" />
        <path d="M12 7.8v7.4M10.3 17.6 12 15.2l1.7 2.4" />
        <path d="M11.6 9.6C9.8 7.2 6.6 6 2.5 6.6c2.4.9 4 2.4 4.9 4.6 1.4-.4 2.9-.3 4.2.6M12.4 9.6c1.8-2.4 5-3.6 9.1-3-2.4.9-4 2.4-4.9 4.6-1.4-.4-2.9-.3-4.2.6" />
        <path d="M5 20.5h14" opacity=".45" />
      </>
    ),
    // ethics and justice: the scales
    ethics: (
      <>
        <path d="M12 3.5v16.5M8 20h8M4.5 7.5h15" />
        <circle cx="12" cy="4.6" r="1.1" />
        <path d="M6.5 7.5 3.8 13.5h5.4zM17.5 7.5l-2.7 6h5.4zM3.8 13.5a2.7 2.7 0 0 0 5.4 0M14.8 13.5a2.7 2.7 0 0 0 5.4 0" />
      </>
    ),
    // knowledge: an open book with light above it
    knowledge: <path d="M12 7c-2.2-1.6-5-2-8-1.4v12.2c3-.6 5.8-.2 8 1.4 2.2-1.6 5-2 8-1.4V5.6c-3-.6-5.8-.2-8 1.4zM12 7v12.2M12 4.2V2.5M9.2 4.6 8.4 3.2M14.8 4.6l.8-1.4" />,
    // the self: a head with a spiral of thought
    mind: (
      <>
        <path d="M9 20.5v-3.2C6.4 16 4.8 13.6 4.8 10.6 4.8 6.6 8 3.5 12 3.5s7.2 3 7.2 6.9c0 1.2-.3 2.2-.9 3.1l1.2 2.7h-2.1v2.4a1.6 1.6 0 0 1-1.6 1.6H13" />
        <path d="M12.4 10.4a.9.9 0 1 0-.9.9 2 2 0 0 0 2-2 3 3 0 0 0-3-3 4 4 0 0 0-4 4" />
      </>
    ),
    // life and meaning: a tree
    life: (
      <>
        <path d="M12 21.5v-9M12 16l-3.2-2.6M12 14.2l3-2.4M7.5 21.5h9" />
        <path d="M8.4 14.2A4 4 0 0 1 6.5 6.8a5.5 5.5 0 0 1 10.6-.4 3.9 3.9 0 0 1-1.4 7.8" />
        <path d="M3.5 21.5c2-1 4-1.4 6-1.2M20.5 21.5c-2-1-4-1.4-6-1.2" opacity=".55" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
      {paths[icon]}
    </svg>
  )
}

export function TopicsIndex({ lang }: { lang: Lang }) {
  const featured = topic(featuredTopic)
  const featuredGroup = groupOf(featuredTopic)
  const style = { '--tp-img': `url("${absolute('photos/bg/journey-lg.webp')}")`, '--tp-img-sm': `url("${absolute('photos/bg/journey-sm.webp')}")` } as CSSProperties
  return (
    <div className="tp">
      {/* one question, large: the way in */}
      <section className="tp-feature" style={style} aria-labelledby="tp-feature-title">
        <div className="tp-feature-in">
          <p className="tp-kick">{t(lang, tp.bigQuestion)}{featuredGroup && <> · {t(lang, featuredGroup.title)}</>}</p>
          <h2 id="tp-feature-title">{t(lang, featured.title)}</h2>
          <p className="tp-feature-text">{t(lang, featured.short)}</p>
          <a className="tp-start" href={topicHref(featuredTopic)}>
            {t(lang, tp.start)} <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* every area as one card — icon and name only; the whole card opens the area's question
          (the featured one is not repeated) */}
      <h2 className="tp-areas-title">{t(lang, tp.areas)}</h2>
      <ul className="tp-areas">
        {topicGroups.map((group) => {
          const id = group.topics.find((x) => x !== featuredTopic)
          if (!id) return null
          const pic = domainVisuals[group.icon]
          const look = {
            '--tp-area-img': `url("${absolute(pic.src)}")`,
            '--tp-area-img-sm': `url("${absolute(pic.srcSm)}")`,
            '--tp-area-pos': pic.pos,
          } as CSSProperties
          return (
            <li key={group.id}>
              <a className={`tp-area ${group.icon}`} style={look} href={topicHref(id)}>
                <span className="tp-glyph">
                  <DomainGlyph icon={group.icon} />
                </span>
                <h3>{t(lang, group.title)}</h3>
              </a>
            </li>
          )
        })}
      </ul>
      <p className="tp-foot">{t(lang, tp.foot)}</p>
    </div>
  )
}

const TopicInquiry = lazy(() => import('./TopicInquiry'))

/** One topic inside Learn: the research page, with the Learn breadcrumb. */
export function TopicPage({ id, lang, solved }: { id: string; lang: Lang; progress?: Progress; solved: string[] }) {
  const q = findQuestion(id)
  if (!q) return null
  return (
    <Suspense
      fallback={
        <p className="page-loading" role="status">
          {t(lang, lib.loading)}
        </p>
      }
    >
      <TopicInquiry key={q.id} question={q} lang={lang} solved={solved} crumbs={<TopicCrumbs lang={lang} current={t(lang, q.title)} />} />
    </Suspense>
  )
}
