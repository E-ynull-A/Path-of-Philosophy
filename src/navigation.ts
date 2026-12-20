import { ch, db, home, lib } from './copy'
import { href, type Route } from './router'
import type { Text } from './types'

/*
 * The one place that says what the global navigation contains, how it is
 * grouped, and which entry a route belongs to. Shell.tsx draws it.
 *
 * Two groups:
 *  - Main: Home, Learn (Öyrən) and Play (Sına). Learn and Play have
 *    children — the same destinations as their page tabs — shown only while
 *    that section is open, so the sidebar and the tabs never compete.
 *  - Personal: what the learner keeps in this browser.
 * Former shortcuts are now children: Reasoning and Glossary under Learn,
 * Thought experiments under Play. The philosophy universe is Learn's map
 * (reached from Learn's tab row); the history of philosophy lives in the
 * Philosophers page, which is ordered by period.
 * A route lights up one parent and, inside it, at most one child.
 */

export type NavId = 'home' | 'learn' | 'play' | 'journal' | 'saved' | 'recent'
export type NavChildId = 'schools' | 'people' | 'topics' | 'reasoning' | 'glossary' | 'challenge' | 'story' | 'experiments'

export type NavChild = { id: NavChildId; href: string; label: Text }
export type NavItem = { id: NavId; href: string; label: Text; children?: NavChild[] }
export type NavGroup = { id: 'main' | 'personal'; label: Text; items: NavItem[] }
export type NavActive = { parent: NavId; child?: NavChildId }

export const navGroups: NavGroup[] = [
  {
    id: 'main',
    label: db.navMain,
    items: [
      { id: 'home', href: href.home, label: db.dashboard },
      {
        id: 'learn',
        href: href.learn,
        label: home.learnTitle,
        children: [
          { id: 'schools', href: '#/learn/schools', label: lib.tabSchools },
          { id: 'people', href: href.people, label: lib.tabPeople },
          { id: 'topics', href: href.topics, label: lib.tabTopics },
          { id: 'reasoning', href: href.reasoning, label: lib.tabReasoning },
          { id: 'glossary', href: href.glossary, label: lib.tabGlossary },
        ],
      },
      {
        id: 'play',
        href: href.play,
        label: db.playNav,
        children: [
          { id: 'challenge', href: href.challenges, label: ch.title },
          { id: 'story', href: href.stories, label: home.story },
          { id: 'experiments', href: href.experiments, label: home.experiments },
        ],
      },
    ],
  },
  {
    id: 'personal',
    label: db.navPersonal,
    items: [
      { id: 'journal', href: href.journal, label: db.myJournal },
      { id: 'saved', href: href.saved, label: db.saved },
      { id: 'recent', href: href.recent, label: db.recent },
    ],
  },
]

/** The parent entry a route belongs to, and the child inside it. */
export function activeNav(route: Route): NavActive {
  switch (route.view) {
    case 'home':
      return { parent: 'home' }
    case 'journal':
      return { parent: 'journal' }
    case 'saved':
      return { parent: 'saved' }
    case 'recent':
      return { parent: 'recent' }
    case 'play':
      if (route.mode === 'problems') return { parent: 'play', child: 'experiments' }
      if (route.mode === 'main' || route.shelf === 'stories') return { parent: 'play', child: 'story' }
      return { parent: 'play', child: 'challenge' }
    case 'challenge':
      return { parent: 'play', child: 'challenge' }
    case 'universe':
      return { parent: 'learn' }
    case 'school':
    case 'school-compare':
      return { parent: 'learn', child: 'schools' }
    case 'person':
    case 'compare':
      return { parent: 'learn', child: 'people' }
    case 'questions':
    case 'question':
    case 'god-view':
    case 'god-arg':
      return { parent: 'learn', child: 'topics' }
    case 'lesson':
      return { parent: 'learn', child: 'reasoning' }
    case 'learn':
      switch (route.tab) {
        case 'schools':
        case 'people':
        case 'topics':
        case 'reasoning':
        case 'glossary':
          return { parent: 'learn', child: route.tab }
        case 'god':
          return { parent: 'learn', child: 'topics' }
        default:
          return { parent: 'learn' }
      }
  }
}

/**
 * Pages made for reading or playing for a while, where focus mode (sidebar
 * hidden) is offered: the story, the thought experiments, a challenge, a
 * lesson, a big question, and the long Learn pages.
 */
export function focusCapable(route: Route): boolean {
  switch (route.view) {
    case 'play':
      return !!route.mode
    case 'challenge':
      return !!route.id
    case 'lesson':
    case 'question':
    case 'school':
    case 'person':
    case 'god-view':
    case 'god-arg':
      return true
    default:
      return false
  }
}
