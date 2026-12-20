/*
 * The picture on each reasoning lesson card — kept apart from the lessons
 * themselves (reasoningData.ts). Files live in public/images/logic-reasoning/;
 * `focus` is the CSS object-position that keeps the subject in the frame.
 * The pictures are decoration: the card's title carries the meaning.
 */
export const lessonArt: Record<string, { src: string; focus: string }> = {
  argument: { src: 'images/logic-reasoning/01-argument-or-idea.webp', focus: '40% 30%' },
  structure: { src: 'images/logic-reasoning/02-premise-and-conclusion.webp', focus: '62% 50%' },
  validity: { src: 'images/logic-reasoning/03-validity-and-truth.webp', focus: '50% 45%' },
  assumptions: { src: 'images/logic-reasoning/04-hidden-premises.webp', focus: '50% 50%' },
  counterexamples: { src: 'images/logic-reasoning/05-counterexamples.webp', focus: '45% 50%' },
  objections: { src: 'images/logic-reasoning/06-objection-and-response.webp', focus: '55% 50%' },
}

/**
 * The three stages the six lessons are grouped into on the index page —
 * recognise an argument, check it, test it. Presentation only: the lessons,
 * their order and their progress stay in reasoningData.ts / progress.
 */
export const lessonStages: { id: 'recognise' | 'check' | 'test'; lessons: string[] }[] = [
  { id: 'recognise', lessons: ['argument', 'structure'] },
  { id: 'check', lessons: ['validity', 'assumptions'] },
  { id: 'test', lessons: ['counterexamples', 'objections'] },
]
