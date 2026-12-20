import type { QuestionId } from './questionData'
import type { Text } from './types'

/*
 * The dashboard's question of the day: open questions (no right answer),
 * each tied to the big question where its positions are laid out.
 * Picked by the local calendar date, so a refresh shows the same question all day.
 */

export type DailyQuestion = { id: string; text: Text; about: QuestionId }

export const dailyQuestions: DailyQuestion[] = [
  {
    id: 'lie',
    text: { az: 'Yalan danışmaq nə vaxtsa doğru ola bilərmi?', en: 'Can lying ever be the right thing to do?' },
    about: 'ethics',
  },
  {
    id: 'causes',
    text: {
      az: 'Hər seçiminin bir səbəbi varsa, yenə də azadsanmı?',
      en: 'If every choice you make has a cause, are you still free?',
    },
    about: 'freedom',
  },
  {
    id: 'ten-years',
    text: {
      az: 'On il sonrakı sən indiki səninlə eyni insan olacaqmı?',
      en: 'Will you in ten years be the same person as you are now?',
    },
    about: 'self',
  },
  {
    id: 'sure',
    text: { az: 'Bir şeyi bildiyinə necə əmin ola bilərsən?', en: 'How can you be sure that you know something?' },
    about: 'knowledge',
  },
  {
    id: 'veil',
    text: {
      az: 'Cəmiyyətdə kim olacağını bilməsəydin, hansı qaydaları seçərdin?',
      en: 'If you did not know who you would be in society, which rules would you choose?',
    },
    about: 'justice',
  },
  {
    id: 'found-or-made',
    text: { az: 'Həyatın mənası tapılır, yoxsa yaradılır?', en: 'Is the meaning of life found, or made?' },
    about: 'meaning',
  },
  {
    id: 'would-it-change',
    text: {
      az: 'Tanrının olub-olmaması sənin necə yaşadığını dəyişərdimi?',
      en: 'Would it change how you live whether or not God exists?',
    },
    about: 'god',
  },
  {
    id: 'many-one',
    text: {
      az: 'Çoxluğun rifahı üçün bir insanın hüququnu pozmaq olarmı?',
      en: 'May one person’s rights be overridden for the good of many?',
    },
    about: 'ethics',
  },
  {
    id: 'memories',
    text: {
      az: 'Bütün xatirələrin silinsəydi, sən yenə sən olardınmı?',
      en: 'If all your memories were erased, would you still be you?',
    },
    about: 'self',
  },
  {
    id: 'senses',
    text: {
      az: 'Hisslər səni aldada bilirsə, nəyə güvənə bilərsən?',
      en: 'If your senses can deceive you, what can you trust?',
    },
    about: 'knowledge',
  },
  {
    id: 'duty-to-help',
    text: {
      az: 'Varlı olmaq ehtiyacı olana kömək etməyi borc edirmi?',
      en: 'Does being well off make helping those in need a duty?',
    },
    about: 'justice',
  },
  {
    id: 'mortality',
    text: {
      az: 'Ölümlü olmaq həyatı daha mənalı edir, yoxsa daha mənasız?',
      en: 'Does being mortal make life more meaningful, or less?',
    },
    about: 'meaning',
  },
  {
    id: 'punishment',
    text: {
      az: 'Cəzanın məqsədi əvəz çıxmaq, yoxsa insanı düzəltmək olmalıdır?',
      en: 'Should punishment aim at payback, or at changing the person?',
    },
    about: 'justice',
  },
  {
    id: 'responsible',
    text: {
      az: 'Başqa cür edə bilməsəydin, etdiyinə görə məsuliyyət daşıyardınmı?',
      en: 'If you could not have done otherwise, would you be responsible for what you did?',
    },
    about: 'freedom',
  },
]

/** Days since 1970 by the learner's own calendar (local midnight, not UTC). */
export function localDay(date = new Date()): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
}

export function questionOfTheDay(date = new Date()): DailyQuestion {
  return dailyQuestions[localDay(date) % dailyQuestions.length]
}

/** "2026-10-31" in local time — the key for the day's draft. */
export function dayStamp(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
