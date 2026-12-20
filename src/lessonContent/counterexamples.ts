import type { Study } from './types'

/* Lesson 5 — Counterexamples (id: counterexamples). Examples are illustrations made up for teaching unless marked. */

export const counterexamples: Study = {
  overview: {
    az: 'Bu dərsdə ümumi iddianı bir hal ilə sınamağı, həqiqi əks-nümunəni uyğun nümunədən, istisnadan və sadə fikir ayrılığından ayırmağı və öz əks-nümunəni qurmağı öyrənəcəksən.',
    en: 'In this lesson you will learn to test a general claim with a single case, tell a real counterexample from a confirming instance, an exception or mere disagreement, and build counterexamples of your own.',
  },

  intro: [
    {
      az: 'Ümumi iddialar hər yerdədir: “Pul xoşbəxtlik gətirmir”, “Bütün siyasətçilər eynidir”, “Çox oxuyan həmişə uğur qazanır.” Onlar güclü səslənir, çünki çox şeyi birdən əhatə edir. Amma elə buna görə də kövrəkdirlər: “bütün” deyən iddianı bir yaxşı seçilmiş hal sarsıda bilər.',
      en: 'General claims are everywhere: “Money doesn’t bring happiness”, “All politicians are the same”, “Those who study hard always succeed.” They sound powerful because they cover a lot at once. But that is exactly why they are fragile: a claim that says “all” can be shaken by one well-chosen case.',
    },
    {
      az: 'Əks-nümunə qurmaq fəlsəfənin əsas alətlərindən biridir. Bir anlayışın tərifi təklif olunanda filosoflar soruşur: bu tərifə uyğun gələn, amma anlayışa uyğun gəlməyən bir hal varmı? Fəlsəfədəki məşhur düşüncə təcrübələrinin çoxu məhz belə əks-nümunələrdir.',
      en: 'Building counterexamples is one of philosophy’s main tools. When a definition of a concept is proposed, philosophers ask: is there a case that fits the definition but not the concept? Many of philosophy’s famous thought experiments are counterexamples of exactly this kind.',
    },
  ],

  idea: [
    {
      az: 'Əks-nümunə ümumi iddianın şərtlərinə tam uyğun gələn, amma onun dediyini pozan haldır. “Bütün A-lar B-dir” iddiası üçün A olan, amma B olmayan bir şey lazımdır. “Əgər A, onda B” üçün A-nın olduğu, B-nin isə olmadığı hal lazımdır.',
      en: 'A counterexample is a case that fully meets the conditions of a general claim yet breaks what it says. For “All A are B” you need something that is A but not B. For “If A, then B” you need a case where A holds and B does not.',
    },
    {
      az: 'Burada asimmetriya var: bir əks-nümunə ümumi iddianı təkzib edə bilər, amma minlərlə uyğun nümunə onu sübut etmir. Min ağ qu quşu “bütün qu quşları ağdır” iddiasını sübut etmir; bir qara qu quşu isə onu təkzib edir.',
      en: 'There is an asymmetry here: one counterexample can refute a general claim, but thousands of confirming cases don’t prove it. A thousand white swans don’t prove “all swans are white”; one black swan refutes it.',
    },
    {
      az: 'Əks-nümunənin gücü bizim hala nə qədər əmin olduğumuzdan asılıdır. Əgər hala prinsipdən daha çox əminiksə, prinsipi düzəldirik. Əgər prinsipə haldan daha çox əminiksə, halı rədd edə bilərik. Kant “qapıdakı qatil” halında belə yalanı yanlış saydı — o, nümunəni qəbul etmədi və prinsipində qaldı. Bu da mümkün cavabdır, amma bədəli var.',
      en: 'How strong a counterexample is depends on how sure we are about the case. If we are surer of the case than of the principle, we revise the principle. If we are surer of the principle, we may reject the case. Kant held lying wrong even in the “murderer at the door” case — he did not accept the example and kept his principle. That is a possible answer too, but it has a cost.',
    },
  ],

  concepts: [
    {
      term: { az: 'Ümumi iddia', en: 'General claim' },
      def: {
        az: 'Bir qrupun hamısı haqqında və ya istisnasız danışan iddia: “bütün”, “heç bir”, “həmişə”, “yalnız”.',
        en: 'A claim about all of a group, or without exception: “all”, “no”, “always”, “only”.',
      },
      body: [
        {
          az: 'Gündəlik dildə “bütün” sözü çox vaxt deyilmir: “Pişiklər suyu sevmir” cümləsi bəzən “bütün pişiklər”, bəzən “pişiklərin çoxu” deməkdir. Əks-nümunə axtarmazdan əvvəl iddianın hansını nəzərdə tutduğunu aydınlaşdır.',
          en: 'In everyday speech “all” is often left unsaid: “Cats don’t like water” sometimes means “all cats”, sometimes “most cats”. Before looking for a counterexample, make clear which one is meant.',
        },
      ],
    },
    {
      term: { az: 'Əks-nümunə', en: 'Counterexample' },
      def: {
        az: 'İddianın şərtlərinə uyğun gələn, amma onun nəticəsini pozan konkret hal.',
        en: 'A specific case that meets the claim’s conditions but breaks its conclusion.',
      },
      body: [
        {
          az: 'Yaxşı əks-nümunə iki yoxlamadan keçir. Birincisi: hal həqiqətən iddianın şərtlərinə uyğundurmu? İkincisi: hal iddianın dediyini açıq-aşkar pozurmu? Biri çatışmırsa, əks-nümunə yoxdur.',
          en: 'A good counterexample passes two checks. First: does the case really meet the claim’s conditions? Second: does it plainly break what the claim says? If either is missing, there is no counterexample.',
        },
      ],
      example: {
        az: '“Bütün metallar suda batır.” — Litium metaldır, sıxlığı sudan azdır və suda batmır (su ilə reaksiyaya da girir). Bu, əks-nümunədir.',
        en: '“All metals sink in water.” — Lithium is a metal, less dense than water, and does not sink (it also reacts with water). This is a counterexample.',
      },
    },
    {
      term: { az: 'Ehtimal iddiası', en: 'Probabilistic claim' },
      def: {
        az: '“Adətən”, “çox vaxt”, “bəzən” kimi sözlərlə deyilən, istisnaya yer qoyan iddia.',
        en: 'A claim made with words like “usually”, “often”, “sometimes”, which leaves room for exceptions.',
      },
      body: [
        {
          az: 'Belə iddianı bir istisna təkzib etmir: “Yay adətən istidir” iddiası bir soyuq yay günü ilə yanlış olmur. Onu sınamaq üçün tək hal yox, çoxlu müşahidə — statistika — lazımdır.',
          en: 'A single exception doesn’t refute such a claim: “Summer is usually hot” isn’t made false by one cold summer day. Testing it takes not one case but many observations — statistics.',
        },
      ],
    },
    {
      term: { az: 'Düşüncə təcrübəsi', en: 'Thought experiment' },
      def: {
        az: 'Bir prinsipi sınamaq üçün diqqətlə qurulmuş təsəvvür olunan hal.',
        en: 'A carefully built imagined case used to test a principle.',
      },
      body: [
        {
          az: 'Fəlsəfi əks-nümunələrin çoxu təsəvvür olunan haldır: onların real olması yox, ardıcıl və mümkün olması vacibdir. Edmund Gettier 1963-cü ildə qısa bir məqalə ilə “bilik — əsaslandırılmış doğru inancdır” tərifinə qarşı belə hallar qurdu; Harri Frankfurt 1969-da “məsuliyyət başqa cür edə bilməyi tələb edir” prinsipinə qarşı bunu etdi.',
          en: 'Most philosophical counterexamples are imagined cases: what matters is not that they are real but that they are coherent and possible. In a short 1963 paper Edmund Gettier built such cases against the definition “knowledge is justified true belief”; in 1969 Harry Frankfurt did the same against the principle that responsibility requires being able to do otherwise.',
        },
      ],
    },
  ],

  compare: {
    title: { az: 'Uyğun nümunə və əks-nümunə', en: 'Confirming case and counterexample' },
    a: {
      label: { az: 'Uyğun nümunə', en: 'Confirming case' },
      tone: 'bad',
      quote: { az: '“Bütün metallar suda batır. Baxın, dəmir mismar batdı.”', en: '“All metals sink in water. Look, the iron nail sank.”' },
      note: {
        az: 'Mismar iddiaya uyğundur, amma iddianı sübut etmir: “bütün” haqqında danışmaq üçün bir hal kifayət deyil.',
        en: 'The nail fits the claim, but doesn’t prove it: one case is not enough to speak about “all”.',
      },
    },
    b: {
      label: { az: 'Əks-nümunə', en: 'Counterexample' },
      tone: 'good',
      quote: { az: '“Litium metaldır, amma suda batmır.”', en: '“Lithium is a metal, but it doesn’t sink in water.”' },
      note: { az: 'Bir hal kifayətdir: iddia bu formada yanlışdır.', en: 'One case is enough: the claim, as stated, is false.' },
      parts: [
        { role: 'other', label: { az: 'İddia', en: 'Claim' }, text: { az: 'Bütün metallar suda batır.', en: 'All metals sink in water.' } },
        { role: 'premise', label: { az: 'Şərt ödənir', en: 'Condition met' }, text: { az: 'Litium metaldır.', en: 'Lithium is a metal.' } },
        { role: 'conclusion', label: { az: 'Nəticə pozulur', en: 'Result broken' }, text: { az: 'Litium suda batmır.', en: 'Lithium doesn’t sink in water.' } },
      ],
    },
    after: [
      {
        az: 'Bu, asimmetriyanın özüdür. Uyğun nümunələr iddiaya güvənimizi bir az artıra bilər, amma onu sübut etmir. Bir aydın əks-nümunə isə iddianı bu formada saxlamağa imkan vermir — onu ya daraltmaq (“metalların çoxu suda batır”), ya da atmaq lazımdır.',
        en: 'This is the asymmetry itself. Confirming cases may raise our confidence a little, but they don’t prove the claim. One clear counterexample, though, means the claim can’t stand as stated — it has to be narrowed (“most metals sink in water”) or dropped.',
      },
    ],
  },

  real: {
    title: { az: 'Fəlsəfi nümunə: dayanmış saat', en: 'A philosophical example: the stopped clock' },
    setting: {
      az: 'Saata baxırsan: 3:00 göstərir. Bu saat həmişə dəqiq olub, ona görə də inanırsan ki, saat üçdür. Əslində saat düz on iki saat əvvəl dayanıb — və təsadüfən indi həqiqətən saat üçdür. Bu nümunəni Bertran Rassel (1948) vermişdi, Gettierin məqaləsindən əvvəl.',
      en: 'You look at a clock: it says 3:00. It has always been reliable, so you believe it is three o’clock. In fact it stopped exactly twelve hours ago — and, by chance, it really is three now. Bertrand Russell gave this example (1948), before Gettier’s paper.',
    },
    parts: [
      {
        role: 'other',
        label: { az: 'Yoxlanan iddia', en: 'Claim tested' },
        text: { az: 'Əsaslandırılmış doğru inanc bilikdir.', en: 'Justified true belief is knowledge.' },
      },
      {
        role: 'premise',
        label: { az: 'Şərtlər ödənir', en: 'Conditions met' },
        text: { az: 'İnancın doğrudur və əsaslıdır (saat həmişə dəqiq olub).', en: 'Your belief is true and justified (the clock has always been reliable).' },
      },
      {
        role: 'conclusion',
        label: { az: 'Nəticə pozulur', en: 'Result broken' },
        text: { az: 'Amma çoxumuz deyirik: bu, bilik deyil, şansdır.', en: 'But most of us say: that isn’t knowledge, it’s luck.' },
      },
    ],
    notes: [
      {
        az: 'Əgər hal haqqında bu hökmə tərifdən daha çox əminiksə, “əsaslandırılmış doğru inanc” bilik üçün kifayət deyil. Gettierdən sonra filosoflar tərifə dördüncü şərt əlavə etməyə çalışdılar — bu, əks-nümunəyə verilən tipik cavabdır: iddianı atmaq yox, düzəltmək.',
        en: 'If we are surer of this verdict about the case than of the definition, “justified true belief” is not enough for knowledge. After Gettier, philosophers tried to add a fourth condition to the definition — a typical response to a counterexample: not dropping the claim, but repairing it.',
      },
    ],
  },

  mistakes: [
    {
      title: { az: 'Uyğun nümunəni sübut saymaq', en: 'Taking a confirming case as proof' },
      body: { az: 'Ümumi iddiaya uyğun gələn hal onu sübut etmir.', en: 'A case that fits a general claim does not prove it.' },
      example: { az: '“Mənim tanıdığım hər riyaziyyatçı şahmat oynayır, deməli, bütün riyaziyyatçılar oynayır.”', en: '“Every mathematician I know plays chess, so all mathematicians do.”' },
    },
    {
      title: { az: 'Ehtimal iddiasını bir istisna ilə “təkzib etmək”', en: '“Refuting” a probabilistic claim with one exception' },
      body: { az: '“Adətən” deyən iddia istisnaya yer qoyur.', en: 'A claim that says “usually” leaves room for exceptions.' },
      example: {
        az: '“Siqaret çəkmək adətən sağlamlığa zərər verir” — “babam siqaret çəkirdi və uzun yaşadı” bunu təkzib etmir.',
        en: '“Smoking usually harms health” — “my grandfather smoked and lived long” doesn’t refute it.',
      },
    },
    {
      title: { az: 'Şərtə uyğun olmayan hal gətirmək', en: 'Bringing a case that doesn’t meet the condition' },
      body: {
        az: '“A-dırsa, B-dir” iddiası üçün “A, amma B deyil” lazımdır, “A deyil, amma B” yox.',
        en: 'For “if A, then B” you need “A but not B”, not “not A but B”.',
      },
      example: {
        az: '“Çox oxuyan imtahandan keçir.” — “Elnur az oxudu, amma keçdi” əks-nümunə deyil.',
        en: '“Whoever studies hard passes.” — “Elnur barely studied but passed” is not a counterexample.',
      },
    },
    {
      title: { az: 'Fikir ayrılığını əks-nümunə saymaq', en: 'Calling disagreement a counterexample' },
      body: { az: '“Mən razı deyiləm” konkret hal deyil. Əks-nümunə iddianı pozan haldır.', en: '“I disagree” is not a case. A counterexample is a case that breaks the claim.' },
    },
    {
      title: { az: 'Ardıcıl olmayan hal qurmaq', en: 'Building an incoherent case' },
      body: {
        az: 'Təsəvvür olunan hal da öz-özünə zidd olmamalıdır. Mümkün olmayan hal heç nəyi təkzib etmir.',
        en: 'An imagined case must not contradict itself. An impossible case refutes nothing.',
      },
    },
    {
      title: { az: 'Əks-nümunədən sonra iddianı tam atmaq', en: 'Throwing out the whole claim after one counterexample' },
      body: {
        az: 'Çox vaxt iddianı düzəltmək olar: “bütün” əvəzinə “çoxu” demək və ya şərti dəqiqləşdirmək. Növbəti dərs bu seçimlərdən danışır.',
        en: 'Often the claim can be repaired: saying “most” instead of “all”, or sharpening the condition. The next lesson is about these choices.',
      },
    },
  ],

  check: {
    prompt: {
      az: 'İddia: “İmtahana hazırlaşan bütün tələbələr kitabxanadan istifadə edir.” Hər hal bu iddiaya əks-nümunədirmi?',
      en: 'Claim: “Every student preparing for an exam uses the library.” Is each case a counterexample to it?',
    },
    labels: [
      { id: 'yes', text: { az: 'Əks-nümunədir', en: 'Counterexample' } },
      { id: 'no', text: { az: 'Əks-nümunə deyil', en: 'Not a counterexample' } },
    ],
    items: [
      {
        id: 'k1',
        text: { az: 'Nigar tələbədir, imtahana hazırlaşır, amma yalnız evdə oxuyur.', en: 'Nigar is a student preparing for an exam, but she only studies at home.' },
        answer: 'yes',
        why: { az: 'Şərt ödənir (hazırlaşan tələbə), nəticə pozulur (kitabxanadan istifadə etmir).', en: 'The condition is met (a student preparing), the result is broken (doesn’t use the library).' },
      },
      {
        id: 'k2',
        text: { az: 'Elnur tələbədir, imtahana hazırlaşır və kitabxanada oxuyur.', en: 'Elnur is a student preparing for an exam, and he studies in the library.' },
        answer: 'no',
        why: { az: 'Uyğun nümunədir — iddiaya uyğun gəlir, onu təkzib etmir.', en: 'A confirming case — it fits the claim and doesn’t refute it.' },
      },
      {
        id: 'k3',
        text: { az: 'Kamal tələbə deyil və kitabxanaya getmir.', en: 'Kamal isn’t a student and doesn’t go to the library.' },
        answer: 'no',
        why: { az: 'Şərt ödənmir: iddia yalnız imtahana hazırlaşan tələbələr haqqındadır.', en: 'The condition isn’t met: the claim is only about students preparing for an exam.' },
      },
      {
        id: 'k4',
        text: { az: 'Tələbələrin çoxu evdə oxumağı sevir.', en: 'Most students like studying at home.' },
        answer: 'no',
        why: {
          az: 'Bu, konkret hal deyil, ümumi fikirdir; evdə oxumağı sevənlər kitabxanadan da istifadə edə bilər.',
          en: 'This is a general remark, not a case; those who like studying at home may use the library as well.',
        },
      },
      {
        id: 'k5',
        text: { az: 'Rauf müəllimdir və kitabxanadan istifadə etmir.', en: 'Rauf is a teacher and doesn’t use the library.' },
        answer: 'no',
        why: { az: 'Rauf tələbə deyil, iddianın şərtinə uyğun gəlmir.', en: 'Rauf isn’t a student, so he doesn’t meet the claim’s condition.' },
      },
    ],
  },

  summary: [
    { az: 'Əks-nümunə: şərtə uyğun gələn, amma nəticəni pozan hal.', en: 'Counterexample: a case that meets the condition but breaks the result.' },
    { az: 'Bir əks-nümunə ümumi iddianı təkzib edə bilər; uyğun nümunələr onu sübut etmir.', en: 'One counterexample can refute a general claim; confirming cases don’t prove it.' },
    { az: '“Adətən” deyən iddianı bir istisna təkzib etmir.', en: 'A claim that says “usually” isn’t refuted by one exception.' },
    { az: '“A-dırsa, B-dir” üçün “A, amma B deyil” halı lazımdır.', en: 'For “if A, then B” you need a case of “A but not B”.' },
    { az: 'Əks-nümunənin gücü hala nə qədər əmin olduğumuzdan asılıdır.', en: 'A counterexample’s force depends on how sure we are of the case.' },
    { az: 'Əks-nümunədən sonra iddianı çox vaxt düzəltmək olar.', en: 'After a counterexample a claim can often be repaired.' },
  ],

  next: {
    az: 'Əks-nümunə ən güclü etirazlardan biridir. Son dərsdə mövqeyinə gələn etiraza necə dürüst cavab verməyi və hər cavabın bədəlini öyrənəcəyik.',
    en: 'A counterexample is one of the strongest objections. In the last lesson we learn how to answer an objection to your own position honestly — and what each answer costs.',
  },
}
