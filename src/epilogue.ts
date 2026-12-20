import { holds, pickedChoices } from './engine'
import type { JournalEntry, Text } from './types'

/*
 * "A month later in the courtyard" — what the final decision did to the
 * neighbourhood. This is about the shelf and the people around it, not about
 * the player's philosophical ending (that comes from the whole road).
 *
 * Each line appears if one of `when` was picked (and one of `also`, and none
 * of `unless`). Lines are shown in this order.
 */
type Line = { when: string[]; also?: string[]; unless?: string[]; text: Text }

export const epilogue: Line[] = [
  // — the decision itself —
  {
    when: ['meeting-rule'],
    text: {
      az: 'Rəf hər bazar ertəsi dolur. Hər ailə öz payını püşkdəki növbə ilə alır. Mübahisə azdır — heç kim deyə bilmir ki, kimsə ondan çox alıb. Amma fevralda Nərgizin uşaqları xəstələnəndə qayda ona əlavə pay vermir. Tofiq müəllim isə öz payını sakitcə onun qapısına qoyur. Qayda dəyişmir; qonşular onun ətrafında yol tapır.',
      en: 'The shelf is filled every Monday. Each family takes its share in the order the lots decided. There are few arguments — nobody can say anyone got more than them. But in February, when Nargiz’s children fall ill, the rule gives her nothing extra. So Mr Tofig quietly leaves his own share at her door. The rule doesn’t change; the neighbours find a way around it.',
    },
  },
  {
    when: ['meeting-need'],
    text: {
      az: 'Siyahı işləyir: uşaqlı və xəstə ailələr qışı rahat keçirir. Amma iki ailə siyahıda adını görməyəndə inciyib rəfə ərzaq qoymağı dayandırır. Martın əvvəlində rəf ilk dəfə boş qalır.',
      en: 'The list works: families with children and illness get through the winter. But two families who didn’t find their names on it take offence and stop giving. At the start of March the shelf stands empty for the first time.',
    },
  },
  {
    when: ['meeting-peace'],
    text: {
      az: 'Bir neçə köhnə küsü açılır, bir neçəsi açılmır. İlk həftə rəf yarımçıq işləyir, çünki qayda yoxdur. Sonra qonşular özləri bir qayda tapır — sənin yox, onların. Amma ən çətin həftəni bəzi ailələr gözləyərək keçirir.',
      en: 'Some old grudges come undone; some don’t. In the first week the shelf half-works, because there is no rule. Then the neighbours find one themselves — theirs, not yours. But some families spend the hardest week waiting.',
    },
  },
  {
    when: ['meeting-volunteer'],
    text: {
      az: 'Hər şənbə rəfi sən doldurursan, və rəf heç vaxt tam boş qalmır. Amma qaydanı heç kim qoymur: kim tez gəlir, o çox aparır. Uşaqlarını məktəbə aparan Nərgiz çox vaxt gec çatır.',
      en: 'Every Saturday you fill the shelf, and it is never quite empty. But nobody sets a rule: whoever comes early takes more. Nargiz, who walks her children to school first, usually arrives late.',
    },
  },
  {
    when: ['meeting-vote'],
    text: {
      az: 'Səsvermə bir qərar çıxarır: yarısı ehtiyaca görə, yarısı bərabər. Qərarı sevməyənlər də var, amma hamı deyir: “Biz seçdik.” Yığıncaqda utancaq ailələrin səsi az eşidildi — payları da az oldu.',
      en: 'The vote produces a decision: half by need, half equal. Some don’t like it, but everyone says: “We chose this.” The shy families were barely heard at the meeting — and their shares came out smaller.',
    },
  },
  {
    when: ['meeting-murad'],
    text: {
      az: 'Murad rəfi hər səhər səkkizdə açır. İlk həftə bir qonşu hər gün qutuları sayır. İkinci həftə saymağı dayandırır. Bir dəfə Murad səhv edib artıq pay verir — və bunu Kamal dayıya özü deyir.',
      en: 'Murad opens the shelf at eight every morning. In the first week one neighbour counts the boxes every day. In the second week he stops counting. Once Murad makes a mistake and hands out an extra share — and tells Mr Kamal himself.',
    },
  },
  // — what the night before changed —
  {
    when: ['eve-count'],
    also: ['meeting-need', 'meeting-vote'],
    text: {
      az: 'Dünənki adsız kağızlar ehtiyacı daha düz göstərdi, və heç kimin adı ucadan oxunmadı. Amma heç nə yazmayan ailələr hesabdan kənarda qaldı.',
      en: 'The anonymous slips showed need more accurately, and nobody’s name was read out. But the families who wrote nothing were left out of the count.',
    },
  },
  {
    when: ['eve-count'],
    also: ['meeting-rule', 'meeting-peace', 'meeting-volunteer', 'meeting-murad'],
    text: {
      az: 'Topladığın kağızlar Kamal dayının çekmecəsində qalır. Bir dəfə Nərgiz soruşur: “O kağızlar nə oldu?” Cavab vermək çətindir.',
      en: 'The slips you collected stay in Mr Kamal’s drawer. Once Nargiz asks: “What happened to those slips?” It is hard to answer.',
    },
  },
  {
    when: ['eve-bridge'],
    also: ['meeting-vote'],
    text: {
      az: 'Səsvermədən əvvəl Tofiq müəllimlə Nərgiz birlikdə bir təklif hazırlamışdılar. Qalib gələn o oldu.',
      en: 'Before the vote, Mr Tofig and Nargiz had drafted a proposal together. That was the one that won.',
    },
  },
  {
    when: ['eve-bridge'],
    unless: ['meeting-vote'],
    text: {
      az: 'Tofiq müəllimlə Nərgiz hələ də mübahisə edir — amma artıq pilləkəndə, çay stəkanı əllərində.',
      en: 'Mr Tofig and Nargiz still argue — but now on the stairs, with glasses of tea in their hands.',
    },
  },
  {
    when: ['eve-dignity'],
    text: {
      az: 'Rəfin yanında heç kimin adı yazılmır. Leyla xala ayda bir dəfə bal gətirir, bir dəfə də düyü aparır.',
      en: 'No names are written by the shelf. Once a month Leyla brings honey, and once a month she takes rice.',
    },
  },
  {
    when: ['eve-step'],
    unless: ['meeting-vote', 'meeting-volunteer', 'meeting-peace'],
    text: {
      az: 'Dünən kənara çəkilmişdin, bu gün isə qərarı sən verdin. Bəziləri bunu cəsarət saydı. Bəziləri dedi: “Axırda yenə o qərar verdi.”',
      en: 'The night before you had stepped back; today you made the decision. Some called it courage. Others said: “So in the end they decided for us after all.”',
    },
  },
  // — people from your road —
  {
    when: ['calls-murad'],
    also: ['stairs-fix'],
    text: {
      az: 'Rauf yeni iş tapıb — anbarda, rəsmi müqavilə ilə. Elanı ikiniz birlikdə görmüşdünüz.',
      en: 'Rauf has found a new job — at a warehouse, with a proper contract. You spotted the ad together.',
    },
  },
  {
    when: ['ledger-ask'],
    text: {
      az: 'Səbinə xala martda kassaya keçir. İlk gün Murad gəlib qapıdan baxır, sonra gülümsəyib gedir.',
      en: 'In March Sabina starts at the till. On her first day Murad comes and watches from the door, then smiles and leaves.',
    },
  },
]

export function epilogueFor(journal: JournalEntry[]): Text[] {
  const picked = pickedChoices({ journal })
  return epilogue.filter((line) => holds(line, picked)).map((line) => line.text)
}
