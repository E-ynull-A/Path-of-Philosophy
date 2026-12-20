import { useEffect, useState } from 'react'

/*
 * Tiny hash router. Three sections — "Questions" (Suallar), "Play" (Sına)
 * and "Learn" (Öyrən):
 *
 *   #/                         home: the personal dashboard
 *   #/saved                    pages saved with ☆
 *   #/recent                   recently opened pages
 *   #/universe                 the philosophy universe (schools and philosophers)
 *   #/learn/people/<id>        (older address) = #/learn/p/<id>
 *   #/learn/compare/<a,b,c>    two or three philosophers side by side
 *   #/learn/schools/<id>       one school: the full article page
 *   #/learn/schools/compare/<a,b,c>  two or three schools side by side
 *   #/journal                  the personal philosophy journal (old address: #/journey/journal)
 *   #/questions                the big questions
 *   #/questions/<id>           one question (ethics, god, self, …)
 *   #/play                     play hub
 *   #/play                     → #/play/challenge (the first of Play's three tabs)
 *   #/play/stories             Play › Story tab: the story shelf
 *   #/play/story               the story itself (the reader)
 *   #/play/experiments         thought experiments
 *   #/play/experiments/<id>    open one experiment (then back to #/play/experiments)
 *   #/play/challenge           "Challenge my thinking" — list
 *   #/play/challenge/<id>      one challenge
 *   #/learn                    schools (default Learn tab)
 *   #/learn/people             philosophers
 *   #/learn/topics             philosophical topics (the big questions, grouped)
 *   #/learn/topics/<id>        one topic (its question page, inside Learn)
 *   #/learn/topics/god         = #/learn/god (the topic with its own page)
 *   #/learn/god                the question of God
 *   #/learn/god/v/<viewId>     one view (theism, atheism, …)
 *   #/learn/god/a/<argId>      one argument
 *   #/learn/glossary           glossary
 *   #/learn/glossary/<id>      glossary, opened at one concept
 *   #/learn/reasoning          reasoning lessons
 *   #/learn/reasoning/<id>     one lesson
 *   #/learn/credits            photo sources and licences
 *   #/learn/s/<schoolId>       one school (older address, same page)
 *   #/learn/p/<personId>       one philosopher: the profile (overview)
 *   #/learn/p/<personId>/<cat> the profile at one category (bio, philosophy, ideas, works, links, critique)
 *
 * Old links (#/library/…) still work. The journey section was removed: #/journey and its chapter
 * addresses open the home page. Hash routing works on any static host.
 */

export type LearnTab = 'schools' | 'people' | 'topics' | 'god' | 'reasoning' | 'glossary' | 'credits'
export type PlayMode = 'main' | 'problems'

export type Route =
  | { view: 'home' }
  | { view: 'journal' }
  | { view: 'play'; mode?: PlayMode; open?: string; shelf?: 'stories' }
  | { view: 'questions' }
  | { view: 'question'; id: string }
  | { view: 'challenge'; id?: string }
  | { view: 'lesson'; id: string }
  | { view: 'learn'; tab: LearnTab; focus?: string }
  | { view: 'saved' }
  | { view: 'recent' }
  | { view: 'universe' }
  | { view: 'compare'; ids: string[] }
  | { view: 'school-compare'; ids: string[] }
  | { view: 'school'; id: string }
  | { view: 'person'; id: string; cat?: string }
  | { view: 'god-view'; id: string }
  | { view: 'god-arg'; id: string }

const learnTabs: LearnTab[] = ['schools', 'people', 'topics', 'god', 'reasoning', 'glossary', 'credits']

