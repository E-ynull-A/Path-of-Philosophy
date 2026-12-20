import { questions, type Question, type QuestionId } from './questionData'
import { href } from './router'
import type { Text } from './types'

/*
 * "Fəlsəfi mövzular" — the philosophical topics inside Learn.
 *
 * A topic is one of the big questions the app already has content for
 * (src/questionData.ts): no topic is listed without a real page behind it.
 * The question of God keeps its own, richer page (#/learn/god); the others
 * open their question page inside Learn (#/learn/topics/<id>).
 */

export type DomainIcon = 'being' | 'freedom' | 'ethics' | 'knowledge' | 'mind' | 'life'

/**
 * The areas of philosophical inquiry. Every big question has exactly one
 * primary area, so the directory never lists a question twice; cross-links
 * between questions live on the question pages ("related questions").
 */
export type TopicGroup = { id: string; icon: DomainIcon; title: Text; blurb: Text; topics: QuestionId[] }

export const topicGroups: TopicGroup[] = [
  {
    id: 'being',
    icon: 'being',
    title: { az: 'Varlıq və Tanrı', en: 'Being and God' },
    blurb: { az: 'Varlığın əsası və Tanrının mövcudluğu: lehinə və əleyhinə arqumentlər, iman və şübhə.', en: 'The ground of existence and whether God exists: arguments for and against, faith and doubt.' },
    topics: ['god'],
  },
  {
    id: 'freedom',
    icon: 'freedom',
    title: { az: 'Azadlıq və məsuliyyət', en: 'Freedom and responsibility' },
    blurb: { az: 'Seçimlərimiz həqiqətən bizimdirmi və etdiklərimizə görə cavabdehikmi.', en: 'Whether our choices are really ours, and whether we answer for what we do.' },
    topics: ['freedom'],
  },
  {
    id: 'ethics',
    icon: 'ethics',
    title: { az: 'Əxlaq və ədalət', en: 'Ethics and justice' },
    blurb: { az: 'Hərəkəti doğru edən nədir və ədalətli cəmiyyət necə qurulur.', en: 'What makes an act right, and what makes a society just.' },
    topics: ['ethics', 'justice'],
  },
  {
    id: 'knowledge',
    icon: 'knowledge',
    title: { az: 'Bilik və həqiqət', en: 'Knowledge and truth' },
    blurb: { az: 'Nəyi bilə bilərik, nəyə inanmağa haqqımız var və bunu necə yoxlayırıq.', en: 'What we can know, what we may believe, and how we check it.' },
    topics: ['knowledge'],
  },
  {
    id: 'mind',
    icon: 'mind',
    title: { az: 'İnsan və şüur', en: 'The self and the mind' },
    blurb: { az: '“Mən” nədir və zaman keçdikcə eyni insan qalırıqmı.', en: 'What the self is, and whether we remain the same person over time.' },
    topics: ['self'],
  },
  {
    id: 'life',
    icon: 'life',
    title: { az: 'Həyat və məna', en: 'Life and meaning' },
    blurb: { az: 'Həyatın mənası verilirmi, yaradılırmı, yoxsa heç yoxdur.', en: 'Whether life’s meaning is given, made, or absent.' },
    topics: ['meaning'],
  },
]

/**
 * The one question shown large at the top. It keeps its place in its area's
 * data, but the directory below leaves it out so it is never shown twice.
 */
export const featuredTopic: QuestionId = 'ethics'

export function topicHref(id: QuestionId): string {
  return id === 'god' ? href.god : href.topic(id)
}

export function topic(id: QuestionId): Question {
  const q = questions.find((x) => x.id === id)
  if (!q) throw new Error(`topic without a question: ${id}`)
  return q
}

export function groupOf(id: QuestionId): TopicGroup | undefined {
  return topicGroups.find((g) => g.topics.includes(id))
}
