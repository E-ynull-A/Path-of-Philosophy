import type { PracticeItem } from './reasoningData'

/*
 * Practice items for lessons 4–6 (hidden premises, counterexamples, objections).
 * Seven per lesson, in order of difficulty (see `levels` in reasoningData.ts).
 * Every option says why it is right or wrong; hints never name the answer.
 */

export const assumptionItems: PracticeItem[] = [
  {
    id: 'h1',
    level: 1,
    kind: 'single',
    passage: { az: '“Bu dərman təbiidir, deməli, təhlükəsizdir.”', en: '“This medicine is natural, so it is safe.”' },
    question: { az: 'Hansı gizli müqəddimə lazımdır?', en: 'Which hidden premise is needed?' },
    options: [
      {
        id: 'right',
        text: { az: 'Təbii olan hər şey təhlükəsizdir', en: 'Everything natural is safe' },
        why: {
          az: '“Təbii”dən “təhlükəsiz”ə körpü salan yeganə addımdır.',
          en: 'It is the only step that bridges “natural” and “safe”.',
        },
      },
      {
        id: 'w1',
        text: { az: 'Bu dərman bahalıdır', en: 'This medicine is expensive' },
        why: {
          az: 'Qiymət təhlükəsizliklə bağlı deyil; arqument ondan istifadə etmir.',
          en: 'Price has nothing to do with safety; the argument does not use it.',
        },
      },
      {
        id: 'w2',
        text: { az: 'Bəzi dərmanlar təbiidir', en: 'Some medicines are natural' },
        why: {
          az: 'Doğrudur, amma “bu dərman təhlükəsizdir” nəticəsinə körpü salmır.',
          en: 'True, but it builds no bridge to “this medicine is safe”.',
        },
      },
    ],
    answer: 'right',
    explain: {
      az: 'Yalnız bu müqəddimə ilə nəticə çıxır — və o, yanlışdır: zəhərli göbələklər də təbiidir. Bu xətaya bəzən “təbiətə müraciət” deyilir.',
      en: 'Only with this premise does the conclusion follow — and it is false: poisonous mushrooms are natural too. This mistake is sometimes called the “appeal to nature”.',
    },
    hint: {
      az: 'Müqəddimə “təbii” haqqındadır, nəticə “təhlükəsiz” haqqında. Bu iki sözü nə birləşdirir?',
      en: 'The premise is about “natural”, the conclusion about “safe”. What connects the two?',
    },
    principle: {
      az: 'Gizli müqəddimə müqəddimədəki anlayışı nəticədəki anlayışla birləşdirir.',
      en: 'A hidden premise connects the idea in the premise to the idea in the conclusion.',
    },
  },
  {
    id: 'h2',
    level: 2,
    kind: 'single',
    passage: {
      az: '“Heyvanlar ağrı hiss edir, deməli, onlara səbəbsiz əzab verməmək lazımdır.”',
      en: '“Animals feel pain, so we should not make them suffer for no reason.”',
    },
    question: { az: 'Hansı gizli müqəddimə lazımdır?', en: 'Which hidden premise is needed?' },
    options: [
      {
        id: 'w1',
        text: { az: 'Heyvanlar düşünə bilir', en: 'Animals can think' },
        why: {
          az: 'Arqument düşüncəyə yox, ağrıya söykənir; bu müqəddimə olmadan da işləyir.',
          en: 'The argument rests on pain, not thought; it works without this premise.',
        },
      },
      {
        id: 'right',
        text: {
          az: 'Ağrı hiss edən varlığa səbəbsiz əzab vermək yanlışdır',
          en: 'Making a being that feels pain suffer for no reason is wrong',
        },
        why: {
          az: 'Ağrı faktından “əzab vermək olmaz” nəticəsinə keçmək üçün əxlaqi prinsip lazımdır.',
          en: 'To get from the fact of pain to “we should not cause suffering” you need a moral principle.',
        },
      },
      {
        id: 'w2',
        text: { az: 'Heyvanlar insan kimidir', en: 'Animals are like humans' },
        why: {
          az: 'Çox güclüdür və lazım deyil: arqument heyvanların hər cəhətdən insan kimi olduğunu iddia etmir.',
          en: 'Too strong and not needed: the argument does not claim animals are like humans in every way.',
        },
      },
    ],
    answer: 'right',
    explain: {
      az: 'Bentam yazırdı ki, əsas sual heyvanların düşünə və ya danışa bilməsi deyil, əzab çəkə bilməsidir. Gizli müqəddimə onun bu fikrini ifadə edir.',
      en: 'Bentham wrote that the question is not whether animals can reason or talk, but whether they can suffer. The hidden premise states his point.',
    },
    hint: {
      az: 'Müqəddimə fakt haqqındadır (“ağrı hiss edir”), nəticə isə nə etməli olduğumuz haqqında. Arada nə çatışmır?',
      en: 'The premise is a fact (“they feel pain”); the conclusion is about what we should do. What is missing in between?',
    },
    principle: {
      az: 'Faktdan “etməliyik” nəticəsinə keçmək üçün çox vaxt gizli bir əxlaqi prinsip lazımdır.',
      en: 'Getting from a fact to “we should” usually needs a hidden moral principle.',
    },
  },
  {
    id: 'h5',
    level: 3,
    kind: 'match',
    passage: { az: '“Orxan hər gün idman zalına gedir, deməli, sağlamdır.”', en: '“Orkhan goes to the gym every day, so he is healthy.”' },
    question: {
      az: 'Hər fərziyyə arqument üçün nədir: lazımdır, sadəcə mümkündür, yoxsa əlaqəsizdir?',
      en: 'What is each assumption to the argument: needed, merely possible, or irrelevant?',
    },
    labels: [
      { id: 'needed', text: { az: 'Lazımdır', en: 'Needed' } },
      { id: 'possible', text: { az: 'Mümkündür, amma lazım deyil', en: 'Possible, but not needed' } },
      { id: 'irrelevant', text: { az: 'Əlaqəsizdir', en: 'Irrelevant' } },
    ],
    rows: [
      {
        id: 'bridge',
        text: {
          az: 'Hər gün idman zalına gedən adam, adətən, sağlam olur',
          en: 'People who go to the gym every day are usually healthy',
        },
        answer: 'needed',
        why: {
          az: 'Bu olmadan “zala gedir”dən “sağlamdır”a keçmək olmur. İnkar et: zala getmək sağlamlıqla bağlı olmasaydı, arqument dağılardı.',
          en: 'Without it there is no getting from “goes to the gym” to “is healthy”. Deny it: if gym-going had nothing to do with health, the argument would collapse.',
        },
      },
      {
        id: 'pro',
        text: { az: 'Orxan peşəkar idmançıdır', en: 'Orkhan is a professional athlete' },
        answer: 'possible',
        why: {
          az: 'Arqumentlə uyğundur, amma inkar etsən də arqument eyni qalır: Orxan həvəskar olsa da, nəticə dəyişmir.',
          en: 'Consistent with the argument, but deny it and nothing changes: if Orkhan were an amateur, the conclusion would be the same.',
        },
      },
      {
        id: 'never',
        text: { az: 'Orxan heç vaxt xəstələnməyib', en: 'Orkhan has never been ill' },
        answer: 'possible',
        why: {
          az: 'Ola bilər, amma lazım olandan çox güclüdür: “sağlam” “heç vaxt xəstələnməmiş” demək deyil. İnkar etsən də arqument dağılmır.',
          en: 'It might be true, but it is far stronger than needed: “healthy” does not mean “never been ill”. Deny it and the argument still stands.',
        },
      },
      {
        id: 'near',
        text: { az: 'İdman zalı Orxanın evinə yaxındır', en: 'The gym is near Orkhan’s home' },
        answer: 'irrelevant',
        why: { az: 'Sağlamlıq haqqında heç nə demir; arqumentə heç nə qatmır.', en: 'It says nothing about health and adds nothing to the argument.' },
      },
    ],
    explain: {
      az: 'Gizli müqəddimə “ola bilər” sualına yox, “olmalıdır” sualına cavabdır. İnkar testi kömək edir: fərziyyəni inkar edəndə arqument dağılırsa, o, lazım idi; dağılmırsa, sadəcə mümkün idi.',
      en: 'A hidden premise answers “what must be true?”, not “what might be true?”. The denial test helps: if denying the assumption makes the argument collapse, it was needed; if not, it was merely possible.',
    },
    hint: {
      az: 'Hər fərziyyəni inkar et və bax: arqument dağılırmı, dəyişmirmi, yoxsa ümumiyyətlə ona toxunmur?',
      en: 'Deny each assumption and see: does the argument collapse, stay the same, or is it untouched altogether?',
    },
    principle: {
      az: 'Lazım olan fərziyyə inkar ediləndə arqument dağılır; sadəcə mümkün olan fərziyyə inkar ediləndə isə yox.',
      en: 'Deny a needed assumption and the argument collapses; deny a merely possible one and it does not.',
    },
  },
  {
    id: 'h6',
    level: 4,
    kind: 'single',
    passage: {
      az: '“Dondurma satışı artanda boğulma halları da artır. Deməli, dondurma satışını məhdudlaşdırsaq, boğulmalar azalar.”',
      en: '“When ice-cream sales go up, drownings go up too. So if we restrict ice-cream sales, drownings will fall.”',
    },
    question: { az: 'Arqument nəyi demədən güman edir?', en: 'What does the argument assume without saying?' },
    options: [
      {
        id: 'cause',
        text: {
          az: 'Dondurma satışının özü boğulmaları artırır — ikisi sadəcə birlikdə dəyişmir',
          en: 'Ice-cream sales themselves push drownings up — the two do not merely rise together',
        },
        why: {
          az: 'Nəticə yalnız satış boğulmalara həqiqətən təsir edirsə çıxır. Birlikdə dəyişmək isə səbəb olmaq demək deyil: burada ehtimal olunan ortaq səbəb isti havadır — həm dondurma satışı, həm də çimmək artır.',
          en: 'The conclusion follows only if sales really affect drownings. But changing together is not causing: the likely common cause here is hot weather — both ice-cream sales and swimming go up.',
        },
      },
      {
        id: 'beach',
        text: { az: 'İnsanlar dondurmanı çimərlikdə yeyir', en: 'People eat ice cream at the beach' },
        why: {
          az: 'Arqument bunu tələb etmir; əksinə, bu, ortaq səbəbə (isti, çimərlik mövsümü) işarə edir və arqumenti zəiflədir.',
          en: 'The argument does not need this; if anything it points to a common cause (heat, beach season) and weakens the argument.',
        },
      },
      {
        id: 'serious',
        text: { az: 'Boğulma ciddi problemdir', en: 'Drowning is a serious problem' },
        why: {
          az: 'Doğrudur, amma nəticə — “boğulmalar azalar” — bundan asılı deyil. Bu, proqnozdur, qiymətləndirmə yox.',
          en: 'True, but the conclusion — “drownings will fall” — does not depend on it. It is a prediction, not a judgement.',
        },
      },
      {
        id: 'unhealthy',
        text: { az: 'Dondurma sağlamlığa zərərlidir', en: 'Ice cream is bad for your health' },
        why: {
          az: 'Arqument sağlamlıq haqqında deyil; bu müqəddimə nəticəyə körpü salmır.',
          en: 'The argument is not about health; this premise builds no bridge to the conclusion.',
        },
      },
    ],
    answer: 'cause',
    explain: {
      az: 'Səbəb haqqında arqumentlərdə ən çox gizlənən müqəddimə budur: “iki şey birlikdə dəyişirsə, biri digərinin səbəbidir”. Açıq yazanda şübhəli görünür — üçüncü bir şey (isti hava) hər ikisini izah edə bilər.',
      en: 'This is the premise most often hidden in causal arguments: “if two things change together, one causes the other”. Written out, it looks doubtful — a third thing (hot weather) can explain both.',
    },
    hint: {
      az: 'Yayda başqa nə artır? İki şeyin birlikdə artmasının neçə izahı ola bilər?',
      en: 'What else goes up in summer? How many explanations could there be for two things rising together?',
    },
    principle: {
      az: 'Birlikdə dəyişmək səbəbiyyət demək deyil; səbəb arqumenti çox vaxt “başqa izah yoxdur” fərziyyəsini gizlədir.',
      en: 'Changing together is not causation; causal arguments often hide the assumption “there is no other explanation”.',
    },
  },
  {
    id: 'h3',
    level: 5,
    kind: 'single',
    passage: {
      az: '“O, məşhur filosofdur, ona görə də etika haqqında dedikləri doğrudur.”',
      en: '“She is a famous philosopher, so what she says about ethics is true.”',
    },
    question: {
      az: 'Hansı gizli müqəddimə lazımdır — və o, doğrudurmu?',
      en: 'Which hidden premise is needed — and is it true?',
    },
    options: [
      {
        id: 'right',
        text: {
          az: 'Məşhur filosofların etika haqqında dedikləri doğrudur — yanlışdır',
          en: 'What famous philosophers say about ethics is true — false',
        },
        why: {
          az: 'Nəticəyə yalnız bu müqəddimə ilə çatmaq olur — və o, yanlışdır: məşhur filosoflar bir-biri ilə kəskin razılaşmır.',
          en: 'Only this premise gets you to the conclusion — and it is false: famous philosophers disagree sharply with one another.',
        },
      },
      {
        id: 'w1',
        text: {
          az: 'Filosoflar etika öyrənir — doğrudur, və bu kifayətdir',
          en: 'Philosophers study ethics — true, and that is enough',
        },
        why: {
          az: 'Filosofların etika öyrənməsi doğrudur, amma dediklərinin doğru olduğunu təmin etmir — öyrənmək səhv etməməyə zəmanət vermir.',
          en: 'Philosophers do study ethics, but that does not make what they say true — studying is no guarantee against error.',
        },
      },
      {
        id: 'w2',
        text: { az: 'Heç bir gizli müqəddimə lazım deyil', en: 'No hidden premise is needed' },
        why: {
          az: 'Lazımdır: “məşhurdur”dan “dedikləri doğrudur”a keçmək üçün körpü olmalıdır.',
          en: 'One is needed: getting from “famous” to “what she says is true” requires a bridge.',
        },
      },
    ],
    answer: 'right',
    explain: {
      az: 'Məşhur filosoflar bir-biri ilə kəskin razılaşmır — hamısı doğru ola bilməz. Mütəxəssis fikri dəlil ola bilər, amma sübut deyil; fəlsəfədə səbəbin özü önəmlidir.',
      en: 'Famous philosophers disagree sharply with one another — they cannot all be right. Expert opinion can be evidence, but it is not proof; in philosophy the reason itself is what counts.',
    },
    hint: {
      az: 'Gizli müqəddiməni tapandan sonra ona əks-nümunə axtar: məşhur filosoflar həmişə bir-biri ilə razılaşırmı?',
      en: 'Once you find the hidden premise, look for a counterexample: do famous philosophers always agree with each other?',
    },
    principle: {
      az: 'Gizli müqəddiməni tapmaq işin yarısıdır; sonra onun doğru olub-olmadığını soruş.',
      en: 'Finding the hidden premise is half the job; then ask whether it is true.',
    },
  },
  {
    id: 'h7',
    level: 6,
    kind: 'multi',
    passage: {
      az: '“Bu telefonun batareyası iki gün dayanır, ona görə də səfər üçün ən uyğun telefon budur.”',
      en: '“This phone’s battery lasts two days, so it is the best phone for the trip.”',
    },
    question: {
      az: 'Arqumentin işləməsi üçün hansı fərziyyələr lazımdır? Hamısını seç.',
      en: 'Which assumptions does the argument need? Select all that apply.',
    },
    options: [
      {
        id: 'key',
        text: {
          az: 'Səfər üçün ən vacib xüsusiyyət batareyanın ömrüdür',
          en: 'Battery life is the most important feature for the trip',
        },
        why: {
          az: 'Bu olmadan uzun batareya “ən uyğun” nəticəsinə aparmır: kamera və ya çəki daha vacib olsaydı?',
          en: 'Without it, a long battery does not lead to “the best”: what if the camera or weight mattered more?',
        },
      },
      {
        id: 'others',
        text: {
          az: 'Müqayisə olunan telefonlardan heç biri bundan uzun dayanmır',
          en: 'None of the other phones being compared lasts longer',
        },
        why: {
          az: '“Ən uyğun” müqayisədir. Başqa telefon üç gün dayansaydı, nəticə yanlış olardı.',
          en: '“The best” is a comparison. If another phone lasted three days, the conclusion would be false.',
        },
      },
      {
        id: 'long',
        text: { az: 'Səfər iki gündən uzun çəkəcək', en: 'The trip will last more than two days' },
        why: {
          az: 'Lazım deyil: səfər qısa olsa da, arqument batareyanı yenə üstünlük kimi göstərə bilər.',
          en: 'Not needed: even on a short trip, the argument can still present the battery as an advantage.',
        },
      },
      {
        id: 'price',
        text: { az: 'Telefon ucuzdur', en: 'The phone is cheap' },
        why: { az: 'Arqument qiymətdən danışmır.', en: 'The argument says nothing about price.' },
      },
      {
        id: 'camera',
        text: { az: 'Bu telefonun kamerası da ən yaxşısıdır', en: 'This phone also has the best camera' },
        why: {
          az: 'Arqumenti gücləndirərdi, amma lazım deyil — arqument yalnız batareyaya söykənir.',
          en: 'It would strengthen the argument, but it is not needed — the argument rests on the battery alone.',
        },
      },
    ],
    answers: ['key', 'others'],
    explain: {
      az: '“Ən yaxşı / ən uyğun” nəticəsi adətən iki gizli müqəddimə tələb edir: bu meyar ən vacibdir və bu variant o meyarda digərlərindən üstündür. Hər birini inkar et — hər iki halda arqument dağılır.',
      en: 'A “best” conclusion usually needs two hidden premises: this criterion matters most, and this option beats the others on it. Deny either one and the argument collapses.',
    },
    hint: {
      az: 'Nəticədəki “ən” sözünə diqqət et. Bir telefonun “ən uyğun” olması üçün iki fərqli şey doğru olmalıdır.',
      en: 'Notice the word “best” in the conclusion. For a phone to be the best, two different things must be true.',
    },
    principle: {
      az: 'Müqayisəli nəticə həm meyarın vacibliyini, həm də variantın üstünlüyünü güman edir.',
      en: 'A comparative conclusion assumes both that the criterion matters and that the option wins on it.',
    },
  },
  {
    id: 'h4',
    level: 7,
    kind: 'single',
    passage: { az: '“Seçimlərimizin səbəbi var, deməli, azad deyilik.”', en: '“Our choices have causes, so we are not free.”' },
    question: { az: 'Hansı gizli müqəddimə lazımdır?', en: 'Which hidden premise is needed?' },
    options: [
      {
        id: 'w1',
        text: { az: 'Hər şeyin səbəbi var', en: 'Everything has a cause' },
        why: {
          az: 'Hər şeyin səbəbi olsa belə, “azad deyilik”ə keçmək üçün səbəbli seçimin azad olmadığını da qəbul etmək lazımdır. Bir çox kompatibilist hər şeyin səbəbi olduğunu qəbul edir, amma azadlığı rədd etmir.',
          en: 'Even if everything has a cause, getting to “we are not free” still needs the claim that a caused choice is unfree. Many compatibilists accept that everything has a cause and still do not deny freedom.',
        },
      },
      {
        id: 'right',
        text: { az: 'Səbəbi olan seçim azad ola bilməz', en: 'A choice that has causes cannot be free' },
        why: {
          az: 'Bu, “səbəbi var”dan “azad deyil”ə körpüdür — və mübahisənin özü də buradadır.',
          en: 'This is the bridge from “has causes” to “not free” — and it is where the dispute itself lies.',
        },
      },
      {
        id: 'w2',
        text: { az: 'Beyin seçim edir', en: 'The brain makes choices' },
        why: {
          az: 'Beynin rolu arqumentdə yoxdur; bu müqəddimə nəticəyə körpü salmır.',
          en: 'The brain plays no part in the argument; this premise builds no bridge to the conclusion.',
        },
      },
    ],
    answer: 'right',
    explain: {
      az: 'Bu müqəddimə olmadan “səbəbi var”dan “azad deyil”ə keçmək olmur. Kompatibilistlər (məsələn, Hyum) məhz onu rədd edir: onlara görə azad seçim səbəbsiz seçim yox, məcburiyyətsiz seçimdir. Azad iradə mübahisəsinin böyük hissəsi bu addım üzərindədir — “Azad iradə varmı?” çağırışında onu yoxlaya bilərsən.',
      en: 'Without this premise there is no getting from “has causes” to “not free”. Compatibilists (Hume, for example) reject exactly this: for them a free choice is not an uncaused choice but an uncoerced one. Much of the free will debate is about this step — you can test it in the “Is there free will?” challenge.',
    },
    hint: {
      az: 'Doğru səslənən, amma körpü salmayan variantlara diqqət et. Müqəddimədən nəticəyə keçəndə hansı söz dəyişir?',
      en: 'Beware of options that sound true but build no bridge. Which word changes between the premise and the conclusion?',
    },
    principle: {
      az: 'Ən inandırıcı səslənən müqəddimə həmişə lazım olan müqəddimə deyil; mübahisəli addımı körpü daşıyır.',
      en: 'The most plausible-sounding premise is not always the needed one; the bridge carries the disputed step.',
    },
  },
]