export function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [section, a, b] = parts
  if (section === 'journal') return { view: 'journal' }
  if (section === 'journey') return a === 'journal' ? { view: 'journal' } : { view: 'home' }
  // the old “Questions” section: its pages now live in Learn as philosophical topics
  if (section === 'questions') {
    if (!a) return { view: 'learn', tab: 'topics' }
    return a === 'god' ? { view: 'learn', tab: 'god' } : { view: 'learn', tab: 'topics', focus: a }
  }
  if (section === 'play') {
    if (a === 'story') return { view: 'play', mode: 'main' }
    if (a === 'stories') return { view: 'play', shelf: 'stories' }
    if (a === 'challenge') return b ? { view: 'challenge', id: b } : { view: 'challenge' }
    if (a === 'experiments') return b ? { view: 'play', mode: 'problems', open: b } : { view: 'play', mode: 'problems' }
    // Play itself opens its first tab
    return { view: 'challenge' }
  }
  if (section === 'learn' || section === 'library') {
    if (a === 's' && b) return { view: 'school', id: b }
    if (a === 'p' && b) return parts[3] ? { view: 'person', id: b, cat: parts[3] } : { view: 'person', id: b }
    if (a === 'god' && parts[2] === 'v' && parts[3]) return { view: 'god-view', id: parts[3] }
    if (a === 'god' && parts[2] === 'a' && parts[3]) return { view: 'god-arg', id: parts[3] }
    if (a === 'reasoning' && b) return { view: 'lesson', id: b }
    if (a === 'glossary' && b) return { view: 'learn', tab: 'glossary', focus: b }
    if (a === 'topics' && b) return b === 'god' ? { view: 'learn', tab: 'god' } : { view: 'learn', tab: 'topics', focus: b }
    if (a === 'schools' && b === 'compare') return { view: 'school-compare', ids: (parts[3] ?? '').split(',').filter(Boolean).slice(0, 3) }
    if (a === 'schools' && b) return { view: 'school', id: b }
    // the old panel address opens the full profile now
    if (a === 'people' && b) return { view: 'person', id: b }
    if (a === 'compare') return { view: 'compare', ids: (b ?? '').split(',').filter(Boolean).slice(0, 3) }
    if (learnTabs.includes(a as LearnTab)) return { view: 'learn', tab: a as LearnTab }
    return { view: 'learn', tab: 'schools' }
  }
  if (section === 'saved') return { view: 'saved' }
  if (section === 'recent') return { view: 'recent' }
  if (section === 'universe') return { view: 'universe' }
  return { view: 'home' }
}

export const href = {
  home: '#/',
  journal: '#/journal',
  /** the big questions are philosophical topics inside Learn (the old #/questions addresses still open them) */
  questions: '#/learn/topics',
  question: (id: string) => (id === 'god' ? '#/learn/god' : `#/learn/topics/${id}`),
  challenges: '#/play/challenge',
  challenge: (id: string) => `#/play/challenge/${id}`,
  reasoning: '#/learn/reasoning',
  lesson: (id: string) => `#/learn/reasoning/${id}`,
  play: '#/play',
  story: '#/play/story',
  stories: '#/play/stories',
  experiments: '#/play/experiments',
  experiment: (id: string) => `#/play/experiments/${id}`,
  learn: '#/learn',
  library: '#/learn',
  people: '#/learn/people',
  compare: (ids: string[]) => `#/learn/compare/${ids.join(',')}`,
  compareSchools: (ids: string[]) => `#/learn/schools/compare/${ids.join(',')}`,
  topics: '#/learn/topics',
  /** one philosophical topic inside Learn (God has its own page: href.god) */
  topic: (id: string) => `#/learn/topics/${id}`,
  god: '#/learn/god',
  godView: (id: string) => `#/learn/god/v/${id}`,
  godArg: (id: string) => `#/learn/god/a/${id}`,
  glossary: '#/learn/glossary',
  concept: (id: string) => `#/learn/glossary/${id}`,
  saved: '#/saved',
  recent: '#/recent',
  universe: '#/universe',
  credits: '#/learn/credits',
  /** one school's full article page */
  school: (id: string) => `#/learn/schools/${id}`,
  person: (id: string) => `#/learn/p/${id}`,
  /** one category of a philosopher's profile ('overview' is the bare address) */
  personCat: (id: string, cat: string) => (cat === 'overview' ? `#/learn/p/${id}` : `#/learn/p/${id}/${cat}`),
}

/** Old addresses that now live elsewhere: the address bar shows the current one (Back still works). */
function canonical(hash: string): string | null {
  // the timeline tab was removed: its address opens Learn
  if (/^#\/(learn|library)\/timeline\/?$/.test(hash)) return href.learn
  // Play has no page of its own: it opens its first tab
  if (/^#\/play\/?$/.test(hash)) return href.challenges
  const m = /^#\/questions(?:\/([a-z-]+))?\/?$/.exec(hash)
  if (!m) return null
  return m[1] ? href.question(m[1]) : href.questions
}

function readRoute(): Route {
  const next = canonical(window.location.hash)
  if (next) window.history.replaceState(window.history.state, '', next)
  return parse(window.location.hash)
}

export function useRoute(): Route {
  const [route, setRoute] = useState(readRoute)
  useEffect(() => {
    const onChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function go(to: string) {
  if (window.location.hash !== to) window.location.hash = to
}
