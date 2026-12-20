import type { ChallengeId } from './challenges/types'
import { argumentItems, structureItems, validityItems } from './reasoningItems1'
import { assumptionItems, counterexampleItems, objectionItems } from './reasoningItems2'
import type { Text } from './types'

/*
 * Reasoning lessons ("Mühakimə") — the skills the challenges use.
 *
 * Each lesson: a short explanation, one worked example, then practice items
 * with immediate feedback. Items have one defensible answer; where a case is
 * genuinely debated, the explanation says so instead of pretending otherwise.
 * Historical examples are real and attributed (checked by `npm run check`
 * only for ids; the attributions are documented in each item).
 */

export type LessonId = 'argument' | 'structure' | 'validity' | 'assumptions' | 'counterexamples' | 'objections'

export type Level = 1 | 2 | 3 | 4 | 5 | 6 | 7

/** The difficulty ladder every lesson follows (one item per step). */
export const levels: Record<Level, Text> = {
  1: { az: 'Tanıma', en: 'Recognition' },
  2: { az: 'Tətbiq', en: 'Application' },
  3: { az: 'Fərqləndirmə', en: 'Distinction' },
  4: { az: 'Təhlil', en: 'Analysis' },
  5: { az: 'Zəif yeri tap', en: 'Spot the flaw' },
  6: { az: 'Çoxaddımlı', en: 'Multi-step' },
  7: { az: 'Yeni hal', en: 'Transfer' },
}

export type Choice = {
  id: string
  text: Text
  /** Why this option is right or wrong — shown after the answer is checked. */
  why: Text
}

type ItemBase = {
  id: string
  level: Level
  /** Optional passage the question is about. */
  passage?: Text
  question: Text
  /** The full explanation, shown after checking. */
  explain: Text
  /** A nudge that never names the answer. */
  hint: Text
  /** The reasoning principle the item tests (used in the lesson review). */
  principle: Text
}

/** Pick one option. */
export type SingleItem = ItemBase & { kind: 'single'; options: Choice[]; answer: string }
/** Pick every option that applies. */
export type MultiItem = ItemBase & { kind: 'multi'; options: Choice[]; answers: string[] }
/** Give each row one of the labels (e.g. premise / conclusion). */
export type MatchItem = ItemBase & {
  kind: 'match'
  labels: { id: string; text: Text }[]
  rows: { id: string; text: Text; answer: string; why: Text }[]
}
/**
 * Write your own answer, then compare it with model answers and check it
 * against a short list yourself. Nothing is graded automatically.
 */
export type BuildItem = ItemBase & {
  kind: 'build'
  placeholder: Text
  checklist: Text[]
  models: Text[]
  /** A common mistake worth naming after the reveal. */
  trap?: Text
}

export type PracticeItem = SingleItem | MultiItem | MatchItem | BuildItem

export type Lesson = {
  id: LessonId
  title: Text
  short: Text
  /** The skill the lesson builds, in a few words. */
  skill: Text
  /** What the learner should be able to do afterwards. */
  objective: Text
  explain: Text[]
  example: { title: Text; lines: Text[]; note: Text }
  items: PracticeItem[]
  takeaway: Text
  challenge?: ChallengeId
  godArg?: string
  concepts: string[]
}

