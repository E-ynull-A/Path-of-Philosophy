import { personPhotos, scenePhotos } from './photos'

/*
 * Pictures for the entries of the topic pages (#/learn/topics/<id>), each chosen
 * for what its entry says: the scales for consequences, the dominoes for
 * determinism, the ten coins of Gettier's own example. Within one section no
 * picture appears twice.
 *
 * `PROVIDED` pictures come from the author's own AI-generated designs; `RENDERED`
 * ones are 3D scenes made for this project. Neither is a photograph, and the
 * Sources page says so.
 */

const PROVIDED = ['armillary', 'brain', 'buddha', 'cracked-head', 'doorway', 'flying-man', 'galaxy', 'heraclitus', 'hourglass', 'lantern', 'lotus', 'oak', 'roots-tree', 'ruins', 'sealed-scroll', 'split-busts', 'split-heads', 'stag', 'stained-glass', 'statues', 'sunbeams', 'theseus-sea'] as const
const RENDERED = ['amphora', 'bridge', 'chain', 'chess', 'coins', 'device', 'dice', 'dominoes', 'doors', 'gears', 'geometry', 'laurel', 'lens', 'letter', 'mirror', 'padlock', 'puppet', 'quill', 'razor', 'ring', 'scales', 'stele', 'stones', 'target', 'temple', 'throne', 'veil'] as const

type Art = (typeof PROVIDED)[number] | (typeof RENDERED)[number]
/** a picture of this file, a philosopher's portrait, or the picture of an interactive scene */
type Ref = Art | `person:${string}` | `scene:${string}`
export type ArtSection = 'positions' | 'objections' | 'experiments' | 'concepts'

export const topicArt: Record<string, Partial<Record<ArtSection, Record<string, Ref>>>> = {
  ethics: {
    positions: { consequentialism: 'scales', deontology: 'stele', virtue: 'laurel', inner: 'lantern' },
    objections: { demanding: 'stones', paradox: 'chess', guidance: 'doors' },
    concepts: { utilitarianism: 'person:mill', deontology: 'person:kant', categorical: 'galaxy', virtue: 'statues', 'golden-mean': 'stones', trolley: 'scene:p-trolley', 'double-effect': 'target', 'rule-conseq': 'quill', phronesis: 'theseus-sea', 'agent-relative': 'mirror' },
  },
  god: {
    positions: { theism: 'sunbeams', deism: 'armillary', panentheism: 'oak', pantheism: 'galaxy', agnosticism: 'lantern', atheism: 'ruins', polytheism: 'statues', fideism: 'stained-glass' },
    objections: { kalam: 'dominoes', contingency: 'chain', design: 'gears', ontological: 'geometry', moral: 'stele', experience: 'sunbeams', pascal: 'dice', 'evil-logical': 'cracked-head', 'evil-evidential': 'ruins', hiddenness: 'veil', paradoxes: 'stones', parsimony: 'razor', diversity: 'statues' },
    concepts: { theism: 'sunbeams', atheism: 'ruins', agnosticism: 'lantern', kalam: 'hourglass', necessary: 'ring', theodicy: 'scales', occam: 'razor' },
  },
  self: {
    positions: { psych: 'mirror', animalism: 'stag', soul: 'lantern', noself: 'lotus' },
    objections: { transplant: 'brain', circular: 'sealed-scroll' },
    experiments: { 'p-theseus': 'theseus-sea', fission: 'split-busts', 'flying-man': 'flying-man' },
    concepts: { identity: 'cracked-head', anatta: 'lotus', 'thought-experiment': 'doorway', heraclitus: 'heraclitus', 'psych-cont': 'roots-tree', animalism: 'stag', fission: 'split-heads', 'quasi-memory': 'hourglass' },
  },
  freedom: {
    positions: { compatibilism: 'bridge', libertarianism: 'doors', 'hard-determinism': 'dominoes', 'hard-incompatibilism': 'dice' },
    objections: { 'frankfurt-pap': 'device', luck: 'dice', manipulation: 'puppet', reactive: 'letter' },
    experiments: { demon: 'armillary', 'black-jones': 'device', plum: 'puppet' },
    concepts: { 'free-will': 'doorway', determinism: 'gears', compatibilism: 'bridge', incompatibilism: 'split-busts', libertarianism: 'chain', pap: 'doors', sourcehood: 'amphora', reactive: 'letter', 'basic-desert': 'scales', 'causa-sui': 'ring', rp: 'brain' },
  },
  knowledge: {
    positions: { rationalism: 'geometry', empiricism: 'lens', scepticism: 'veil', kant: 'bridge' },
    objections: { closure: 'dominoes', gettier: 'coins' },
    experiments: { gettier: 'coins' },
    concepts: { 'thought-experiment': 'doorway', plato: 'person:plato', jtb: 'padlock', closure: 'dominoes', apriori: 'geometry', safety: 'target' },
  },
  justice: {
    positions: { fairness: 'veil', liberty: 'chain', welfare: 'scales', city: 'temple' },
    objections: { harsanyi: 'dice', patterns: 'coins', communitarian: 'roots-tree' },
    concepts: { rawls: 'person:rawls', nozick: 'padlock', pluralism: 'stones', distributive: 'coins', corrective: 'scales', veil: 'veil', maximin: 'chess' },
  },
  meaning: {
    positions: { given: 'sunbeams', created: 'quill', objective: 'laurel', hybrid: 'bridge', nihilism: 'ruins', release: 'lotus' },
    objections: { counterexamples: 'lantern', trivial: 'stones', immortality: 'hourglass' },
    concepts: { absurd: 'galaxy', existentialism: 'doors', eudaimonia: 'oak', buddhism: 'buddha', supernaturalism: 'stained-glass', naturalism: 'stag', nihilism: 'throne' },
  },
}

const src = (name: Art) => `images/topic-art/${name}.webp`

/** The picture of one entry, or undefined when it has none. */
export function artOf(topic: string, section: ArtSection, id: string): string | undefined {
  const ref = topicArt[topic]?.[section]?.[id]
  if (!ref) return undefined
  if (ref.startsWith('person:')) return personPhotos[ref.slice(7)]?.src
  if (ref.startsWith('scene:')) return scenePhotos[ref.slice(6)]?.src
  return src(ref as Art)
}

/** For the credits: every picture of this file, by where it came from. */
export const topicArtCredits = { provided: PROVIDED.map(src), rendered: RENDERED.map(src) }
