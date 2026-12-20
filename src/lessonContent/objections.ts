import type { Study } from './types'

/* Lesson 6 — Objections and replies (id: objections). Examples are illustrations made up for teaching unless marked. */

export const objections: Study = {
  overview: {
    az: 'Bu dərsdə mövqeyinə gələn etirazı ədalətlə ifadə etməyi, dörd cavab yolunu tanımağı, cavab kimi görünən, amma cavab olmayan şeyləri ayırmağı və hər yolun bədəlini görməyi öyrənəcəksən.',
    en: 'In this lesson you will learn to state an objection to your position fairly, recognise the four ways of replying, tell real replies from things that only look like them, and see what each way costs.',
  },

  intro: [
    {
      az: 'Ciddi bir mövqeyin etirazsız qalması demək olar ki, mümkün deyil. Etiraz gələndə iki asan, amma pis yol var: ya onu görməmək, ya da dərhal təslim olmaq. Yaxşı mühakimə bu ikisinin arasındadır: etirazı dinləmək, onun haqlı tərəfini görmək və düşünülmüş cavab seçmək.',
      en: 'A serious position will almost never escape objections. When one comes, there are two easy but poor responses: ignore it, or give up at once. Good judgement lies between them: hear the objection, see what is right in it, and choose a considered reply.',
    },
    {
      az: 'Bu dərs əvvəlki dərslərin hamısını bir yerə yığır. Etiraz çox vaxt ya bir müqəddiməyə hücum edir, ya gizli müqəddiməni üzə çıxarır, ya da əks-nümunə gətirir. Ona cavab vermək üçün arqumentin quruluşunu, etibarlılığını və ümumi iddialarını görmək lazımdır.',
      en: 'This lesson brings all the earlier ones together. An objection usually attacks a premise, exposes a hidden premise, or brings a counterexample. To reply, you need to see the argument’s structure, its validity and its general claims.',
    },
  ],

  idea: [
    {
      az: 'Mövqeyinə ciddi etiraz gələndə dörd klassik yol var. Rədd et: etirazın bir addımının yanlış olduğunu göstər. Fərq qoy: etirazdakı hal ilə sənin mövqeyin arasında önəmli fərq olduğunu göstər. Düzəlt: mövqeyini elə dəyiş ki, əsasını saxlasın, amma etiraza tab gətirsin. Qəbul et: etirazın qəribə görünən nəticəsini açıq qəbul et.',
      en: 'When a serious objection comes, there are four classic ways to reply. Reject it: show that one of its steps is false. Distinguish: show there is an important difference between the objection’s case and your position. Revise: change your position so it keeps its core but survives the objection. Accept: openly accept the strange-seeming consequence the objection points to.',
    },
    {
      az: 'Hər yolun bədəli var və yaxşı mühakimə edən insan bunu dürüst deyir. Rədd etmək üçün etirazın həqiqətən səhv addımı olmalıdır. Fərq qoymaq üçün fərq həqiqətən önəmli olmalıdır. Düzəltmək mövqeyi daraldır. Qəbul etmək isə çox vaxt intuisiyaya zidd nəticə ilə yaşamaq deməkdir.',
      en: 'Each way has a cost, and someone who judges well says so honestly. To reject, the objection must really contain a false step. To distinguish, the difference must really matter. Revising narrows the position. Accepting often means living with a counter-intuitive result.',
    },
  ],

  concepts: [
    {
      term: { az: 'Etiraz', en: 'Objection' },
      def: { az: 'Mövqenin və ya onu dəstəkləyən arqumentin yanlış olduğuna səbəb göstərən fikir.', en: 'A reason to think a position, or the argument for it, is mistaken.' },
      body: [
        {
          az: 'Etiraz özü də arqumentdir: onun da müqəddimələri və nəticəsi var. Ona görə də etirazı əvvəlcə dəqiq ifadə et — ideal halda elə ki, etiraz edən deyə bilsin: “Bəli, mən məhz bunu nəzərdə tuturdum.”',
          en: 'An objection is itself an argument, with premises and a conclusion. So first state it precisely — ideally so that the objector could say, “Yes, that is exactly what I meant.”',
        },
      ],
    },
    {
      term: { az: 'Saman adam', en: 'Straw man' },
      def: {
        az: 'Rəqib mövqeyi zəif və ya təhrif olunmuş formaya salıb onu təkzib etmək xətası.',
        en: 'The error of recasting an opposing view in a weak or distorted form and refuting that instead.',
      },
      body: [
        {
          az: 'Saman adamı təkzib etmək asandır, amma əsl mövqe toxunulmaz qalır. Bunun əksi rəqib mövqeyin ən güclü formasına cavab verməkdir — bu həm ədalətli, həm də daha faydalıdır: ən güclü formaya tab gətirən cavab zəif formalara da tab gətirir.',
          en: 'A straw man is easy to refute, but the real view is left untouched. The opposite is replying to the strongest form of the opposing view — fairer and more useful: a reply that survives the strongest form survives the weaker ones too.',
        },
      ],
    },
    {
      term: { az: 'Cavab kimi görünən, amma cavab olmayan', en: 'Things that look like replies but aren’t' },
      def: {
        az: 'Mövzunu dəyişmək, etiraz edənin şəxsiyyətinə hücum etmək və iddianı sadəcə təkrarlamaq.',
        en: 'Changing the subject, attacking the person who objects, and simply repeating the claim.',
      },
      body: [
        {
          az: 'Bunların heç biri etirazın müqəddimələrinə və ya nəticəsinə toxunmur. “Sən bunu deyirsən, çünki …” cümləsi etiraz edən haqqındadır, etiraz haqqında yox. Etiraz kimdən gəlirsə gəlsin, doğru və ya yanlış olması dəyişmir.',
          en: 'None of these touches the objection’s premises or conclusion. “You only say that because …” is about the objector, not the objection. Whoever it comes from, whether it is right doesn’t change.',
        },
      ],
    },
    {
      term: { az: 'Məhdud güzəşt', en: 'Limited concession' },
      def: {
        az: 'Etirazın haqlı hissəsini qəbul edib mövqeyin daha dar, daha güclü formasını müdafiə etmək.',
        en: 'Granting the fair part of an objection and defending a narrower, stronger form of the position.',
      },
      body: [
        {
          az: 'Bu, zəiflik deyil. “Həmişə” əvəzinə “demək olar ki, həmişə” və ya “bu şərtlərdə” demək mövqeyi daha dəqiq və daha müdafiə oluna bilən edir. Hər fikir ayrılığı da xəta deyil: ciddi etiraz mübahisənin davam etdiyini göstərir.',
          en: 'This is not weakness. Saying “almost always” or “under these conditions” instead of “always” makes the position more precise and easier to defend. And not every disagreement is an error: a serious objection shows the debate is still open.',
        },
      ],
    },
  ],

  compare: {
    title: { az: 'Pis cavab və yaxşı cavab', en: 'A bad reply and a good one' },
    a: {
      label: { az: 'Cavab deyil', en: 'Not a reply' },
      tone: 'bad',
      quote: {
        az: 'Mövqe: “Məktəbdə forma məcburi olmalıdır, çünki şagirdlər arasında sosial fərqi azaldır.” Etiraz: “Bahalı telefon və çanta fərqi yenə də göstərir.” Cavab: “Sən həmişə hər şeyə etiraz edirsən.”',
        en: 'Position: “School uniform should be compulsory, because it reduces social differences between pupils.” Objection: “Expensive phones and bags still show the difference.” Reply: “You always object to everything.”',
      },
      note: { az: 'Etiraz edənə hücumdur; etirazın özünə toxunmur.', en: 'An attack on the objector; it doesn’t touch the objection.' },
    },
    b: {
      label: { az: 'Dürüst cavab', en: 'An honest reply' },
      tone: 'good',
      quote: {
        az: '“Haqlısan, forma fərqi tam aradan qaldırmır. Mövqeyimi daraldıram: forma ən çox görünən gündəlik fərqi — geyimi — azaldır, bu da faydalıdır.”',
        en: '“You’re right, uniform doesn’t remove the difference entirely. I’ll narrow my position: uniform reduces the most visible daily difference — clothing — and that is worthwhile.”',
      },
      note: { az: 'Etirazın haqlı hissəsi qəbul olunur, mövqe düzəldilir.', en: 'The fair part of the objection is granted, and the position revised.' },
      parts: [
        { role: 'objection', label: { az: 'Etiraz', en: 'Objection' }, text: { az: 'Telefon və çanta fərqi göstərir.', en: 'Phones and bags show the difference.' } },
        { role: 'reply', label: { az: 'Güzəşt', en: 'Concession' }, text: { az: 'Forma fərqi tam aradan qaldırmır.', en: 'Uniform doesn’t remove the difference entirely.' } },
        {
          role: 'conclusion',
          label: { az: 'Düzəldilmiş mövqe', en: 'Revised position' },
          text: { az: 'Forma ən görünən gündəlik fərqi azaldır.', en: 'Uniform reduces the most visible daily difference.' },
        },
      ],
    },
    after: [
      {
        az: 'Düzəltmənin bədəli var: mövqe artıq “sosial fərqi azaldır” kimi geniş iddia etmir. Amma qalan iddia daha güclüdür, çünki etirazdan keçib. İndi növbəti sual açılır: geyim fərqini azaltmaq məcburiyyəti əsaslandırmaq üçün kifayətdirmi?',
        en: 'The revision has a cost: the position no longer makes the broad claim “reduces social difference”. But what remains is stronger, because it has survived the objection. Now the next question opens: is reducing clothing differences enough to justify making it compulsory?',
      },
    ],
  },

  real: {
    title: { az: 'Fəlsəfi nümunə: qapıdakı qatil', en: 'A philosophical example: the murderer at the door' },
    setting: {
      az: 'Mövqe: “Yalan danışmaq həmişə yanlışdır.” Etiraz: qatil qapını döyür və dostunun harada gizləndiyini soruşur. Ona yalan demək də yanlışdırmı? Bu etiraza dörd cavab mümkündür.',
      en: 'Position: “Lying is always wrong.” Objection: a murderer knocks and asks where your friend is hiding. Is lying to him wrong too? There are four possible replies.',
    },
    parts: [
      {
        role: 'reply',
        label: { az: 'Qəbul et', en: 'Accept' },
        text: { az: 'Bəli, orada da yanlışdır. (Kant bu cavabı müdafiə etmişdir.)', en: 'Yes, even there it is wrong. (Kant defended this answer.)' },
      },
      { role: 'reply', label: { az: 'Fərq qoy', en: 'Distinguish' }, text: { az: 'Susmaq və ya cavab verməmək yalan deyil.', en: 'Staying silent or refusing to answer is not lying.' } },
      {
        role: 'reply',
        label: { az: 'Düzəlt', en: 'Revise' },
        text: { az: 'Yalan yanlışdır — həyatı xilas etmək halları istisna olmaqla.', en: 'Lying is wrong — except to save a life.' },
      },
      {
        role: 'reply',
        label: { az: 'Rədd et', en: 'Reject' },
        text: {
          az: 'Etirazın bir addımını şübhə altına al — məsələn, belə halda yalanın həqiqətən dostu xilas edəcəyini.',
          en: 'Question one of the objection’s steps — for example, that the lie would really save your friend.',
        },
      },
    ],
    notes: [
      {
        az: 'Hər cavabın bədəlinə bax: birincisi əksəriyyətimizin intuisiyasına ziddir; ikincisi hər halda işləmir (bəzən susmaq da dostu ələ verir); üçüncüsü “həmişə” sözündən imtina edir; dördüncüsü etirazı zəiflədir, amma qatilin dostu tapa biləcəyi halları aradan qaldırmır.',
        en: 'Look at each reply’s cost: the first goes against most people’s intuitions; the second doesn’t always work (sometimes silence gives the friend away too); the third gives up the word “always”; the fourth weakens the objection but doesn’t rule out cases where the murderer would find the friend.',
      },
    ],
  },

  mistakes: [
    {
      title: { az: 'Saman adamla mübarizə', en: 'Fighting a straw man' },
      body: { az: 'Etirazı zəif formaya salıb ona cavab vermək. Əvvəlcə etirazı onun ən güclü formasında ifadə et.', en: 'Recasting the objection in a weak form and answering that. State it in its strongest form first.' },
      example: {
        az: '“Sən deyirsən ki, heç vaxt heç bir qayda olmamalıdır” — etiraz edən bunu deməmişdi.',
        en: '“So you’re saying there should never be any rules at all” — the objector never said that.',
      },
    },
    {
      title: { az: 'Mövzunu dəyişmək', en: 'Changing the subject' },
      body: { az: 'Etirazdan başqa, rahat bir məsələyə keçmək cavab deyil.', en: 'Moving to some other, more comfortable issue is not a reply.' },
      example: {
        az: '“Forma haqqında danışırıq, amma əsl problem dərsliklərin keyfiyyətidir.”',
        en: '“We’re talking about uniform, but the real problem is the quality of textbooks.”',
      },
    },
    {
      title: { az: 'Şəxsə hücum', en: 'Attacking the person' },
      body: { az: 'Etirazın kimdən gəldiyi onun doğru olub-olmadığını dəyişmir.', en: 'Who an objection comes from doesn’t change whether it is right.' },
      example: { az: '“Sən sürücüsən, ona görə belə deyirsən.”', en: '“You only say that because you drive.”' },
    },
    {
      title: { az: 'İddianı sadəcə təkrarlamaq', en: 'Simply repeating the claim' },
      body: { az: 'Mövqeyi yenidən, daha yüksək səslə demək etiraza cavab vermir.', en: 'Stating the position again, more loudly, doesn’t answer the objection.' },
    },
    {
      title: { az: 'Hər etirazda təslim olmaq', en: 'Giving up at every objection' },
      body: {
        az: 'Etiraz mövqenin yanlış olduğunu avtomatik göstərmir. Bəzən onu rədd etmək və ya fərq qoymaq tam haqlıdır.',
        en: 'An objection doesn’t automatically show a position is wrong. Sometimes rejecting it or drawing a distinction is entirely justified.',
      },
    },
    {
      title: { az: 'Bədəli gizlətmək', en: 'Hiding the cost' },
      body: {
        az: 'Seçdiyin yolun nəyə başa gəldiyini açıq de. Dürüst güzəşt mövqeni zəiflətmir, ona inamı artırır.',
        en: 'Say openly what your chosen route costs. An honest concession doesn’t weaken a position; it makes it more credible.',
      },
    },
  ],

  check: {
    prompt: {
      az: 'Mövqe: “Şəhərdə sürət 30 km/saat ilə məhdudlaşdırılmalıdır, çünki bu, piyadaların həyatını qoruyur.” Etiraz: “Təcili yardım maşınları da yavaşlayacaq.” Hər cavab hansı yoldur?',
      en: 'Position: “Speed in the city should be limited to 30 km/h, because it protects pedestrians’ lives.” Objection: “Ambulances will slow down too.” Which route does each reply take?',
    },
    labels: [
      { id: 'reject', text: { az: 'Rədd et', en: 'Reject' } },
      { id: 'revise', text: { az: 'Düzəlt', en: 'Revise' } },
      { id: 'accept', text: { az: 'Qəbul et', en: 'Accept' } },
      { id: 'none', text: { az: 'Cavab deyil', en: 'Not a reply' } },
    ],
    items: [
      {
        id: 'r1',
        text: {
          az: '“Təcili yardım maşınlarına bu məhdudiyyət şamil olunmur — onlar onsuz da xüsusi qaydalarla hərəkət edir.”',
          en: '“The limit doesn’t apply to ambulances — they already drive under special rules.”',
        },
        answer: 'reject',
        why: {
          az: 'Etirazın müqəddiməsini — təcili yardımın yavaşlayacağını — yanlış sayır.',
          en: 'It treats the objection’s premise — that ambulances will slow down — as false.',
        },
      },
      {
        id: 'r2',
        text: {
          az: '“Məhdudiyyət yalnız yaşayış küçələrinə aid olsun; təcili yardımın əsas yolları olan magistrallara yox.”',
          en: '“Let the limit apply only to residential streets, not to the main roads ambulances mostly use.”',
        },
        answer: 'revise',
        why: { az: 'Mövqe daraldılır: əsası (piyadaları qorumaq) qalır, etiraza tab gətirir.', en: 'The position is narrowed: its core (protecting pedestrians) stays, and it survives the objection.' },
      },
      {
        id: 'r3',
        text: {
          az: '“Bəli, təcili yardım bir az yavaşlaya bilər; piyadaların qorunması buna dəyər.”',
          en: '“Yes, ambulances may slow down a little; protecting pedestrians is worth it.”',
        },
        answer: 'accept',
        why: { az: 'Etirazın nəticəsi açıq qəbul olunur və bədəli ilə birlikdə müdafiə edilir.', en: 'The objection’s consequence is openly accepted and defended along with its cost.' },
      },
      {
        id: 'r4',
        text: { az: '“Sən sürücüsən, ona görə belə deyirsən.”', en: '“You only say that because you drive.”' },
        answer: 'none',
        why: { az: 'Şəxsə hücumdur; etirazın özünə toxunmur.', en: 'An attack on the person; it doesn’t touch the objection.' },
      },
      {
        id: 'r5',
        text: {
          az: '“Sürət məhdudiyyəti piyadaları qoruyur, deməli, 30 km/saat olmalıdır.”',
          en: '“A speed limit protects pedestrians, so it should be 30 km/h.”',
        },
        answer: 'none',
        why: { az: 'Mövqenin sadəcə təkrarıdır; etiraza cavab vermir.', en: 'Just a repetition of the position; it doesn’t answer the objection.' },
      },
    ],
  },

  summary: [
    { az: 'Etirazı əvvəlcə onun ən güclü formasında ifadə et.', en: 'First state the objection in its strongest form.' },
    { az: 'Dörd yol: rədd et, fərq qoy, düzəlt, qəbul et.', en: 'Four routes: reject, distinguish, revise, accept.' },
    { az: 'Hər yolun bədəli var — onu açıq de.', en: 'Every route has a cost — say it openly.' },
    { az: 'Mövzunu dəyişmək, şəxsə hücum və təkrar cavab deyil.', en: 'Changing the subject, personal attacks and repetition are not replies.' },
    { az: 'Məhdud güzəşt mövqeni daha dəqiq və güclü edə bilər.', en: 'A limited concession can make a position more precise and stronger.' },
    { az: 'Ciddi etiraz mübahisənin hələ açıq olduğunu göstərir.', en: 'A serious objection shows the debate is still open.' },
  ],

  next: {
    az: 'Bu, son dərsdir. Altı bacarığı birlikdə işlətmək üçün çağırışlara keç: orada arqumenti tanıyacaq, açacaq, yoxlayacaq və ona etiraz edəcəksən.',
    en: 'This is the last lesson. To use all six skills together, go to the challenges: there you will recognise, lay out, check and object to arguments.',
  },
}