export const lessons: Lesson[] = [
  // ─────────────────────────────── 1
  {
    id: 'argument',
    title: { az: 'Arqument, yoxsa iddia?', en: 'Argument or assertion?' },
    short: {
      az: 'Fikir söyləmək hələ arqument deyil. Arqument səbəb göstərir.',
      en: 'Stating a view is not yet an argument. An argument gives reasons.',
    },
    skill: { az: 'Arqumenti tanımaq', en: 'Recognising an argument' },
    objective: {
      az: 'İddianı, səbəbi, dəlili və izahı bir-birindən ayırmaq — və inandırıcı səslənən, amma səbəb göstərməyən fikri görmək.',
      en: 'Tell claims, reasons, evidence and explanations apart — and spot a view that sounds persuasive but gives no reason.',
    },
    explain: [
      {
        az: 'İddia sadəcə bir şeyin belə olduğunu deyir: “Ölüm cəzası yanlışdır.” Arqument isə bir fikrə (nəticəyə) səbəblər (müqəddimələr) göstərir: “…çünki məhkəmələr səhv edir və edam olunan günahsızı geri qaytarmaq olmur.”',
        en: 'An assertion just says that something is so: “The death penalty is wrong.” An argument gives reasons (premises) for a claim (the conclusion): “…because courts make mistakes, and an executed innocent person cannot be brought back.”',
      },
      {
        az: 'Arqumenti tanıtan sözlər var: “çünki”, “axı”, “deməli”, “buna görə də”. Amma diqqətli ol: hər “çünki” arqument deyil. “Şüşə yerə düşdüyü üçün sındı” cümləsi şüşənin sındığını sübut etmir — onsuz da bilirik; o, bunun niyə baş verdiyini izah edir. Bu, izahdır.',
        en: 'Some words signal an argument: “because”, “since”, “therefore”, “so”. But careful: not every “because” is an argument. “The glass broke because it fell” does not try to prove the glass broke — we already know; it explains why it happened. That is an explanation.',
      },
      {
        az: 'Fəlsəfə arqumentləri qiymətləndirir. Güclü inanılan, amma səbəbi göstərilməyən fikir hələ yoxlanacaq bir şey vermir. Bir şeyin arqument olması onun yaxşı arqument olması demək deyil — bunu növbəti dərslərdə yoxlayacağıq.',
        en: 'Philosophy evaluates arguments. A view held strongly but given no reasons does not yet offer anything to test. And being an argument is not the same as being a good argument — the next lessons are about checking that.',
      },
      {
        az: 'Səbəbi dəstəkləyən konkret fakt və ya müşahidəyə dəlil deyilir. Əminlik, güclü ton və ya “hamı bilir ki” ifadəsi isə özlüyündə səbəb deyil: onlar danışan haqqında məlumat verir, iddia haqqında yox. “Əgər…, onda…” cümləsi də tək başına arqument deyil — o, heç nəyi təsdiqləmir, yalnız iki fikri bağlayır.',
        en: 'A specific fact or observation that backs up a reason is called evidence. Confidence, a forceful tone or “everyone knows” are not reasons in themselves: they tell you about the speaker, not about the claim. An “if…, then…” sentence on its own is not an argument either — it asserts nothing; it only links two ideas.',
      },
    ],
    example: {
      title: { az: 'Eyni fikir, iki forma', en: 'The same view, two forms' },
      lines: [
        { az: 'İddia: Heyvanlara əzab vermək yanlışdır.', en: 'Assertion: Making animals suffer is wrong.' },
        {
          az: 'Arqument: Heyvanlar ağrı hiss edir. Ağrı hiss edən varlığa səbəbsiz əzab vermək yanlışdır. Deməli, heyvanlara səbəbsiz əzab vermək yanlışdır.',
          en: 'Argument: Animals feel pain. Making a being that feels pain suffer for no reason is wrong. Therefore, making animals suffer for no reason is wrong.',
        },
      ],
      note: {
        az: 'İkinci formada nəyə etiraz etmək olacağı görünür: hansı müqəddimə şübhəlidir?',
        en: 'In the second form you can see what one could dispute: which premise is doubtful?',
      },
    },
    items: argumentItems,
    takeaway: {
      az: 'Bir fikri qiymətləndirməzdən əvvəl soruş: burada səbəb göstərilirmi? Göstərilirsə, nəyə görə?',
      en: 'Before judging a view, ask: are reasons given here? If so, reasons for what?',
    },
    concepts: [],
  },

  // ─────────────────────────────── 2
  {
    id: 'structure',
    title: { az: 'Müqəddimə və nəticə', en: 'Premises and conclusion' },
    short: {
      az: 'Arqumentin nəyi sübut etmək istədiyini tap — o, həmişə sonda olmur.',
      en: 'Find what the argument is trying to prove — it is not always at the end.',
    },
    skill: { az: 'Arqumentin quruluşunu açmaq', en: 'Laying out an argument’s structure' },
    objective: {
      az: 'Nəticəni harada olursa olsun tapmaq, müqəddimələri və ara nəticələri ayırmaq və arqumenti addım-addım yenidən qurmaq.',
      en: 'Find the conclusion wherever it sits, separate premises from intermediate conclusions, and rebuild the argument step by step.',
    },
    explain: [
      {
        az: 'Nəticə arqumentin səni inandırmaq istədiyi fikirdir. Müqəddimələr bu fikrə verilən səbəblərdir. Nəticəni tapmaq üçün soruş: “Müəllif məni nəyə razı salmaq istəyir?”',
        en: 'The conclusion is the claim the argument wants you to accept. The premises are the reasons offered for it. To find the conclusion, ask: “What is the author trying to get me to agree to?”',
      },
      {
        az: 'Nəticə həmişə sonda gəlmir. Çox vaxt əvvəldə deyilir, səbəblər isə ardınca gəlir: “X, çünki Y.” Bəzən ortada olur. “Deməli”, “buna görə də” sözləri adətən nəticəni, “çünki”, “axı” sözləri isə müqəddiməni göstərir.',
        en: 'The conclusion does not always come last. Often it is stated first and the reasons follow: “X, because Y.” Sometimes it sits in the middle. “Therefore” and “so” usually mark the conclusion; “because” and “since” usually mark a premise.',
      },
      {
        az: 'Göstərici sözlər kömək edir, amma zəmanət vermir: “odur ki” bəzən səbəblərin dəstəklədiyi fikri yox, növbəti praktik addımı açır. Həmişə soruş: səbəblər birbaşa hansı fikri dəstəkləyir?',
        en: 'Indicator words help but guarantee nothing: “so” sometimes introduces a practical next step rather than the claim the reasons support. Always ask: which claim do the reasons directly support?',
      },
      {
        az: 'Uzun arqumentlərdə bir nəticə növbəti addımın müqəddiməsinə çevrilir — buna ara nəticə deyilir. Bəzi cümlələr isə arqumentin hissəsi deyil: giriş, fon, şəxsi hiss. Arqumenti yenidən quranda onları kənara qoy.',
        en: 'In longer arguments one conclusion becomes the premise of the next step — this is called an intermediate conclusion. Some sentences are not part of the argument at all: introductions, background, personal feelings. Set them aside when you reconstruct it.',
      },
    ],
    example: {
      title: { az: 'Epikür ölüm haqqında', en: 'Epicurus on death' },
      lines: [
        {
          az: 'Epikür “Menekeyə məktub”da təxminən belə düşünür: ölüm bizim üçün heç nədir, çünki yaxşı və pis hissdədir, ölüm isə hissin yoxluğudur.',
          en: 'In the Letter to Menoeceus, Epicurus reasons roughly like this: death is nothing to us, because good and bad lie in sensation, and death is the absence of sensation.',
        },
        { az: 'Müqəddimə 1: Yaxşı və pis yalnız hissdədir.', en: 'Premise 1: Good and bad lie only in sensation.' },
        { az: 'Müqəddimə 2: Ölüm hissin yoxluğudur.', en: 'Premise 2: Death is the absence of sensation.' },
        { az: 'Nəticə: Ölüm bizim üçün nə yaxşı, nə pisdir — “heç nədir”.', en: 'Conclusion: Death is neither good nor bad for us — it is “nothing”.' },
      ],
      note: {
        az: 'Nəticə cümlənin əvvəlindədir. Arqumenti müqəddimələrə ayıranda nəyi soruşmaq lazım olduğu aydınlaşır: həqiqətən yaxşı və pis yalnız hissdədirmi?',
        en: 'The conclusion comes first in the sentence. Splitting the argument into premises makes clear what to ask: do good and bad really lie only in sensation?',
      },
    },
    items: structureItems,
    takeaway: {
      az: 'Arqumenti oxuyanda əvvəlcə onu “müqəddimə — müqəddimə — deməli nəticə” şəklində yenidən yaz.',
      en: 'When you read an argument, first rewrite it as “premise — premise — therefore conclusion”.',
    },
    concepts: [],
  },

  // ─────────────────────────────── 3
  {
    id: 'validity',
    title: { az: 'Etibarlılıq və doğruluq', en: 'Validity and truth' },
    short: {
      az: 'Nəticə müqəddimələrdən çıxırmı? Bu, müqəddimələrin doğru olub-olmamasından ayrı sualdır.',
      en: 'Does the conclusion follow from the premises? That is a separate question from whether the premises are true.',
    },
    skill: { az: 'Formanı məzmundan ayırmaq', en: 'Separating form from content' },
    objective: {
      az: 'Nəticənin müqəddimələrdən çıxıb-çıxmadığını onun inandırıcı səslənməsindən asılı olmayaraq qiymətləndirmək; etibarlılığı sağlamlıqdan ayırmaq.',
      en: 'Judge whether a conclusion follows regardless of how plausible it sounds; tell validity from soundness.',
    },
    explain: [
      {
        az: 'Arqument etibarlıdırsa, müqəddimələr doğru olduqda nəticə də mütləq doğrudur. Etibarlılıq formaya aiddir, məzmuna yox. Müqəddimələri yanlış olan arqument də etibarlı ola bilər: “Bütün pişiklər uçur. Tom pişikdir. Deməli, Tom uçur.”',
        en: 'An argument is valid if, whenever its premises are true, its conclusion must be true too. Validity is about form, not content. An argument with false premises can still be valid: “All cats can fly. Tom is a cat. Therefore, Tom can fly.”',
      },
      {
        az: 'Etibarlı və müqəddimələri həqiqətən doğru olan arqumentə sağlam arqument deyilir. Yalnız sağlam arqument nəticənin doğru olduğunu göstərir.',
        en: 'A valid argument whose premises are actually true is called sound. Only a sound argument shows that its conclusion is true.',
      },
      {
        az: 'İki etibarlı forma: “Əgər A, onda B. A. Deməli, B.” və “Əgər A, onda B. B deyil. Deməli, A deyil.” İki tələ: “Əgər A, onda B. B. Deməli, A.” (etibarsız) və “Əgər A, onda B. A deyil. Deməli, B deyil.” (etibarsız). Etibarsızlığı göstərməyin yaxşı yolu: eyni formada, müqəddimələri doğru, nəticəsi yanlış bir arqument qur.',
        en: 'Two valid forms: “If A, then B. A. So B.” and “If A, then B. Not B. So not A.” Two traps: “If A, then B. B. So A.” (invalid) and “If A, then B. Not A. So not B.” (invalid). A good way to show invalidity: build an argument of the same form with true premises and a false conclusion.',
      },
      {
        az: 'Yeni bir forma ilə qarşılaşanda tərifə qayıt: müqəddimələri doğru, nəticəsi yanlış olan bir vəziyyət təsəvvür etmək mümkündürmü? Mümkün deyilsə, arqument etibarlıdır. Nəticənin bu gün doğru olması isə heç nəyi göstərmir.',
        en: 'When you meet a new form, go back to the definition: can you imagine a situation where the premises are true and the conclusion false? If not, the argument is valid. A conclusion that happens to be true today shows nothing.',
      },
    ],
    example: {
      title: { az: 'Doğru, amma etibarsız', en: 'True, but invalid' },
      lines: [
        { az: 'Bəzi heyvanlar uçur. Qartal heyvandır. Deməli, qartal uçur.', en: 'Some animals fly. The eagle is an animal. Therefore, the eagle flies.' },
        { az: 'Eyni forma: Bəzi heyvanlar uçur. Pinqvin heyvandır. Deməli, pinqvin uçur.', en: 'Same form: Some animals fly. The penguin is an animal. Therefore, the penguin flies.' },
      ],
      note: {
        az: 'Birinci arqumentin hər cümləsi doğrudur, amma nəticə müqəddimələrdən çıxmır — eyni forma ikinci halda yanlış nəticə verir.',
        en: 'Every sentence of the first argument is true, but the conclusion does not follow from the premises — the same form yields a false conclusion in the second case.',
      },
    },
    items: validityItems,
    takeaway: {
      az: 'Arqumentə iki ayrı sual ver: nəticə müqəddimələrdən çıxırmı? Müqəddimələr doğrudurmu?',
      en: 'Ask an argument two separate questions: does the conclusion follow? Are the premises true?',
    },
    godArg: 'moral',
    concepts: ['euthyphro'],
  },

  // ─────────────────────────────── 4
  {
    id: 'assumptions',
    title: { az: 'Gizli müqəddimələr', en: 'Hidden premises' },
    short: {
      az: 'Arqumentlər çox vaxt bir addımı demədən keçir. Ən zəif yer çox vaxt odur.',
      en: 'Arguments often skip a step without saying it. That is often the weakest spot.',
    },
    skill: { az: 'Deyilməyən addımı tapmaq', en: 'Finding the unstated step' },
    objective: {
      az: 'Arqumentin işləməsi üçün mütləq lazım olan fərziyyəni tapmaq — sadəcə mümkün olanı yox — və onun doğru olub-olmadığını soruşmaq.',
      en: 'Identify the assumption an argument actually needs — not one that is merely possible — and ask whether it is true.',
    },
    explain: [
      {
        az: 'Gündəlik danışıqda arqumentin bir müqəddiməsini demirik, çünki o, aşkar görünür. “Bu dərman təbiidir, deməli, təhlükəsizdir” cümləsində deyilməyən addım var: “Təbii olan hər şey təhlükəsizdir.” Açıq yazanda onun yanlış olduğu görünür — zəhərli göbələklər də təbiidir.',
        en: 'In everyday speech we leave a premise unsaid because it seems obvious. In “This medicine is natural, so it is safe” there is an unstated step: “Everything natural is safe.” Written out, it is plainly false — poisonous mushrooms are natural too.',
      },
      {
        az: 'Gizli müqəddiməni tapmaq üçün soruş: “Nəticənin müqəddimələrdən çıxması üçün daha nə doğru olmalıdır?” Ədalətli ol: arqumentə ən inandırıcı gizli müqəddiməni əlavə et, ən zəifini yox.',
        en: 'To find a hidden premise, ask: “What else would have to be true for the conclusion to follow?” Be fair: add the most plausible hidden premise, not the weakest one.',
      },
      {
        az: 'Bir yoxlama: güman etdiyin müqəddiməni inkar et. Arqument dağılırsa, o, həqiqətən lazım idi. Arqument yenə də işləyirsə, o, sadəcə mümkün bir fikirdir, gizli müqəddimə deyil. Səbəb haqqında arqumentlərdə ən çox gizlənən addım budur: “iki şey birlikdə dəyişirsə, biri digərinin səbəbidir”.',
        en: 'A test: deny the premise you suspect. If the argument collapses, it was really needed. If the argument still works, it was merely a possible idea, not a hidden premise. In causal arguments the step most often hidden is: “if two things change together, one causes the other”.',
      },
    ],
    example: {
      title: { az: 'Açıq yazılmış arqument', en: 'An argument written out' },
      lines: [
        { az: 'Deyilən: Seçimlərimizin səbəbi var, deməli, azad deyilik.', en: 'As said: Our choices have causes, so we are not free.' },
        { az: 'Gizli müqəddimə: Səbəbi olan seçim azad ola bilməz.', en: 'Hidden premise: A choice that has causes cannot be free.' },
      ],
      note: {
        az: 'Kompatibilistlər (məsələn, Hyum) məhz bu gizli müqəddiməni rədd edir: onlara görə azad seçim səbəbsiz seçim yox, məcburiyyətsiz seçimdir.',
        en: 'Compatibilists (Hume, for example) reject exactly this hidden premise: for them a free choice is not an uncaused choice but an uncoerced one.',
      },
    },
    items: assumptionItems,
    takeaway: {
      az: 'Arqument “aşkar” bir addımı ötürəndə dayan və onu açıq yaz. Çox vaxt mübahisə oradadır.',
      en: 'When an argument skips an “obvious” step, stop and write it out. That is often where the dispute lies.',
    },
    challenge: 'free-will',
    concepts: ['determinism', 'compatibilism'],
  },

  // ─────────────────────────────── 5
  {
    id: 'counterexamples',
    title: { az: 'Əks-nümunələr', en: 'Counterexamples' },
    short: {
      az: 'Ümumi iddianı bir yaxşı nümunə təkzib edə bilər.',
      en: 'One good case can refute a general claim.',
    },
    skill: { az: 'Ümumi iddianı sınamaq', en: 'Testing a general claim' },
    objective: {
      az: 'Həqiqi əks-nümunəni əlaqəsiz nümunədən, istisnadan və sadə fikir ayrılığından ayırmaq; iddianın quruluşuna dəyən əks-nümunə qurmaq.',
      en: 'Tell a genuine counterexample from an irrelevant case, a mere exception or plain disagreement; build one that hits the claim’s structure.',
    },
    explain: [
      {
        az: '“Bütün”, “həmişə”, “yalnız və yalnız” kimi ümumi iddialar güclüdür, amma kövrəkdir: bir əks-nümunə kifayətdir. Yaxşı əks-nümunə iki şərtə cavab verir: iddianın şərtlərinə tam uyğundur və onun nəticəsini açıq-aşkar pozur.',
        en: 'General claims — “all”, “always”, “if and only if” — are strong but fragile: one counterexample is enough. A good counterexample meets two conditions: it fully fits the claim’s conditions, and it clearly violates its conclusion.',
      },
      {
        az: 'Fəlsəfədə düşüncə təcrübələri çox vaxt əks-nümunədir. Edmund Gettier 1963-cü ildə qısa bir məqalə ilə “bilik — əsaslandırılmış doğru inancdır” tərifinə qarşı əks-nümunələr qurdu. Harri Frankfurt 1969-da “məsuliyyət başqa cür edə bilməyi tələb edir” prinsipinə qarşı bunu etdi.',
        en: 'In philosophy, thought experiments are often counterexamples. In 1963 Edmund Gettier built counterexamples to the definition “knowledge is justified true belief” in a short paper. In 1969 Harry Frankfurt did the same to the principle “responsibility requires being able to do otherwise”.',
      },
      {
        az: 'Əks-nümunə yalnız biz hala prinsipdən daha çox əmin olduqda işləyir. Kant “qapıdakı qatil” halında belə yalanı yanlış saydı — o, nümunəni qəbul etmədi və prinsipində qaldı. Bu da mümkün cavabdır, amma bədəli var.',
        en: 'A counterexample works only if we are more confident about the case than about the principle. Kant held that lying is wrong even in the case of the “murderer at the door” — he did not accept the counterexample and kept his principle. That is a possible reply too, but it has a cost.',
      },
      {
        az: '“Adətən”, “çox vaxt”, “bəzi” kimi iddialar bir istisna ilə təkzib olunmur. Asimmetriyaya da diqqət et: bir əks-nümunə ümumi iddianı təkzib edə bilər, amma bir uyğun nümunə onu sübut etmir. Və əks-nümunə iddianın özünə cavab verməlidir: “A-dırsa, B-dir” iddiası üçün “A, amma B deyil” halı lazımdır, “A deyil, amma B” halı yox.',
        en: 'Claims with “usually”, “often” or “some” are not refuted by one exception. Mind the asymmetry too: one counterexample can refute a general claim, but one fitting case does not prove it. And a counterexample must answer the claim itself: for “if A, then B” you need a case of “A but not B”, not “B without A”.',
      },
    ],
    example: {
      title: { az: 'Dayanmış saat', en: 'The stopped clock' },
      lines: [
        {
          az: 'Saata baxırsan: 3:00 göstərir. Bu saat həmişə dəqiq olub, ona görə də inanırsan ki, saat üçdür. Əslində saat düz on iki saat əvvəl dayanıb — və təsadüfən indi həqiqətən saat üçdür.',
          en: 'You look at a clock: it shows 3:00. It has always been reliable, so you believe it is three o’clock. In fact it stopped exactly twelve hours ago — and by chance it really is three o’clock now.',
        },
        { az: 'İnancın doğrudur, əsaslıdır — amma bunu bilirdinmi?', en: 'Your belief is true and justified — but did you know it?' },
      ],
      note: {
        az: 'Bu nümunəni Bertran Rassel (1948) vermişdi; Gettierin məqaləsindən əvvəl. Çoxumuz deyirik: bu, bilik deyil, şansdır. Elə isə “əsaslandırılmış doğru inanc” bilik üçün kifayət deyil.',
        en: 'Bertrand Russell gave this example (1948), before Gettier’s paper. Most of us say: this is luck, not knowledge. If so, “justified true belief” is not enough for knowledge.',
      },
    },
    items: counterexampleItems,
    takeaway: {
      az: 'Ümumi iddia eşidəndə soruş: bu iddiaya uyğun gələn, amma onun nəticəsini pozan bir hal təsəvvür edə bilərəmmi?',
      en: 'When you hear a general claim, ask: can I imagine a case that fits it but breaks its conclusion?',
    },
    challenge: 'harm',
    concepts: ['thought-experiment'],
  },

  // ─────────────────────────────── 6
  {
    id: 'objections',
    title: { az: 'Etiraz və cavab', en: 'Objections and replies' },
    short: {
      az: 'Etiraza cavab verməyin dörd yolu var. Hər birinin bədəli var.',
      en: 'There are four ways to answer an objection. Each one has a cost.',
    },
    skill: { az: 'Etirazla dürüst işləmək', en: 'Handling objections honestly' },
    objective: {
      az: 'Əsl cavabı mövzunu dəyişməkdən, şəxsə hücumdan və təkrardan ayırmaq; güclü etiraza ədalətli cavab seçmək — lazım gələndə mövqeyi daraldaraq.',
      en: 'Tell a real reply from changing the subject, attacking the person and repetition; choose a fair reply to a strong objection — narrowing the view when needed.',
    },
    explain: [
      {
        az: 'Mövqeyinə ciddi etiraz gələndə dörd klassik yol var. Rədd et: etirazın bir addımının yanlış olduğunu göstər. Fərq qoy: etirazdakı hal ilə sənin mövqeyin arasında önəmli fərq olduğunu göstər. Düzəlt: mövqeyini elə dəyiş ki, əsasını saxlasın, amma etiraza tab gətirsin. Qəbul et: etirazın qəribə nəticəsini qəbul et.',
        en: 'When a serious objection comes, there are four classic moves. Deny: show that a step in the objection is false. Distinguish: show an important difference between the objection’s case and your view. Revise: change your view so that it keeps its core but survives the objection. Bite the bullet: accept the objection’s strange conclusion.',
      },
      {
        az: 'Yaxşı mühakimə edən insan seçdiyi yolun bədəlini dürüst deyir. Həm də ədalətli olur: rəqib mövqeyin ən güclü formasına cavab verir. Mövqeyi zəif formaya salıb onu təkzib etməyə “saman adam” xətası deyilir.',
        en: 'A good reasoner states the cost of the chosen move honestly. And is fair: replies to the strongest version of the opposing view. Turning a view into a weaker version and then refuting that is called the “straw man” fallacy.',
      },
      {
        az: 'Cavab kimi görünən, amma cavab olmayan şeylər də var: mövzunu dəyişmək, etiraz edənin şəxsiyyətinə hücum etmək, iddianı sadəcə təkrarlamaq. Məhdud güzəştə getmək isə zəiflik deyil: etirazın haqlı hissəsini qəbul edib mövqeyin daha dar, daha güclü formasını müdafiə etmək olar. Hər fikir ayrılığı xəta da deyil — ciddi etiraz mübahisənin ən dəyərli hissəsidir.',
        en: 'Some things look like replies but are not: changing the subject, attacking the objector, simply repeating the claim. Conceding a limited point is no weakness: you can accept the fair part of an objection and defend a narrower, stronger version of your view. And not every disagreement is a fallacy — a serious objection is the most valuable part of a debate.',
      },
    ],
    example: {
      title: { az: 'Bir etiraz, dörd cavab', en: 'One objection, four replies' },
      lines: [
        { az: 'Mövqe: Yalan danışmaq həmişə yanlışdır.', en: 'Position: Lying is always wrong.' },
        { az: 'Etiraz: Qapıdakı qatilə yalan demək də yanlışdırmı?', en: 'Objection: Is lying to the murderer at the door wrong too?' },
        { az: 'Qəbul et: Bəli, orada da yanlışdır (Kantın cavabı).', en: 'Bite the bullet: Yes, even there it is wrong (Kant’s answer).' },
        { az: 'Fərq qoy: Susmaq və ya cavab verməmək yalan deyil.', en: 'Distinguish: Staying silent or refusing to answer is not lying.' },
        { az: 'Düzəlt: Yalan yanlışdır — həyatı xilas etmək halları istisna olmaqla.', en: 'Revise: Lying is wrong — except to save a life.' },
      ],
      note: {
        az: 'Hər cavabın bədəlinə bax: birincisi intuisiyaya ziddir, ikincisi hər halda işləmir, üçüncüsü “həmişə” sözündən imtina edir.',
        en: 'Look at each reply’s cost: the first goes against intuition, the second does not work in every case, the third gives up the word “always”.',
      },
    },
    items: objectionItems,
    takeaway: {
      az: 'Etiraza cavab verəndə soruş: hansı yolu seçirəm və bunun mənə nəyə başa gəlir?',
      en: 'When you answer an objection, ask: which move am I making, and what does it cost me?',
    },
    challenge: 'harm',
    concepts: [],
  },
]

export function findLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id)
}
