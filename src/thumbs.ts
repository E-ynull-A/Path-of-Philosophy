import { libSchools } from './libraryData'
import { personPhotos, scenePhotos } from './photos'

/*
 * A small picture for a catalog key, for the dashboard's lists. Real pictures
 * where the app has one (a philosopher's portrait, an experiment's scene);
 * otherwise the picture of the section the page belongs to.
 */

export type Thumb = { src: string; pos?: string }

/** 200×150 crops of the section backgrounds (public/photos/thumbs). */
const section = (key: string): Thumb => ({ src: `photos/thumbs/${key}.webp` })

export function thumbOf(key: string): Thumb {
  const cut = key.indexOf(':')
  const type = key.slice(0, cut)
  const id = key.slice(cut + 1)
  switch (type) {
    case 'person':
      return personPhotos[id] ? { src: personPhotos[id].src, pos: '50% 25%' } : section('learn')
    case 'school': {
      const face = libSchools.find((s) => s.id === id)?.thinkers.find((p) => personPhotos[p])
      return face ? { src: personPhotos[face].src, pos: '50% 25%' } : section('learn')
    }
    case 'experiment':
      return scenePhotos[id] ? { src: scenePhotos[id].src } : section('experiments')
    case 'question':
      return section('questions')
    case 'lesson':
      return section('reasoning')
    case 'god-view':
    case 'god-arg':
      return section('god')
    case 'concept':
      return section('glossary')
    case 'challenge':
      return section('play')
    case 'story':
      return section('story')
    default:
      return section('learn')
  }
}