export const counterexampleItems: PracticeItem[] = [
  {
    id: 'c1',
    level: 1,
    kind: 'single',
    passage: { az: 'İddia: “Bütün quşlar uçur.”', en: 'Claim: “All birds fly.”' },
    question: { az: 'Hansı əks-nümunədir?', en: 'Which is a counterexample?' },
    options: [
      {
        id: 'w1',
        text: { az: 'Qartal', en: 'The eagle' },
        why: {
          az: 'Qartal quşdur və uçur — iddianı təsdiqləyir, təkzib etmir.',
          en: 'The eagle is a bird and flies — it confirms the claim, it does not refute it.',
        },
      },
      {
        id: 'right',
        text: { az: 'Pinqvin', en: 'The penguin' },
        why: {
          az: 'Quşdur (şərtə uyğundur) və uçmur (nəticəni pozur).',
          en: 'It is a bird (fits the condition) and does not fly (breaks the conclusion).',
        },
      },
      {
        id: 'w2',
        text: { az: 'Yarasa', en: 'The bat' },
        why: {
          az: 'Yarasa uçur, amma quş deyil — iddianın şərtinə uyğun gəlmir, ona görə də heç nə göstərmir.',
          en: 'The bat flies but is not a bird — it does not fit the claim’s condition, so it shows nothing.',
        },
      },
    ],
    answer: 'right',
    explain: {
      az: 'Pinqvin quşdur (şərtə uyğundur) və uçmur (nəticəni pozur). Qartal iddianı təsdiqləyir; yarasa isə uçur, amma quş deyil — şərtə uyğun gəlmir.',
      en: 'The penguin is a bird (fits the condition) and does not fly (breaks the conclusion). The eagle confirms the claim; the bat flies but is not a bird — it does not fit the condition.',
    },
    hint: {
      az: 'Əks-nümunə iki şərtə cavab verməlidir: iddianın danışdığı qrupa aid olmalı və iddianın dediyini pozmalıdır.',
      en: 'A counterexample must meet two conditions: belong to the group the claim is about, and break what the claim says.',
    },
    principle: {
      az: 'Əks-nümunə iddianın şərtinə uyğun gəlir, amma nəticəsini pozur.',
      en: 'A counterexample fits the claim’s condition but breaks its conclusion.',
    },
  },
  {
    id: 'c5',
    level: 2,
    kind: 'multi',
    passage: { az: 'Fakt: ördəkburun məməlidir və yumurta qoyur.', en: 'Fact: the platypus is a mammal and lays eggs.' },
    question: { az: 'Bu fakt hansı iddiaları təkzib edir? Hamısını seç.', en: 'Which claims does this fact refute? Select all that apply.' },
    options: [
      {
        id: 'all',
        text: { az: '“Bütün məməlilər bala doğur.”', en: '“All mammals give birth to live young.”' },
        why: {
          az: 'Ümumi iddiadır və ördəkburun ona uyğun gəlmir — bir hal kifayətdir.',
          en: 'A universal claim, and the platypus does not fit it — one case is enough.',
        },
      },
      {
        id: 'onlybirds',
        text: { az: '“Yalnız quşlar yumurta qoyur.”', en: '“Only birds lay eggs.”' },
        why: {
          az: '“Yalnız” da ümumi iddiadır: yumurta qoyan, amma quş olmayan bir heyvan onu təkzib edir.',
          en: '“Only” is universal too: an egg-laying animal that is not a bird refutes it.',
        },
      },
      {
        id: 'some',
        text: { az: '“Bəzi məməlilər bala doğur.”', en: '“Some mammals give birth to live young.”' },
        why: {
          az: '“Bəzi” iddiası ördəkburunla pozulmur: başqa məməlilər hələ də bala doğur.',
          en: 'A “some” claim is not broken by the platypus: other mammals still give birth.',
        },
      },
      {
        id: 'milk',
        text: { az: '“Bütün məməlilər balalarını südlə qidalandırır.”', en: '“All mammals feed their young with milk.”' },
        why: {
          az: 'Faktda süd haqqında heç nə yoxdur, ona görə də bu iddianı təkzib etmir. (Ördəkburun, əslində, balalarını südlə qidalandırır.)',
          en: 'The fact says nothing about milk, so it does not refute this claim. (The platypus does in fact feed its young with milk.)',
        },
      },
    ],
    answers: ['all', 'onlybirds'],
    explain: {
      az: 'Bir hal yalnız onun pozduğu iddianı təkzib edir. “Bütün” və “yalnız” iddiaları kövrəkdir; “bəzi” iddiası isə bir halla pozulmur. Faktın aid olmadığı iddia isə ondan təsirlənmir.',
      en: 'A case refutes only the claims it breaks. “All” and “only” claims are fragile; a “some” claim is not broken by a single case. And a claim the fact does not touch is unaffected by it.',
    },
    hint: {
      az: 'Hər iddia üçün soruş: ördəkburun ona uyğun gəlirmi, yoxsa onun dediyinin əksini göstərir?',
      en: 'For each claim ask: does the platypus fit it, or does it show the opposite of what it says?',
    },
    principle: {
      az: 'Bir hal “bütün” və “yalnız” iddialarını təkzib edə bilər, “bəzi” iddiasını yox.',
      en: 'One case can refute “all” and “only” claims, but not a “some” claim.',
    },
  },
  {
    id: 'c6',
    level: 3,
    kind: 'single',
    passage: {
      az: 'İddia: “Bu şəhərdə avtobuslar adətən vaxtında gəlir.” Rəşad: “Səhvdir! Dünən avtobusum 20 dəqiqə gecikdi.”',
      en: 'Claim: “Buses in this city usually arrive on time.” Rashad: “Wrong! Yesterday my bus was 20 minutes late.”',
    },
    question: { az: 'Rəşadın misalı iddiaya əks-nümunədirmi?', en: 'Is Rashad’s case a counterexample to the claim?' },
    options: [
      {
        id: 'no',
        text: {
          az: 'Xeyr: iddia “adətən” deyir, bir gecikmə ona zidd deyil',
          en: 'No: the claim says “usually”, and one delay does not contradict it',
        },
        why: {
          az: '“Adətən” iddiası istisnaya yer qoyur. Onu təkzib etmək üçün gecikmələrin tez-tez olduğunu göstərmək lazımdır, bir halı yox.',
          en: 'A “usually” claim leaves room for exceptions. To refute it you would need to show delays are frequent, not one case.',
        },
      },
      {
        id: 'yes',
        text: { az: 'Bəli: bir əks-nümunə ümumi iddianı təkzib edir', en: 'Yes: one counterexample refutes a general claim' },
        why: {
          az: 'Bu, yalnız “bütün”, “həmişə” kimi universal iddialar üçün doğrudur. “Adətən” universal deyil.',
          en: 'That holds only for universal claims like “all” or “always”. “Usually” is not universal.',
        },
      },
      {
        id: 'disagree',
        text: { az: 'Bəli, çünki Rəşad iddia ilə razı deyil', en: 'Yes, because Rashad disagrees with the claim' },
        why: {
          az: 'Razı olmamaq əks-nümunə deyil. Əks-nümunə iddianın dediyini pozan konkret haldır.',
          en: 'Disagreeing is not a counterexample. A counterexample is a specific case that breaks what the claim says.',
        },
      },
      {
        id: 'traffic',
        text: { az: 'Xeyr, çünki gecikmənin səbəbi tıxac ola bilərdi', en: 'No, because the delay might have been caused by traffic' },
        why: {
          az: 'Səbəb önəmli deyil: iddia avtobusların vaxtında gəlib-gəlmədiyindən danışır. Misalın zəifliyi “adətən” sözündədir.',
          en: 'The cause does not matter: the claim is about whether buses arrive on time. The weakness lies in the word “usually”.',
        },
      },
    ],
    answer: 'no',
    explain: {
      az: 'Əks-nümunəni sınamazdan əvvəl iddianın gücünü oxu: “həmişə” bir halla yıxılır, “adətən” isə yox. Rəşadın təcrübəsi real ola bilər, amma bu iddianı təkzib etmək üçün çoxlu müşahidə lazımdır.',
      en: 'Before testing a counterexample, read how strong the claim is: “always” falls to one case, “usually” does not. Rashad’s experience may be real, but refuting this claim takes many observations.',
    },
    hint: {
      az: 'İddiadakı hər sözə diqqət et — xüsusən onun nə qədər güclü olduğunu göstərən sözə.',
      en: 'Pay attention to every word in the claim — especially the one that shows how strong it is.',
    },
    principle: {
      az: 'İstisna yalnız universal iddianı təkzib edir; “adətən” iddiası istisnaya yer qoyur.',
      en: 'An exception refutes only a universal claim; a “usually” claim leaves room for exceptions.',
    },
  },
  {
    id: 'c4',
    level: 4,
    kind: 'single',
    passage: {
      az: 'İddia: “Doğru hərəkət ən çox insanı ən çox xoşbəxt edən hərəkətdir.”',
      en: 'Claim: “The right act is the one that makes the most people happiest.”',
    },
    question: { az: 'Hansı əks-nümunə namizədidir?', en: 'Which is a candidate counterexample?' },
    options: [
      {
        id: 'right',
        text: {
          az: 'Hakim iğtişaşın qarşısını almaq üçün günahsız birini mühakimə edib cəzalandırır',
          en: 'A judge convicts and punishes an innocent person to prevent a riot',
        },
        why: {
          az: 'Şərtə uyğundur (daha çox insan zərərdən qurtulur), nəticə isə çoxlarına açıq-aşkar yanlış görünür.',
          en: 'It fits the condition (more people are spared harm), yet the result strikes many as plainly wrong.',
        },
      },
      {
        id: 'w1',
        text: { az: 'Xoşbəxtliyi ölçmək çətindir', en: 'Happiness is hard to measure' },
        why: {
          az: '“Ölçmək çətindir” etirazdır, amma əks-nümunə deyil: iddianın yanlış cavab verdiyi konkret hal göstərmir.',
          en: '“Hard to measure” is an objection, but not a counterexample: it shows no specific case where the claim gives the wrong answer.',
        },
      },
      {
        id: 'w2',
        text: { az: 'Hamının razı olduğu bir qərar', en: 'A decision everyone agrees with' },
        why: {
          az: 'Hamının razı olduğu qərar iddia ilə ziddiyyət təşkil etmir — ola bilsin, onu təsdiqləyir.',
          en: 'A decision everyone agrees with does not clash with the claim — if anything it confirms it.',
        },
      },
    ],
    answer: 'right',
    explain: {
      az: 'Bu hal iddianın şərtinə uyğun gəlir, amma çoxlarına açıq-aşkar yanlış görünür. Ona “namizəd” deyirik, çünki utilitaristlər adətən ya nəticələrin əslində daha pis olacağını deyir, ya da nəticəni qəbul edir.',
      en: 'This case fits the claim’s condition but strikes many as plainly wrong. We call it a “candidate” because utilitarians usually reply either that the results would really be worse, or that the verdict should be accepted.',
    },
    hint: {
      az: 'Əks-nümunə konkret bir hal olmalıdır: iddianın tövsiyə etdiyi, amma bizə yanlış görünən hərəkət.',
      en: 'A counterexample must be a specific case: an act the claim recommends that nonetheless seems wrong to us.',
    },
    principle: {
      az: 'Etiraz ilə əks-nümunə fərqlidir: əks-nümunə iddianın yanlış nəticə verdiyi konkret haldır.',
      en: 'An objection is not a counterexample: a counterexample is a specific case where the claim gives the wrong result.',
    },
  },
  {
    id: 'c7',
    level: 5,
    kind: 'single',
    passage: {
      az: 'Rauf: “Bütün qarğalar qaradır. Sübut: bu gün parkda gördüyüm qarğa qapqara idi.”',
      en: 'Rauf: “All crows are black. Proof: the crow I saw in the park today was jet black.”',
    },
    question: { az: 'Raufun sübutu niyə iddianı sübut etmir?', en: 'Why does Rauf’s proof not prove his claim?' },
    options: [
      {
        id: 'asym',
        text: {
          az: 'Bir uyğun nümunə ümumi iddianı sübut etmir — görmədiyi qarğalar başqa rəngdə ola bilər',
          en: 'One fitting case does not prove a general claim — crows he has not seen could be another colour',
        },
        why: {
          az: 'Uyğun nümunələr iddianı dəstəkləyə bilər, amma “bütün” iddiasını təmin etmir. Bakıda tez-tez görünən boz qarğa (boz-qara rəngli) bunu yaxşı göstərir.',
          en: 'Fitting cases can support a claim, but they cannot secure an “all” claim. The hooded crow, grey and black and common in Baku, shows this nicely.',
        },
      },
      {
        id: 'enough',
        text: { az: 'Sübut edir: bir aydın nümunə kifayətdir', en: 'It does prove it: one clear case is enough' },
        why: {
          az: 'Bir nümunə yalnız bir qarğa haqqındadır; iddia isə bütün qarğalar haqqında.',
          en: 'One case is about one crow; the claim is about all crows.',
        },
      },
      {
        id: 'seeing',
        text: { az: 'Çünki Rauf qarğanı yaxşı görməmiş ola bilər', en: 'Because Rauf may not have seen the crow clearly' },
        why: {
          az: 'Ola bilər, amma problem bu deyil: Rauf qarğanı tam düz görsə belə, bir nümunə “bütün” üçün kifayət etməz.',
          en: 'Possibly, but that is not the problem: even if Rauf saw it perfectly, one case would not be enough for “all”.',
        },
      },
      {
        id: 'never',
        text: {
          az: 'Çünki heç bir müşahidə heç vaxt heç nəyi sübut etmir',
          en: 'Because no observation ever proves anything',
        },
        why: {
          az: 'Çox güclüdür. Müşahidələr bir çox iddianı göstərə bilər — məsələn, Raufun qarğası “bəzi qarğalar qaradır” iddiasını təsdiqləyir.',
          en: 'Far too strong. Observations can establish many claims — Rauf’s crow does confirm “some crows are black”, for example.',
        },
      },
    ],
    answer: 'asym',
    explain: {
      az: 'Asimmetriya: bir əks-nümunə “bütün” iddiasını təkzib edə bilər, amma bir (hətta min) uyğun nümunə onu sübut etmir. Raufun iddiası üçün bir boz qarğa kifayətdir.',
      en: 'The asymmetry: one counterexample can refute an “all” claim, but one (or even a thousand) fitting cases cannot prove it. A single hooded crow is enough to sink Rauf’s claim.',
    },
    hint: {
      az: 'Rauf bir qarğadan bütün qarğalara keçir. Bu keçid nə qədər etibarlıdır?',
      en: 'Rauf moves from one crow to all crows. How reliable is that move?',
    },
    principle: {
      az: 'Bir əks-nümunə universal iddianı təkzib edir; bir uyğun nümunə isə onu sübut etmir.',
      en: 'One counterexample refutes a universal claim; one fitting case does not prove it.',
    },
  },
  {
    id: 'c8',
    level: 6,
    kind: 'multi',
    passage: {
      az: 'İddia: “Bilik — əsaslandırılmış doğru inancdır.” Hal: dayanmış saat (yuxarıdakı nümunəyə bax).',
      en: 'Claim: “Knowledge is justified true belief.” Case: the stopped clock (see the example above).',
    },
    question: {
      az: 'Bu halın iddiaya əks-nümunə olması üçün hansılar doğru olmalıdır? Hamısını seç.',
      en: 'For this case to be a counterexample to the claim, which must be true? Select all that apply.',
    },
    options: [
      {
        id: 'true',
        text: { az: 'İnanc doğrudur: həqiqətən saat üçdür', en: 'The belief is true: it really is three o’clock' },
        why: {
          az: 'Lazımdır: yanlış inanc onsuz da bilik deyil və iddianın şərtinə uyğun gəlməz.',
          en: 'Needed: a false belief is not knowledge anyway and would not fit the claim’s condition.',
        },
      },
      {
        id: 'just',
        text: { az: 'İnanc əsaslandırılıb: saat həmişə dəqiq olub', en: 'The belief is justified: the clock has always been reliable' },
        why: {
          az: 'Bu da şərtin hissəsidir. Əsaslandırma olmasaydı, tərif bu halda onsuz da bilik deməzdi.',
          en: 'This is part of the condition too. Without justification, the definition would not call it knowledge anyway.',
        },
      },
      {
        id: 'notk',
        text: {
          az: 'Bu inanc bilik deyil — doğruluğu şansa bağlıdır',
          en: 'The belief is not knowledge — its truth is down to luck',
        },
        why: {
          az: 'Nəticəni pozan hissə budur. Halın gücü bu mühakiməmizə nə qədər əmin olduğumuzdan asılıdır.',
          en: 'This is the part that breaks the conclusion. The case is only as strong as our confidence in this judgement.',
        },
      },
      {
        id: 'false',
        text: { az: 'İnanc yanlışdır', en: 'The belief is false' },
        why: {
          az: 'Əksinədir: inanc doğru olmalıdır, yoxsa hal iddianın şərtinə uyğun gəlməz.',
          en: 'The opposite: the belief must be true, or the case would not fit the claim’s condition.',
        },
      },
      {
        id: 'stopped',
        text: {
          az: 'Saatın dayanması öz-özlüyündə iddianı təkzib edir',
          en: 'The clock having stopped refutes the claim by itself',
        },
        why: {
          az: 'Saatın dayanması yalnız inancın niyə şansla doğru olduğunu izah edir. İddianı təkzib edən — şərtlərin hamısının ödənib nəticənin pozulmasıdır.',
          en: 'The stopped clock only explains why the belief is true by luck. What refutes the claim is that every condition is met while the conclusion fails.',
        },
      },
    ],
    answers: ['true', 'just', 'notk'],
    explain: {
      az: 'Yaxşı əks-nümunə iddianın bütün şərtlərinə uyğun gəlir və nəticəsini pozur: inanc doğrudur, əsaslandırılıb, amma bilik deyil. Əksər filosoflar bununla razılaşır; bəziləri isə “əsaslandırma” anlayışını dəyişərək tərifi qorumağa çalışır — mübahisə Gettierin 1963-cü il məqaləsindən bəri davam edir.',
      en: 'A good counterexample meets every condition of the claim and breaks its conclusion: the belief is true, justified, and yet not knowledge. Most philosophers agree; some try to save the definition by changing what “justified” means — the debate has run since Gettier’s 1963 paper.',
    },
    hint: {
      az: 'İddiada üç şərt (inanc, doğru, əsaslandırılmış) və bir nəticə (“bilikdir”) var. Hal hansılara uyğun gəlməli, hansını pozmalıdır?',
      en: 'The claim has three conditions (belief, true, justified) and one conclusion (“is knowledge”). Which must the case meet, and which must it break?',
    },
    principle: {
      az: 'Güclü əks-nümunə iddianın hər şərtini ödəyir və yalnız nəticəsini pozur.',
      en: 'A strong counterexample meets every condition of the claim and breaks only its conclusion.',
    },
  },
  {
    id: 'c9',
    level: 7,
    kind: 'build',
    passage: {
      az: 'İddia: “Əgər bir hərəkət qanunidirsə, o, əxlaqi baxımdan da qəbulediləndir.”',
      en: 'Claim: “If an act is legal, it is also morally acceptable.”',
    },
    question: {
      az: 'Bu iddiaya öz əks-nümunəni yaz. Sonra nümunələrlə müqayisə et və özün yoxla.',
      en: 'Write your own counterexample to this claim. Then compare it with the examples and check it yourself.',
    },
    placeholder: { az: 'Məsələn: … qanunidir, amma …', en: 'For example: … is legal, but …' },
    checklist: [
      {
        az: 'Mənim halımda hərəkət qanunidir (iddianın şərti ödənir).',
        en: 'In my case the act is legal (the claim’s condition is met).',
      },
      {
        az: 'Mənim halımda hərəkət açıq-aşkar əxlaqsız görünür (nəticə pozulur).',
        en: 'In my case the act clearly seems morally wrong (the conclusion is broken).',
      },
      {
        az: 'Halım “qanunsuz, amma əxlaqi” hal deyil — belə hal başqa iddiaya cavab olardı.',
        en: 'My case is not an “illegal but moral” case — that would answer a different claim.',
      },
    ],
    models: [
      {
        az: 'Dostunun sənə etibar etdiyi sirri, sadəcə əylənmək üçün hamıya danışmaq. Çox yerdə qanunidir, amma etibara xəyanətdir.',
        en: 'Telling everyone a secret a friend trusted you with, just for fun. In most places it is legal, but it betrays that trust.',
      },
      {
        az: 'Ölüm ayağında olan babana verdiyin şifahi sözü o öləndən sonra pozmaq. Qanun səni məcbur etmir, amma çoxlarına görə bu, yanlışdır.',
        en: 'Breaking a spoken promise you made to your dying grandfather once he is gone. The law does not bind you, but many would call it wrong.',
      },
    ],
    trap: {
      az: 'Tez-tez edilən səhv: “Roza Parks 1955-ci ildə avtobusda yerini vermədi — qanunsuz idi, amma haqlı idi.” Bu, güclü nümunədir, amma başqa iddiaya — “qanunsuzdursa, əxlaqsızdır” iddiasına — cavabdır. Bizim iddianın şərti “qanunidir”dir.',
      en: 'A common mistake: “Rosa Parks refused to give up her bus seat in 1955 — it was illegal, but she was right.” A powerful case, but it answers a different claim — “if it is illegal, it is immoral”. Our claim’s condition is “legal”.',
    },
    explain: {
      az: 'İddianın quruluşu: “qanunidirsə → əxlaqidir”. Onu təkzib etmək üçün şərti saxlayan (qanuni), amma nəticəni pozan (əxlaqsız) hal lazımdır. İstiqaməti qarışdırmaq ən çox rast gəlinən səhvdir. Burada avtomatik yoxlama yoxdur: cavabını özün qiymətləndirirsən.',
      en: 'The claim’s structure: “legal → moral”. Refuting it takes a case that keeps the condition (legal) but breaks the conclusion (immoral). Mixing up the direction is the most common mistake. There is no automatic check here: you assess your own answer.',
    },
    hint: {
      az: 'İddianı “Əgər A, onda B” şəklində yaz. Əks-nümunədə hansı hissə doğru, hansı yanlış olmalıdır?',
      en: 'Write the claim as “If A, then B”. In a counterexample, which part must be true and which false?',
    },
    principle: {
      az: 'Əks-nümunə iddianın öz quruluşuna cavab verməlidir: “A-dırsa, B-dir” iddiası üçün “A, amma B deyil” halı.',
      en: 'A counterexample must answer the claim’s own structure: for “if A, then B”, a case of “A but not B”.',
    },
  },
]

