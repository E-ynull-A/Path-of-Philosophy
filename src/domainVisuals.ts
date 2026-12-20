import type { DomainIcon } from './topicsData'

/*
 * One picture per area of philosophy (Learn → Philosophical topics).
 * Generated for this project; each is used once, behind its own panel, with
 * the subject on the right so the text on the left stays readable.
 */
export type DomainVisual = { src: string; srcSm: string; pos: string }

const dir = 'images/philosophical-domains/'
const v = (name: string, pos = 'right center'): DomainVisual => ({ src: `${dir}${name}.webp`, srcSm: `${dir}${name}-sm.webp`, pos })

export const domainVisuals: Record<DomainIcon, DomainVisual> = {
  being: v('01-varliq-ve-tanri', '85% 30%'),
  freedom: v('02-azadliq-ve-mesuliyyet', '80% 40%'),
  ethics: v('03-exlaq-ve-edalet', '90% 25%'),
  knowledge: v('04-bilik-ve-heqiqet', '75% 70%'),
  mind: v('05-insan-ve-suur', '80% 35%'),
  life: v('06-heyat-ve-mena', '80% 55%'),
}
