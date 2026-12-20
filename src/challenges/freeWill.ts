import type { Challenge } from './types'

export const freeWill: Challenge = {
  id: 'free-will',
  question: 'freedom',
  title: { az: 'Seçimlərin həqiqətən sənindirmi?', en: 'Are your choices truly your own?' },
  short: {
    az: 'Seçimlərinin səbəbi varsa, onlara görə məsuliyyət daşıya bilərsənmi?',
    en: 'If your choices have causes, can you be responsible for them?',
  },
  intro: {
    az: 'Əlini qaldırmağa qərar verirsən və qaldırırsan. Seçim sənin kimi görünür. Amma beynindəki hər proses əvvəlki səbəblərdən — genlərdən, tərbiyədən, bir saniyə əvvəlki neyron fəaliyyətindən — irəli gəlirsə, başqa cür seçə bilərdinmi? Bu çağırışda mövqeyini seçəcək, onun ən güclü arqumentini yoxlayacaq və ən güclü etirazla qarşılaşacaqsan.',
    en: 'You decide to raise your hand, and you do. The choice feels like yours. But if every process in your brain follows from earlier causes — genes, upbringing, the neural activity of a second before — could you have chosen otherwise? In this challenge you will pick a position, test its strongest argument and meet its strongest objection.',
  },
  concepts: ['determinism', 'compatibilism', 'free-will'],
  positions: [
    {
      id: 'no-free-will',
      name: { az: 'Azad iradə yoxdur', en: 'There is no free will' },
      short: {
        az: 'Dərin mənada heç kim seçimlərinə görə məsuliyyət daşımır (sərt inkompatibilizm).',
        en: 'In the deep sense, nobody is responsible for their choices (hard incompatibilism).',
      },
      argument: {
        premises: [
          {
            az: 'Hər seçim ya əvvəlki səbəblərlə tam müəyyən olunub, ya da olunmayıb.',
            en: 'Every choice is either fully determined by earlier causes, or it is not.',
          },
          {
            az: 'Seçim tam müəyyən olunubsa, son nəticədə sənin nəzarətində olmayan səbəblərə — keçmişə və təbiət qanunlarına — gedib çıxır.',
            en: 'If a choice is fully determined, it traces back in the end to causes outside your control — the past and the laws of nature.',
          },
          {
            az: 'Seçim müəyyən olunmayıbsa, o qədər də təsadüfdən asılıdır və təsadüf də nəzarət deyil.',
            en: 'If a choice is not determined, then to that extent it is a matter of chance — and chance is not control either.',
          },
          {
            az: 'Azad iradə seçimlərin son nəticədə sənin nəzarətində olmasını tələb edir.',
            en: 'Free will requires that your choices be, in the end, under your control.',
          },
        ],
        conclusion: { az: 'Deməli, azad iradə yoxdur.', en: 'Therefore, there is no free will.' },
        notes: [
          {
            az: 'Bu, “ya A, ya da A deyil” formasındadır — məntiqi həqiqətdir, demək olar ki, heç kim mübahisə etmir.',
            en: 'This has the form “either A or not-A” — a logical truth that almost nobody disputes.',
          },
          {
            az: 'Çox geniş qəbul olunur; kompatibilistlər də razıdır. Onlar sadəcə bunun azadlığı aradan qaldırmadığını deyir.',
            en: 'Widely accepted; compatibilists agree too. They simply deny that it removes freedom.',
          },
          {
            az: 'Libertarlar bunu rədd edir: onlara görə müəyyən olunmamış seçim təsadüf yox, agentin öz gücünün ifadəsi ola bilər (“agent səbəbiyyəti”). Tənqidçilər bunun təsadüfdən necə fərqləndiyini soruşur.',
            en: 'Libertarians reject this: for them an undetermined choice can be the exercise of the agent’s own power (“agent causation”), not chance. Critics ask how that differs from chance.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Kompatibilistlər deyir ki, azadlıq “son nəticədə özünü yaratmaq” tələb etmir — öz səbəb və istəyinlə, məcburiyyətsiz hərəkət etmək kifayətdir.',
            en: 'This is the most disputed step. Compatibilists say freedom does not require ultimately creating yourself — acting from your own reasons and desires, without coercion, is enough.',
          },
        ],
        contested: 3,
        validity: {
          az: 'Etibarlıdır. Birinci müqəddimə bütün halları əhatə edir, ikinci və üçüncü hər iki halda nəzarətə yer qalmadığını deyir, dördüncü isə azad iradənin nəzarət tələb etdiyini. Dördü də doğrudursa, nəticə də doğru olmalıdır. Deməli, nəticədən qaçmaq istəyən bir müqəddiməni rədd etməlidir.',
          en: 'Valid. The first premise covers every case; the second and third say neither case leaves room for control; the fourth says free will needs control. If all four are true, the conclusion must be. So anyone who wants to escape the conclusion has to reject a premise.',
        },
        source: {
          az: 'Bu “dilemma” forması müzakirədə geniş yayılıb; ona yaxın “Əsas arqument”i Qalen Strosn (1994) irəli sürüb.',
          en: 'This “dilemma” form is common in the debate; a closely related “Basic Argument” is due to Galen Strawson (1994).',
        },
      },
      objection: {
        title: { az: 'İnsan münasibətlərindən etiraz', en: 'The objection from human relationships' },
        text: {
          az: 'Biri sənə qəsdən xəyanət edəndə inciyirsən; biri səni xilas edəndə minnətdar olursan. Bu reaksiyalar — inciklik, minnətdarlıq, bağışlama — insan münasibətlərinin özüdür. Əgər azad iradə yoxdursa, onlar əsassızdır və ya ondan imtina etməliyik. Amma biz onlardan imtina edə bilərikmi — və etməliyikmi?',
          en: 'When someone betrays you on purpose, you resent it; when someone saves you, you feel grateful. These reactions — resentment, gratitude, forgiveness — are what human relationships are made of. If there is no free will, they are baseless, or we should give them up. But could we give them up — and should we?',
        },
        source: {
          az: 'P. F. Strosn, “Azadlıq və inciklik” (1962).',
          en: 'P. F. Strawson, “Freedom and Resentment” (1962).',
        },
      },
      replies: [
        {
          id: 'forward',
          move: 'revise',
          text: {
            az: 'Dərin “layiq olma” mənasında məsuliyyət yoxdur, amma qorumaq, öyrətmək, düzəltmək üçün məsuliyyət praktikası qala bilər.',
            en: 'Responsibility in the deep sense of “deserving” is gone, but practices that protect, teach and repair can stay.',
          },
          explain: {
            az: 'Derk Perebum (“Azad iradəsiz yaşamaq”, 2001) bu xətti müdafiə edir: qəzəb və intiqam yerinə gələcəyə baxan reaksiyalar — xəbərdarlıq, barışıq, islah.',
            en: 'Derk Pereboom (“Living Without Free Will”, 2001) defends this line: instead of anger and retribution, forward-looking responses — warning, reconciliation, reform.',
          },
          cost: {
            az: 'Cəzanı “haqq edilmiş” saymaqdan və tərifi “qazanılmış” saymaqdan imtina edirsən. Bu, ədalət və sevgi haqqında çox dərin vərdişləri dəyişməyi tələb edir.',
            en: 'You give up treating punishment as deserved and praise as earned. That means revising very deep habits about justice and love.',
          },
        },
        {
          id: 'gap',
          move: 'deny',
          text: {
            az: 'Bir hissdən imtina edə bilməməyimiz onun haqlı olduğunu göstərmir.',
            en: 'That we cannot give up a feeling does not show that it is justified.',
          },
          explain: {
            az: 'Psixologiya ilə əsaslandırmanı ayırırsan: optik illüziyanı bilsən də onu görməkdə davam edirsən, amma ona inanmırsan. İnciklik də belə ola bilər.',
            en: 'You separate psychology from justification: you go on seeing an optical illusion even when you know it is one, but you stop believing it. Resentment could be like that.',
          },
          cost: {
            az: 'Hiss etdiyinlə inandığın arasındakı boşluqla yaşamalısan — və bu boşluğun münasibətlərə nə edəcəyini izah etməlisən.',
            en: 'You must live with a gap between what you feel and what you believe — and explain what that gap does to relationships.',
          },
        },
        {
          id: 'soften',
          move: 'accept',
          text: {
            az: 'Bəli, bu reaksiyalar əsassızdır və onları yumşaltmalıyıq — bu, dünyanı daha mərhəmətli edər.',
            en: 'Yes, these reactions are baseless and we should soften them — the world would be more compassionate.',
          },
          explain: {
            az: 'Bəzi filosoflar azad iradənin yoxluğunu azadedici sayır: başqasını “pis” saymaq əvəzinə onun davranışının səbəblərini anlamağa çalışırıq.',
            en: 'Some philosophers find the absence of free will liberating: instead of calling people “evil”, we try to understand the causes of their behaviour.',
          },
          cost: {
            az: 'Minnətdarlıq və heyranlıq da “əsassız” olur. Kiminsə fədakarlığına görə ona təşəkkür etmək nə mənada qalır?',
            en: 'Gratitude and admiration become “baseless” too. In what sense does thanking someone for their sacrifice still make sense?',
          },
        },
      ],
    },
    {
      id: 'compatibilism',
      name: { az: 'Azadlıq determinizmlə uyuşur', en: 'Freedom fits with determinism' },
      short: {
        az: 'Azad olmaq səbəbsiz olmaq deyil, öz istəyinlə, məcburiyyətsiz hərəkət etməkdir (kompatibilizm).',
        en: 'Being free is not being uncaused; it is acting from your own will, without coercion (compatibilism).',
      },
      argument: {
        premises: [
          {
            az: 'Azad hərəkət etmək — öz istək və düşüncələrinlə, məcburiyyət və zorlama olmadan hərəkət etməkdir.',
            en: 'To act freely is to act from your own desires and reasons, without coercion or compulsion.',
          },
          {
            az: 'Hərəkətlərimizin çoxu öz istək və düşüncələrimizdən, məcburiyyətsiz irəli gəlir.',
            en: 'Many of our actions come from our own desires and reasons, without coercion.',
          },
          {
            az: 'Determinizm heç kimi məcbur etmir: səbəbin olması zəncirlənmək demək deyil.',
            en: 'Determinism does not coerce anyone: being caused is not the same as being chained.',
          },
        ],
        conclusion: {
          az: 'Deməli, determinizm doğru olsa belə, hərəkətlərimizin çoxu azaddır.',
          en: 'Therefore, many of our actions are free, even if determinism is true.',
        },
        notes: [
          {
            az: 'Ən çox mübahisə olunan addım budur. İnkompatibilistlər deyir ki, bu tərif çox “nazikdir”: hipnoz olunmuş və ya gizlicə manipulyasiya edilmiş insan da “öz” istəyi ilə hərəkət edir.',
            en: 'This is the most disputed step. Incompatibilists say the definition is too thin: a hypnotised or secretly manipulated person also acts on “their own” desires.',
          },
          {
            az: 'Gündəlik təcrübəyə uyğundur və geniş qəbul olunur — mübahisə bu hərəkətlərin həqiqətən “azad” adlanıb-adlanmamasındadır.',
            en: 'Fits everyday experience and is widely accepted — the dispute is whether these actions deserve the name “free”.',
          },
          {
            az: 'İnkompatibilistlər cavab verir: məsələ məcburiyyət deyil, istəklərimizin özünün bizdən asılı olub-olmamasıdır. Zəncir görünməsə də, səbəblər yenə də bizdən əvvəl gəlir.',
            en: 'Incompatibilists reply that the issue is not coercion but whether our desires themselves are up to us. The causes still come before us, even if no chain is visible.',
          },
        ],
        contested: 0,
        validity: {
          az: 'Etibarlıdır: azadlıq birinci müqəddimədəki kimidirsə, çox hərəkət bu şərtə uyğundursa və determinizm onu aradan qaldırmırsa, nəticə çıxır. Arqumentin bütün gücü birinci müqəddimədəki tərifdən gəlir.',
          en: 'Valid: if freedom is what the first premise says, many actions meet that condition and determinism does not remove it, the conclusion follows. All of the argument’s force comes from the definition in the first premise.',
        },
        source: {
          az: 'Devid Hyum, “İnsan idrakı haqqında araşdırma” (1748), VIII bölmə; Harri Frankfurt, “İradə azadlığı və şəxs anlayışı” (1971).',
          en: 'David Hume, “An Enquiry Concerning Human Understanding” (1748), section VIII; Harry Frankfurt, “Freedom of the Will and the Concept of a Person” (1971).',
        },
      },
      objection: {
        title: { az: 'Manipulyasiya arqumenti', en: 'The manipulation argument' },
        text: {
          az: 'Təsəvvür et: alimlər Plam adlı adamın beynini doğulduğu gündən elə qurublar ki, o, müəyyən gün oğurluq etməyə qərar verəcək. Plam öz istəyi ilə, heç bir məcburiyyət olmadan, hətta düşünüb-daşınaraq oğurluq edir — kompatibilist şərtlərin hamısı ödənib. O, məsuliyyət daşıyırmı? Çoxları “yox” deyir. Bəs adi determinizm bundan nə ilə fərqlənir? Orada istəklərini alimlər yox, kainatın keçmişi qurub.',
          en: 'Imagine scientists who, from his birth, arranged the brain of a man called Plum so that on a certain day he would decide to steal. Plum steals from his own desire, without coercion, even after deliberating — every compatibilist condition is met. Is he responsible? Many say no. But how does ordinary determinism differ? There, the past of the universe arranged his desires instead of scientists.',
        },
        source: {
          az: 'Derk Perebumun “dörd hal” arqumenti, “Azad iradəsiz yaşamaq” (2001).',
          en: 'Derk Pereboom’s “four-case” argument, “Living Without Free Will” (2001).',
        },
      },
      replies: [
        {
          id: 'history',
          move: 'distinguish',
          text: {
            az: 'Manipulyasiya insanın öz həyat tarixini və düşünmə qabiliyyətini yan keçir; adi səbəblər isə onların içindən keçir.',
            en: 'Manipulation bypasses a person’s own history and capacity to reflect; ordinary causes run through them.',
          },
          explain: {
            az: 'Alfred Mele kimi “tarixə həssas” kompatibilistlər deyir: azadlıq üçün istəklərin necə yarandığı da önəmlidir.',
            en: '“History-sensitive” compatibilists such as Alfred Mele say that how desires came about also matters for freedom.',
          },
          cost: {
            az: 'Fərqi dəqiq göstərməlisən — və sadəcə “manipulyatorlar insandır” deməklə kifayətlənməməlisən. Kor təbiət niyə daha az “manipulyasiya” edir?',
            en: 'You must state the difference precisely — not just say “the manipulators are people”. Why does blind nature “manipulate” any less?',
          },
        },
        {
          id: 'hardline',
          move: 'accept',
          text: {
            az: 'Plam şərtlərin hamısını ödəyirsə, məsuliyyət daşıyır — manipulyasiya sadəcə qeyri-adi səbəbdir.',
            en: 'If Plum meets all the conditions, he is responsible — manipulation is just an unusual cause.',
          },
          explain: {
            az: 'Maykl Makkenna (2008) bu “sərt xətt” cavabını müdafiə edib: ilk baxışda yaranan hiss yanılda bilər.',
            en: 'Michael McKenna (2008) defended this “hard-line” reply: our first reaction to the case may mislead us.',
          },
          cost: {
            az: 'Çox insana bu cavab soyuq və intuisiyaya zidd görünür. Hisslərimizi nə vaxt arqumentə qurban verməliyik?',
            en: 'To many people this seems cold and counter-intuitive. When should we sacrifice our intuitions to an argument?',
          },
        },
        {
          id: 'reflect',
          move: 'revise',
          text: {
            az: 'Azadlıq daha çox şey tələb edir: istəklərini düşünüb təsdiqləmək və səbəblərə həssas olmaq.',
            en: 'Freedom requires more: reflectively endorsing your desires and being responsive to reasons.',
          },
          explain: {
            az: 'Frankfurtun “ikinci dərəcəli istəklər” nəzəriyyəsi: azad insan hansı istəyinin onu idarə etməsini istədiyinə də sahibdir.',
            en: 'Frankfurt’s theory of “second-order desires”: a free person also has a say in which desire moves them.',
          },
          cost: {
            az: 'Manipulyator ikinci dərəcəli istəkləri də qura bilər. Şərtləri artırdıqca sual geri qayıdır.',
            en: 'A manipulator could arrange the second-order desires too. However many conditions you add, the question returns.',
          },
        },
      ],
    },
    {
      id: 'libertarian',
      name: { az: 'Azad iradə var və determinizm yanlışdır', en: 'Free will is real, and determinism is false' },
      short: {
        az: 'Bəzi seçimlər əvvəlki səbəblərlə tam müəyyən olunmur; onların mənbəyi sənsən (libertar azad iradə).',
        en: 'Some choices are not fully fixed by earlier causes; you are their source (libertarian free will).',
      },
      argument: {
        premises: [
          {
            az: 'Ən azı bəzi hərəkətlərimizə görə mənəvi məsuliyyət daşıyırıq.',
            en: 'We are morally responsible for at least some of our actions.',
          },
          {
            az: 'Mənəvi məsuliyyət başqa cür hərəkət edə bilməyi tələb edir.',
            en: 'Moral responsibility requires that we could have acted otherwise.',
          },
          {
            az: 'Determinizm doğrudursa, heç kim heç vaxt başqa cür hərəkət edə bilməzdi.',
            en: 'If determinism is true, nobody could ever have acted otherwise.',
          },
        ],
        conclusion: {
          az: 'Deməli, determinizm (ən azı insan seçimləri üçün) yanlışdır və biz başqa cür seçə bilirik.',
          en: 'Therefore, determinism is false (at least for human choice), and we can choose otherwise.',
        },
        notes: [
          {
            az: 'Gündəlik həyatımız — tərif, qınaq, məhkəmə — buna söykənir. Sərt inkompatibilistlər bunu rədd edir.',
            en: 'Our everyday life — praise, blame, courts — rests on it. Hard incompatibilists reject it.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Buna “alternativ imkanlar prinsipi” deyilir və Harri Frankfurt 1969-da məşhur nümunə ilə ona hücum edib.',
            en: 'This is the most disputed step. It is called the “principle of alternate possibilities”, and Harry Frankfurt attacked it in 1969 with a famous case.',
          },
          {
            az: 'Kompatibilistlər “başqa cür edə bilərdi” ifadəsini şərti oxuyur: “başqa cür istəsəydi, başqa cür edərdi” — və bu, determinizmlə uyuşur.',
            en: 'Compatibilists read “could have done otherwise” conditionally: “would have done otherwise, had they wanted to” — which fits with determinism.',
          },
        ],
        contested: 1,
        validity: {
          az: 'Etibarlıdır. Maraqlısı budur: sərt inkompatibilist eyni ikinci və üçüncü müqəddiməni işlədir, amma arqumenti tərsinə qurur: “determinizm doğrudur, deməli məsuliyyət yoxdur.” Məntiq eynidir, nəticələr əksdir. Mübahisə hansı müqəddiməyə daha çox güvəndiyimizdədir.',
          en: 'Valid. The interesting thing: the hard incompatibilist uses the same second and third premises but runs the argument backwards — “determinism is true, so there is no responsibility.” Same logic, opposite conclusions. The dispute is over which premise we trust more.',
        },
        source: {
          az: 'Bu forma müzakirədə klassikdir; “alternativ imkanlar prinsipi” adını ona qarşı çıxan Harri Frankfurt (1969) verib.',
          en: 'A classic form in the debate; the “principle of alternate possibilities” was named by Harry Frankfurt (1969), who argued against it.',
        },
      },
      objection: {
        title: { az: 'Frankfurt nümunəsi', en: 'Frankfurt’s case' },
        text: {
          az: 'Qara adlı biri istəyir ki, Cons müəyyən bir hərəkəti etsin. O, Consun beyninə gizli bir cihaz qoyub: Cons başqa cür qərar verməyə başlasa, cihaz işə düşəcək və onu həmin hərəkətə məcbur edəcək. Amma Cons öz-özünə, cihazsız, elə həmin qərarı verir; cihaz heç işə düşmür. Cons başqa cür edə bilməzdi — yenə də qərar tamamilə onundur. O, məsuliyyət daşımırmı?',
          en: 'Someone called Black wants Jones to perform a certain action. He has secretly placed a device in Jones’s brain: if Jones starts to decide otherwise, the device will step in and make him do it. But Jones decides on his own, without the device; it never acts. Jones could not have done otherwise — yet the decision is entirely his. Is he not responsible?',
        },
        source: {
          az: 'Harri Frankfurt, “Alternativ imkanlar və mənəvi məsuliyyət” (1969).',
          en: 'Harry Frankfurt, “Alternate Possibilities and Moral Responsibility” (1969).',
        },
      },
      replies: [
        {
          id: 'flicker',
          move: 'deny',
          text: {
            az: 'Consun yenə də kiçik bir alternativi var idi: başqa cür qərar verməyə başlamaq.',
            en: 'Jones still had a small alternative: beginning to decide otherwise.',
          },
          explain: {
            az: 'Buna “azadlıq parıltısı” strategiyası deyilir (termin Con Martin Fişerindir): cihazın işə düşməsi üçün belə, Cons əvvəlcə başqa yönə “tərpənməli” idi.',
            en: 'This is called the “flicker of freedom” strategy (the term is John Martin Fischer’s): even for the device to act, Jones would first have had to “move” the other way.',
          },
          cost: {
            az: 'Belə kiçik bir parıltı mənəvi məsuliyyəti daşımağa kifayət edirmi? Tənqidçilər bunu çox zəif əsas sayır.',
            en: 'Is such a small flicker enough to carry moral responsibility? Critics find it too thin a basis.',
          },
        },
        {
          id: 'dilemma',
          move: 'distinguish',
          text: {
            az: 'Consun qərarı müəyyən olunmayıbsa, cihaz onu əvvəlcədən bilə bilməz; müəyyən olunubsa, nümunə artıq kompatibilizmi fərz edir.',
            en: 'If Jones’s decision is undetermined, the device cannot know it in advance; if it is determined, the case already assumes compatibilism.',
          },
          explain: {
            az: 'Bu “dilemma müdafiəsi”dir; Robert Keyn (1985) və Devid Viderker (1995) bu xətti işləyib hazırlayıb.',
            en: 'This is the “dilemma defence”, developed by Robert Kane (1985) and David Widerker (1995).',
          },
          cost: {
            az: 'Frankfurt tərəfdarları cihazın determinizmsiz işləyən versiyalarını qurub. Mübahisə texniki detala düşür və orada bitmir.',
            en: 'Frankfurt’s defenders have built versions of the device that work without determinism. The debate descends into technical detail and does not end there.',
          },
        },
        {
          id: 'source',
          move: 'revise',
          text: {
            az: 'Məsuliyyət üçün alternativ yox, mənbəlik vacibdir: seçim məndən qaynaqlanmalıdır.',
            en: 'Responsibility needs sourcehood, not alternatives: the choice must originate in me.',
          },
          explain: {
            az: '“Mənbə inkompatibilizmi”: Frankfurt haqlı ola bilər, amma determinizm yenə də seçimin mənbəyini səndən əvvələ, keçmişə daşıyır.',
            en: '“Source incompatibilism”: Frankfurt may be right, but determinism still moves the source of the choice before you, into the past.',
          },
          cost: {
            az: 'Determinizmsiz mənbəliyin nə olduğunu izah etməlisən — və “təsadüf” etirazına cavab verməlisən: səbəbsiz qərar niyə sənin olsun?',
            en: 'You must explain what sourcehood without determinism is — and answer the “luck” objection: why would an uncaused decision be yours?',
          },
        },
      ],
    },
  ],
  twist: {
    title: { az: 'Libet təcrübəsi', en: 'Libet’s experiment' },
    text: {
      az: '1983-cü ildə Bencamin Libet insanlardan istədiyi an biləklərini tərpətməyi və qərar anını saatda qeyd etməyi xahiş etdi. Beyindəki “hazırlıq potensialı” insanların qərarı fərq etdiyi andan təxminən üçdə bir saniyə əvvəl başlayırdı. Bəziləri buradan nəticə çıxarır: beyin “sən”dən əvvəl qərar verir. Sonrakı tədqiqatlar (məsələn, Şurger və həmkarları, 2012) bu siqnalın qərar yox, beyindəki fon dalğalanmaları ola biləcəyini göstərdi.',
      en: 'In 1983 Benjamin Libet asked people to flex their wrist whenever they liked and to note the moment of decision on a clock. A “readiness potential” in the brain began roughly a third of a second before people noticed deciding. Some conclude that the brain decides before “you” do. Later research (for example Schurger and colleagues, 2012) suggested the signal may reflect background fluctuations in the brain rather than a decision.',
    },
    question: {
      az: 'Bu təcrübə qərarlarının azad olmadığını göstərirmi?',
      en: 'Does this experiment show that your decisions are not free?',
    },
    options: [
      {
        id: 'yes',
        text: { az: 'Bəli — beyin qərarı məndən əvvəl verir.', en: 'Yes — the brain decides before I do.' },
        note: {
          az: 'Diqqət et: bu nəticə “beyin” ilə “mən”i iki ayrı şey kimi götürür. Əgər sən elə beyninin fəaliyyətisənsə, “beyin məndən əvvəl qərar verdi” cümləsi nə deməkdir? Üstəlik, təcrübə bilək tərpətmək kimi əhəmiyyətsiz bir hərəkətə aiddir.',
          en: 'Notice that this conclusion treats “the brain” and “me” as two separate things. If you are your brain’s activity, what does “the brain decided before me” mean? Also, the experiment concerns a trivial wrist movement.',
        },
      },
      {
        id: 'no',
        text: {
          az: 'Xeyr — qərarın beyində hazırlanması onu mənim olmaqdan çıxarmır.',
          en: 'No — a decision being prepared in the brain does not make it any less mine.',
        },
        note: {
          az: 'Bu, kompatibilistlərin cavabına yaxındır. Amma təcrübə başqa bir şeyə toxunur: şüurlu “indi qərar verirəm” hissinin qərarın özü olub-olmaması. Bu sual açıq qalır.',
          en: 'This is close to the compatibilist reply. But the experiment touches something else: whether the conscious feeling “I am deciding now” is the decision itself. That question stays open.',
        },
      },
      {
        id: 'unclear',
        text: {
          az: 'Kifayət deyil — bilək tərpətmək düşünülmüş seçim haqqında az şey deyir.',
          en: 'Not enough — flexing a wrist tells us little about deliberate choice.',
        },
        note: {
          az: 'Elmi tənqidlərin çoxu məhz budur: həyat seçimləri günlərlə düşünülür, bilək hərəkəti isə məqsədsizdir. Yaxşı sual: hansı təcrübə səni fikrini dəyişməyə vadar edərdi?',
          en: 'Much of the scientific criticism says exactly this: life choices are deliberated over days, while the wrist movement has no purpose. A good question: what experiment would change your mind?',
        },
      },
    ],
    source: {
      az: 'Libet və həmkarları, Brain jurnalı (1983); Şurger, Sit və Deen, PNAS (2012).',
      en: 'Libet and colleagues, Brain (1983); Schurger, Sitt and Dehaene, PNAS (2012).',
    },
  },
  openQuestion: {
    az: 'Növbəti qərarının artıq müəyyən olunduğuna əmin olsaydın, yenə də onu düşünüb-daşınardınmı? Niyə?',
    en: 'If you were certain your next decision was already settled, would you still deliberate about it? Why?',
  },
  people: ['spinoza', 'hume', 'kant', 'sartre', 'epictetus'],
  experiments: ['p-demon'],
  reading: [
    {
      work: { az: 'Devid Hyum — İnsan idrakı haqqında araşdırma, VIII bölmə', en: 'David Hume — An Enquiry Concerning Human Understanding, section VIII' },
      why: { az: 'Kompatibilizmin klassik və qısa ifadəsi.', en: 'The classic, short statement of compatibilism.' },
    },
    {
      work: { az: 'Robert Keyn — Azad iradəyə müasir giriş', en: 'Robert Kane — A Contemporary Introduction to Free Will' },
      why: { az: 'Bütün mövqelərin ədalətli və aydın icmalı.', en: 'A fair, clear survey of every position.' },
    },
    {
      work: { az: 'Derk Perebum — Azad iradəsiz yaşamaq', en: 'Derk Pereboom — Living Without Free Will' },
      why: { az: 'Azad iradənin yoxluğu ilə necə yaşamaq olar sualına ciddi cavab.', en: 'A serious answer to how one might live without free will.' },
    },
  ],
}