export const objectionItems: PracticeItem[] = [
  {
    id: 'o5',
    level: 1,
    kind: 'single',
    passage: {
      az: 'Mövqe: “Məktəblərdə ev tapşırığı ləğv olunmalıdır, çünki şagirdlərin dincəlməyə vaxtı qalmır.”',
      en: 'Position: “Homework should be abolished in schools, because pupils have no time left to rest.”',
    },
    question: { az: 'Hansı bu mövqeyə uyğun etirazdır?', en: 'Which is a relevant objection to this position?' },
    options: [
      {
        id: 'rel',
        text: {
          az: 'Ev tapşırığı dərsdə öyrənilənləri möhkəmləndirirsə, onu ləğv etmək öyrənməyə zərər verə bilər',
          en: 'If homework reinforces what is learned in class, abolishing it could harm learning',
        },
        why: {
          az: 'Mövqeyin özünə toxunur: ləğvin bədəlini göstərir. Bu, xəta deyil, ciddi fikir ayrılığıdır.',
          en: 'It engages the position itself: it shows the cost of abolition. That is no fallacy — it is serious disagreement.',
        },
      },
      {
        id: 'person',
        text: { az: 'Sən özün məktəbdə tənbəl idin, ona görə belə deyirsən', en: 'You were lazy at school yourself, that’s why you say this' },
        why: {
          az: 'Şəxsə hücumdur: danışanın keçmişi mövqeyin doğru və ya yanlış olmasını dəyişmir.',
          en: 'An attack on the person: the speaker’s past does not change whether the position is right.',
        },
      },
      {
        id: 'repeat',
        text: { az: 'Şagirdlər həqiqətən çox yorulur', en: 'Pupils really are very tired' },
        why: { az: 'Bu, etiraz deyil — mövqeyi dəstəkləyir.', en: 'This is not an objection — it supports the position.' },
      },
      {
        id: 'topic',
        text: { az: 'Bəs məktəb forması? Onu da ləğv etmək lazımdır', en: 'What about school uniforms? They should go too' },
        why: { az: 'Mövzunu dəyişir: ev tapşırığı haqqında heç nə demir.', en: 'Changes the subject: it says nothing about homework.' },
      },
    ],
    answer: 'rel',
    explain: {
      az: 'Uyğun etiraz mövqeyin özünə — onun səbəbinə və ya nəticəsinə — cavab verir. Ciddi etiraz mübahisəni zəiflətmir, əksinə, onu dəyərli edir.',
      en: 'A relevant objection engages the position itself — its reason or its consequences. A serious objection does not spoil a discussion; it is what makes it worth having.',
    },
    hint: {
      az: 'Hansı variant ev tapşırığı haqqında danışır və mövqeyə qarşı çıxır?',
      en: 'Which option talks about homework and also pushes against the position?',
    },
    principle: {
      az: 'Uyğun etiraz mövqeyin özünə cavab verir; şəxsə, başqa mövzuya və ya təkrara yox.',
      en: 'A relevant objection addresses the position itself — not the person, another topic, or a restatement.',
    },
  },
  {
    id: 'o6',
    level: 2,
    kind: 'match',
    passage: {
      az: 'Mövqe: “Şəhər mərkəzinə maşınla giriş ödənişli olmalıdır.” Etiraz: “Bu, maşına ehtiyacı olan aztəminatlı sakinlərə ağır gələcək.”',
      en: 'Position: “Driving into the city centre should cost a fee.” Objection: “That will hit low-income residents who need their cars.”',
    },
    question: { az: 'Hər replikanın nə etdiyini seç.', en: 'Choose what each reply does.' },
    labels: [
      { id: 'answer', text: { az: 'Etiraza cavab verir', en: 'Answers the objection' } },
      { id: 'topic', text: { az: 'Mövzunu dəyişir', en: 'Changes the subject' } },
      { id: 'person', text: { az: 'Şəxsə hücum edir', en: 'Attacks the person' } },
      { id: 'repeat', text: { az: 'İddianı təkrarlayır', en: 'Restates the claim' } },
      { id: 'concede', text: { az: 'Məhdud güzəştə gedir', en: 'Concedes a limited point' } },
    ],
    rows: [
      {
        id: 'r1',
        text: {
          az: '“Gəlirin bir hissəsini aztəminatlı sakinlər üçün ictimai nəqliyyat güzəştinə yönəltmək olar ki, yükü onlar daşımasın.”',
          en: '“Part of the revenue can fund public-transport discounts for low-income residents, so the burden doesn’t fall on them.”',
        },
        answer: 'answer',
        why: {
          az: 'Etirazın narahatlığına — aztəminatlı sakinlərə düşən yükə — mövqeyi dəyişmədən birbaşa həll təklif edir.',
          en: 'It offers a direct fix for the objection’s concern — the burden on low-income residents — without changing the position.',
        },
      },
      {
        id: 'r2',
        text: { az: '“Sən özün hər gün maşınla gəzirsən, ona görə belə deyirsən.”', en: '“You drive everywhere yourself, that’s why you say this.”' },
        answer: 'person',
        why: {
          az: 'Etiraz edənin vərdişi etirazın haqlı olub-olmadığını dəyişmir.',
          en: 'The objector’s habits do not change whether the objection is right.',
        },
      },
      {
        id: 'r3',
        text: { az: '“Mərkəzə giriş ödənişli olmalıdır, vəssalam.”', en: '“Entry to the centre should cost a fee, end of story.”' },
        answer: 'repeat',
        why: { az: 'Mövqeyi təkrarlayır, etiraza heç nə demir.', en: 'It repeats the position and says nothing to the objection.' },
      },
      {
        id: 'r4',
        text: { az: '“Bəs velosiped yollarının pis vəziyyəti? Əsl problem odur.”', en: '“What about the terrible bike lanes? That’s the real problem.”' },
        answer: 'topic',
        why: { az: 'Başqa problemə keçir; aztəminatlı sakinlər haqqında heç nə demir.', en: 'It jumps to another problem and says nothing about low-income residents.' },
      },
      {
        id: 'r5',
        text: {
          az: '“Haqlısan, bəzilərinə ağır gələ bilər. Ona görə də ödənişi yalnız pik saatlarda tətbiq etməyi təklif edirəm.”',
          en: '“You’re right, it could be hard on some. So I propose charging only at peak hours.”',
        },
        answer: 'concede',
        why: {
          az: 'Etirazın haqlı hissəsini qəbul edir və mövqeyi daraldır. Bu da cavabdır — amma əvvəlcə güzəştə gedir.',
          en: 'It accepts the fair part of the objection and narrows the position. That is a reply too — but one that concedes first.',
        },
      },
    ],
    explain: {
      az: 'Cavab kimi görünən hər şey cavab deyil. Yalnız birinci və sonuncu replika etirazın məzmununa toxunur. Güzəştə getmək məğlubiyyət deyil: mövqeyi daha dar, amma daha müdafiə olunan edir.',
      en: 'Not everything that looks like a reply is one. Only the first and last replies engage what the objection says. Conceding is not defeat: it makes the position narrower but easier to defend.',
    },
    hint: {
      az: 'Hər replikaya soruş: bu, aztəminatlı sakinlərə düşən yük haqqında nəsə deyirmi? Deyirsə, mövqeyi dəyişirmi?',
      en: 'Ask of each reply: does it say anything about the burden on low-income residents? If so, does it change the position?',
    },
    principle: {
      az: 'Cavab etirazın məzmununa toxunur; mövzunu dəyişmək, şəxsə hücum və təkrar isə toxunmur.',
      en: 'A reply engages the objection’s content; changing the subject, attacking the person and restating do not.',
    },
  },
  {
    id: 'o2',
    level: 3,
    kind: 'single',
    passage: {
      az: 'Mövqe: “Yalan həmişə yanlışdır.” Etiraz: qapıdakı qatilə də yalan demək yanlışdırmı? Cavab: “Qatilə susmaq yalan deyil. Mən yalnız yalanı qadağan edirəm, hər şeyi söyləməyi tələb etmirəm.”',
      en: 'Position: “Lying is always wrong.” Objection: is lying to the murderer at the door wrong too? Reply: “Staying silent before the murderer is not a lie. I forbid only lying; I do not require telling everything.”',
    },
    question: { az: 'Bu hansı yoldur?', en: 'Which move is this?' },
    options: [
      {
        id: 'deny',
        text: { az: 'Rədd et', en: 'Deny' },
        why: {
          az: 'Etirazın bir addımını yanlış elan etmir — qapıdakı qatil halını inkar etmir.',
          en: 'It does not declare a step of the objection false — it does not deny the murderer case.',
        },
      },
      {
        id: 'distinguish',
        text: { az: 'Fərq qoy', en: 'Distinguish' },
        why: {
          az: 'Yalan danışmaqla həqiqəti söyləməmək arasında fərq qoyur; mövqe dəyişmir.',
          en: 'It distinguishes lying from not telling the truth; the position stays as it was.',
        },
      },
      {
        id: 'revise',
        text: { az: 'Düzəlt', en: 'Revise' },
        why: {
          az: 'Mövqe dəyişmir: “yalan həmişə yanlışdır” olduğu kimi qalır.',
          en: 'The position does not change: “lying is always wrong” stays as it was.',
        },
      },
      {
        id: 'accept',
        text: { az: 'Qəbul et', en: 'Bite the bullet' },
        why: {
          az: 'Qatilə yalan danışmağın yanlış olduğunu demir — susmağın yalan olmadığını deyir.',
          en: 'It does not say lying to the murderer is wrong — it says silence is not lying.',
        },
      },
    ],
    answer: 'distinguish',
    explain: {
      az: 'Yalan danışmaqla həqiqəti söyləməmək arasında fərq qoyur. Bədəli: susmağın işləmədiyi hallarda (məsələn, susmaq dostunun yerini açıq-aşkar bildirirsə) sual geri qayıdır.',
      en: 'It distinguishes lying from not telling the truth. The cost: in cases where silence will not work (say, silence itself would give your friend away), the question returns.',
    },
    hint: {
      az: 'Mövqe dəyişdimi? Etirazın halı inkar olundumu? Yoxsa iki şey arasında xətt çəkildi?',
      en: 'Did the position change? Was the objection’s case denied? Or was a line drawn between two things?',
    },
    principle: {
      az: 'Fərq qoymaq: etirazdakı halın əslində mövqenin əhatə etmədiyi bir şey olduğunu göstərmək.',
      en: 'Distinguishing: showing that the objection’s case is something the position does not actually cover.',
    },
  },
  {
    id: 'o3',
    level: 4,
    kind: 'single',
    passage: {
      az: 'Mövqe: “Doğru hərəkət ən yaxşı nəticə verən hərəkətdir.” Etiraz: “Bu, günahsızı cəzalandırmağı tələb edə bilər.” Cavab: “Xeyr, tələb etmir: belə cəza üzə çıxanda insanların məhkəməyə inamı qırılar və nəticələr daha da pisləşər.”',
      en: 'Position: “The right act is the one with the best results.” Objection: “That could require punishing an innocent person.” Reply: “No, it does not: when such a punishment came to light, trust in the courts would collapse and the results would be worse.”',
    },
    question: { az: 'Bu hansı yoldur?', en: 'Which move is this?' },
    options: [
      {
        id: 'deny',
        text: { az: 'Rədd et', en: 'Deny' },
        why: {
          az: '“Mövqe bunu tələb edir” addımını rədd edir — nəticələr əslində daha pis olardı.',
          en: 'It denies the step “the position requires this” — the results would in fact be worse.',
        },
      },
      {
        id: 'distinguish',
        text: { az: 'Fərq qoy', en: 'Distinguish' },
        why: {
          az: 'İki halı bir-birindən ayırmır; etirazın iddiasının özünü yanlış sayır.',
          en: 'It does not separate two cases; it says the objection’s claim itself is false.',
        },
      },
      {
        id: 'revise',
        text: { az: 'Düzəlt', en: 'Revise' },
        why: {
          az: 'Mövqe olduğu kimi qalır — “ən yaxşı nəticə” prinsipi dəyişmir.',
          en: 'The position stays as it was — the “best results” principle does not change.',
        },
      },
      {
        id: 'accept',
        text: { az: 'Qəbul et', en: 'Bite the bullet' },
        why: {
          az: 'Günahsızı cəzalandırmağın doğru olduğunu qəbul etmir — əksinə, bunun tələb olunmadığını deyir.',
          en: 'It does not accept that punishing the innocent is right — it says this is not required.',
        },
      },
    ],
    answer: 'deny',
    explain: {
      az: 'Etirazın əsas addımını — “mövqe bunu tələb edir” iddiasını — rədd edir. Bədəli: heç vaxt üzə çıxmayacaq bir halı təsəvvür etsək, etiraz yenidən güclənir.',
      en: 'It denies the objection’s key step — the claim that the position requires this. The cost: imagine a case that would never come to light, and the objection returns in force.',
    },
    hint: {
      az: 'Cavab etirazla razılaşır, yoxsa etirazın bir addımının yanlış olduğunu deyir?',
      en: 'Does the reply agree with the objection, or say that one of its steps is false?',
    },
    principle: {
      az: 'Rədd etmək: etirazın əsas addımının yanlış olduğunu göstərmək. Bədəli çox vaxt etirazın daha güclü bir formasıdır.',
      en: 'Denying: showing a key step of the objection is false. The cost is often a stronger version of the objection.',
    },
  },
  {
    id: 'o4',
    level: 5,
    kind: 'single',
    passage: {
      az: 'Mövqe: “Heyvanların maraqları da mənəvi baxımdan önəmlidir.” Cavab: “Deməli, sən deyirsən ki, siçan insanla eyni hüquqlara malikdir? Bu absurddur.”',
      en: 'Position: “Animals’ interests matter morally too.” Reply: “So you are saying a mouse has the same rights as a human? That is absurd.”',
    },
    question: { az: 'Bu cavabın problemi nədir?', en: 'What is wrong with this reply?' },
    options: [
      {
        id: 'right',
        text: { az: 'Saman adam: mövqeni daha zəif formaya salır', en: 'Straw man: it turns the view into a weaker one' },
        why: {
          az: 'Mövqe “maraqlar önəmlidir” deyir, “eyni hüquqlar” yox.',
          en: 'The view says “interests matter”, not “the same rights”.',
        },
      },
      {
        id: 'w1',
        text: { az: 'Heç nə — bu, yaxşı əks-nümunədir', en: 'Nothing — it is a good counterexample' },
        why: {
          az: 'Əks-nümunə mövqenin özünə uyğun gəlməlidir; burada isə mövqenin demədiyi bir şey təkzib olunur.',
          en: 'A counterexample has to fit the view itself; here something the view never said is being refuted.',
        },
      },
      {
        id: 'w2',
        text: { az: 'Mövqeyi düzəldir', en: 'It revises the position' },
        why: {
          az: 'Mövqeyi düzəltmir; onu başqa, daha zəif mövqe ilə əvəz edir.',
          en: 'It does not revise the view; it swaps it for a different, weaker one.',
        },
      },
      {
        id: 'w3',
        text: { az: 'Şəxsə hücumdur', en: 'It attacks the person' },
        why: {
          az: 'Cavab danışanın şəxsiyyəti haqqında heç nə demir — problem mövqeni təhrif etməsindədir.',
          en: 'The reply says nothing about the speaker as a person — the problem is that it distorts the view.',
        },
      },
    ],
    answer: 'right',
    explain: {
      az: 'Mövqe “maraqlar önəmlidir” deyir, “eyni hüquqlar” yox. Piter Sinqer (“Heyvanların azadlığı”, 1975) maraqlara bərabər diqqət tələb edir — eyni rəftar və eyni hüquqlar yox. Ədalətli tənqid ən güclü formaya cavab verir.',
      en: 'The view says “interests matter”, not “the same rights”. Peter Singer (Animal Liberation, 1975) calls for equal consideration of interests — not equal treatment or equal rights. Fair criticism answers the strongest version.',
    },
    hint: {
      az: 'Mövqenin dəqiq sözlərini cavabdakı sözlərlə müqayisə et.',
      en: 'Compare the view’s exact words with the words in the reply.',
    },
    principle: {
      az: 'Saman adam: mövqeni zəif formaya salıb onu təkzib etmək. Ədalətli tənqid ən güclü formaya cavab verir.',
      en: 'Straw man: refuting a weakened version of a view. Fair criticism answers the strongest version.',
    },
  },
  {
    id: 'o7',
    level: 6,
    kind: 'single',
    passage: {
      az: 'Mövqe: “Başqasının şəxsi yazışmasını heç vaxt oxumaq olmaz.” Etiraz: “Valideyn on yaşlı uşağının yad bir adamla gizli yazışdığını və o adamın görüş istədiyini görürsə? Uşağı qorumaq üçün oxumaq olmazmı?”',
      en: 'Position: “You must never read someone else’s private messages.” Objection: “What if a parent sees their ten-year-old secretly messaging a stranger who wants to meet? Can’t they read them to protect the child?”',
    },
    question: { az: 'Ən yaxşı cavab hansıdır?', en: 'Which is the best reply?' },
    options: [
      {
        id: 'revise',
        text: {
          az: '“Etiraz güclüdür. Mövqeyimi belə düzəldirəm: ciddi təhlükəni dayandırmaq üçün zəruri olmadıqca başqasının yazışmasını oxumaq olmaz.”',
          en: '“The objection is strong. I revise my view: you must not read someone else’s messages unless it is necessary to stop serious danger.”',
        },
        why: {
          az: 'Etirazın haqlı hissəsini qəbul edir, mövqeyin əsasını — məxfiliyin dəyərini — saxlayır və bədəlini açıq deyir: “heç vaxt” sözündən imtina.',
          en: 'It accepts the fair part of the objection, keeps the core of the view — the value of privacy — and is open about the cost: giving up “never”.',
        },
      },
      {
        id: 'rare',
        text: { az: '“Bu, çox nadir haldır, ona görə də önəmli deyil.”', en: '“That is a very rare case, so it doesn’t matter.”' },
        why: {
          az: '“Heç vaxt” iddiası üçün nadir hal da kifayətdir. Bu, etiraza cavab vermir, onu kiçildir.',
          en: 'For a “never” claim, even a rare case is enough. This does not answer the objection; it shrinks it.',
        },
      },
      {
        id: 'parents',
        text: {
          az: '“Valideynlər onsuz da uşaqlarını həddindən artıq nəzarətdə saxlamaq istəyir.”',
          en: '“Parents want to over-control their children anyway.”',
        },
        why: {
          az: 'Etiraz edənlər haqqında ümumi iddiadır; etirazın konkret halına cavab vermir.',
          en: 'A general claim about the people objecting; it does not answer the specific case.',
        },
      },
      {
        id: 'abandon',
        text: {
          az: '“Haqlısan, deməli, məxfiliyin heç bir dəyəri yoxdur və hər yazışmanı oxumaq olar.”',
          en: '“You’re right, so privacy has no value and any message may be read.”',
        },
        why: {
          az: 'Lazım olandan çox güzəştdir: bir istisna bütün mövqedən imtinanı tələb etmir.',
          en: 'Far more than needed: one exception does not require giving up the whole view.',
        },
      },
    ],
    answer: 'revise',
    explain: {
      az: 'Güclü etiraz həmişə mövqeyi yıxmır — bəzən onu dəqiqləşdirir. Kimsə “yenə də heç vaxt” deyib nəticəni qəbul edə bilər; bu da mümkün yoldur, amma bədəli böyükdür. Düzəliş isə prinsipin nəyi qoruduğunu daha aydın göstərir.',
      en: 'A strong objection does not always topple a view — sometimes it sharpens it. Someone could say “still never” and bite the bullet; that is a possible move, but a costly one. The revision shows more clearly what the principle protects.',
    },
    hint: {
      az: 'Etirazın haqlı olan hissəsi nədir? Hansı cavab onu qəbul edir, amma bütün mövqeyi atmır?',
      en: 'What part of the objection is fair? Which reply accepts it without throwing away the whole view?',
    },
    principle: {
      az: 'Məhdud güzəşt: etirazın haqlı hissəsini qəbul edib mövqeyin daha dar, daha güclü formasını müdafiə etmək.',
      en: 'Limited concession: accept the fair part of an objection and defend a narrower, stronger version of the view.',
    },
  },
  {
    id: 'o8',
    level: 7,
    kind: 'single',
    passage: {
      az: 'Mövqe: “Süni intellektlə yazılmış esse məktəbdə qadağan olunmalıdır, çünki şagird özü düşünməyi öyrənmir.” Üç etiraz gəlir: (1) “Kalkulyator da vaxtilə qadağan idi.” (2) “Qadağanı yoxlamaq mümkün deyil: dürüst şagird cəzalanar, aldadan isə yaxalanmaz.” (3) “Bunu müəllimlər deyir, çünki işlərini itirməkdən qorxurlar.”',
      en: 'Position: “Essays written with AI should be banned at school, because pupils do not learn to think for themselves.” Three objections come in: (1) “Calculators were once banned too.” (2) “The ban cannot be enforced: honest pupils will be punished and cheaters won’t be caught.” (3) “Teachers say this because they are afraid of losing their jobs.”',
    },
    question: {
      az: 'Hansı cavab ən ədalətlidir və ən güclü etiraza cavab verir?',
      en: 'Which reply is fairest and answers the strongest objection?',
    },
    options: [
      {
        id: 'best',
        text: {
          az: '“Yoxlama problemi ciddidir. Ona görə də ümumi qadağa əvəzinə essenin bir hissəsini sinifdə yazdırmağı və şagirdin fikrini şifahi izah etməsini təklif edirəm: məqsəd — özü düşünmək — qorunur, yoxlamaq da mümkün olur.”',
          en: '“The enforcement problem is serious. So instead of a blanket ban I propose writing part of the essay in class and having pupils explain their ideas aloud: the aim — thinking for themselves — is kept, and it can actually be checked.”',
        },
        why: {
          az: 'Ən güclü etirazı (2) seçir, onun haqlı hissəsini qəbul edir və mövqeyi məqsədini saxlayaraq düzəldir.',
          en: 'It picks the strongest objection (2), accepts its fair part, and revises the view while keeping its aim.',
        },
      },
      {
        id: 'teachers',
        text: {
          az: '“Müəllimlərin qorxduğunu deyənlər sadəcə müəllimləri sevmir.”',
          en: '“People who say teachers are afraid just don’t like teachers.”',
        },
        why: {
          az: 'Ən zəif etiraza (3) yenə şəxsə hücumla cavab verir. (3)-ün özü də şəxsə hücum idi — amma ona eyni üsulla cavab vermək heç nəyi həll etmir.',
          en: 'It answers the weakest objection (3) with another personal attack. (3) was itself an attack on persons — answering in kind settles nothing.',
        },
      },
      {
        id: 'calc',
        text: {
          az: '“Kalkulyator başqa şeydir, çünki o, esse yazmır.”',
          en: '“A calculator is different, because it doesn’t write essays.”',
        },
        why: {
          az: '(1)-ə cavab verir və analogiyanın bir zəifliyini göstərir — amma çox qısadır və əsas problemi (2) cavabsız qoyur.',
          en: 'It answers (1) and points to a weakness in the analogy — but very briefly, and it leaves the main problem (2) unanswered.',
        },
      },
      {
        id: 'repeat',
        text: {
          az: '“Şagird özü düşünməyi öyrənmir — bu, kifayət qədər aydındır.”',
          en: '“Pupils don’t learn to think for themselves — that is clear enough.”',
        },
        why: { az: 'Mövqeyi təkrarlayır, heç bir etiraza cavab vermir.', en: 'It restates the view and answers no objection.' },
      },
    ],
    answer: 'best',
    explain: {
      az: 'Etirazları sırala: (2) mövqenin həyata keçirilə bilməsinə və ədalətinə birbaşa dəyir — ən güclüsü odur. (1) düşünməyə dəyər analogiyadır, amma kalkulyatorla esse arasında önəmli fərqlər var. (3) mövqeyə yox, insanlara yönəlib. Ədalətli müdafiə ən güclü etirazdan başlayır. (1)-ə cavab vermək səhv deyil, amma (2)-ni cavabsız qoymaq əsas problemi açıq saxlayır.',
      en: 'Rank the objections: (2) strikes directly at whether the view can work and whether it is fair — it is the strongest. (1) is an analogy worth thinking about, but calculators and essays differ in important ways. (3) targets people, not the view. A fair defence starts with the strongest objection. Answering (1) is not wrong, but leaving (2) unanswered leaves the main problem open.',
    },
    hint: {
      az: 'Əvvəlcə üç etirazı gücünə görə sırala: hansı mövqeyin özünə ən ciddi zərbə vurur?',
      en: 'First rank the three objections by strength: which one hits the view itself hardest?',
    },
    principle: {
      az: 'Ədalətli müdafiə ən güclü uyğun etiraza cavab verir — ən asanına yox.',
      en: 'A fair defence answers the strongest relevant objection — not the easiest one.',
    },
  },
]
