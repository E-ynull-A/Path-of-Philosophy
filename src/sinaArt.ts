/*
 * Pictures used by the Play (Sına) section, in one place.
 * Each slot currently points at a fitting picture the project already has.
 * public/images/sina/README.md lists the dedicated pictures planned for these slots (file name + prompt):
 * put a generated file there and change the path here — nothing else needs to change.
 */
export const sinaArt = {
  /** Challenge hero: a thoughtful classical statue (mirrored in CSS so it faces the text). */
  challengeHero: 'images/philosophical-domains/02-azadliq-ve-mesuliyyet.webp',
  /** One engraved medallion per challenge on the path of questions (cut from the design reference): a breaking chain, scales, an hourglass, a radiant eye. */
  challengeMedal: {
    'free-will': 'images/sina/challenge-medal-free-will.webp',
    harm: 'images/sina/challenge-medal-harm.webp',
    self: 'images/sina/challenge-medal-self.webp',
    god: 'images/sina/challenge-medal-god.webp',
  } as Record<string, string>,
  /** Challenge path panel: stone steps climbing to a colonnade. */
  challengePath: 'photos/bg/journey-lg.webp',
  challengePathSm: 'photos/bg/journey-sm.webp',
  // The Story and Thought-experiment tabs use their pictures (images/sina/*-hero-*.webp) as the page background: see backdrops.ts.
  /** The story's companion panel: Socrates — the questioner — beside Sual, a compass beside the compass. */
  storyBust: 'images/sina/story-sual.webp',
  storyCompass: 'images/sina/story-compass.webp',
  /** The Acropolis at dusk, in the corner of the saved and recent lists (cut from the design reference). */
  recentAcropolis: 'images/sina/recent-acropolis.webp',
  /** The six schools in the story's thinking compass, as small gilded emblems (cut from the design reference). */
  storySchool: {
    stoic: 'images/sina/story-school-stoic.webp',
    utilitarian: 'images/sina/story-school-utilitarian.webp',
    kantian: 'images/sina/story-school-kantian.webp',
    existential: 'images/sina/story-school-existential.webp',
    virtue: 'images/sina/story-school-virtue.webp',
    buddhist: 'images/sina/story-school-buddhist.webp',
  } as Record<string, string>,
} as const

/**
 * “Challenge my thinking” — one picture per stage, all from the project’s own collection
 * (dark green, bronze and gold grading, no text). Stage 1’s bust and room come from the design reference; its ornaments are SVG (debate/chamber.tsx).
 */
export const challengeArt = {
  /** 01 · position — a bearded philosopher’s bust in profile with a laurel sprig, facing the question (cut from the design reference). */
  positionBust: 'images/sina/challenge-position-bust.webp',
  /** 01 · position — a dark library: shelves at the left edge, warm light at the right (built from the design reference). */
  room: 'images/sina/challenge-position-room.webp',
  /** 02 · reason — candle, books and an armillary sphere on a desk (cut from the design reference). */
  reasonDesk: 'images/sina/challenge-reason-desk.webp',
  /** 02 · reason — a quill resting on the parchment (cut from the design reference). */
  reasonQuill: 'images/sina/challenge-reason-quill.webp',
  /** 03 · the other side — a laurel branch in the top corner (cut from the design reference; drawn with screen blending). */
  otherLaurel: 'images/sina/challenge-other-laurel.webp',
  /** 04 · rebuttal — books, a quill in an inkwell and an armillary sphere on a desk (cut from the design reference). */
  rebutDesk: 'images/sina/challenge-rebut-desk.webp',
  /** 04 · rebuttal — a gilded laurel sprig in the answer panel (cut from the design reference). */
  rebutSprig: 'images/sina/challenge-rebut-sprig.webp',
  /** 04 · rebuttal — a small classical bust in a medallion, the emblem of the replies archive (cut from the design reference; not a portrait of any philosopher named there). */
  movesMedallion: 'images/sina/challenge-moves-medallion.webp',
  /** 05 · reconsider — an open book on a desk in a dark library, hourglass and sphere beside it (built from the design reference; its lettering removed). */
  reconsiderBook: 'images/sina/challenge-reconsider-book.webp',
  /** 05 · reconsider — the two laurel sprigs that flank the heading (cut from the design reference). */
  reconsiderLaurelLeft: 'images/sina/challenge-reconsider-laurel-l.webp',
  reconsiderLaurelRight: 'images/sina/challenge-reconsider-laurel-r.webp',
} as const
