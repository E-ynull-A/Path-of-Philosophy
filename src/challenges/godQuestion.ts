import type { Challenge } from './types'

export const godQuestion: Challenge = {
  id: 'god',
  question: 'god',
  title: { az: 'Ağıl Tanrı sualına cavab verə bilərmi?', en: 'Can reason answer the question of God?' },
  short: {
    az: 'Cavabın nə olursa olsun: onun ən güclü səbəbi və ən güclü etirazı nədir?',
    en: 'Whatever your answer: what is its strongest reason, and its strongest objection?',
  },
  intro: {
    az: 'Bu çağırış səni heç bir cavaba aparmır. Onun işi sənin cavabının səbəblərini yoxlamaqdır. Hansı mövqeni seçsən, onun ən güclü arqumentini, ən ciddi etirazını və bu etiraza verilən cavabların bədəlini görəcəksən. Mömin, ateist və aqnostik eyni sınaqdan keçir.',
    en: 'This challenge does not lead you to any answer. Its job is to test the reasons for yours. Whichever position you choose, you will see its strongest argument, its most serious objection and the cost of each reply. The believer, the atheist and the agnostic go through the same test.',
  },
  concepts: ['theism', 'atheism', 'agnosticism', 'necessary', 'theodicy'],
  positions: [
    {
      id: 'theism',
      name: { az: 'Tanrı var', en: 'God exists' },
      short: {
        az: 'Hər şeyə qadir, hər şeyi bilən, tam xeyirxah bir Tanrı var (teizm).',
        en: 'An all-powerful, all-knowing, wholly good God exists (theism).',
      },
      argument: {
        godArg: 'contingency',
        notes: [
          {
            az: 'Bütün halları əhatə edən bölgü kimi görünür. Hyum isə şübhə edirdi ki, nəsə ümumiyyətlə zəruri ola bilər: var olduğunu təsəvvür etdiyimiz hər şeyin olmadığını da təsəvvür edə bilərik (“Təbii din haqqında dialoqlar”, IX).',
            en: 'Looks like a division that covers every case. Hume, however, doubted that anything could be necessary: whatever we can conceive as existing, we can also conceive as not existing (Dialogues Concerning Natural Religion, IX).',
          },
          {
            az: 'Adi şeylər üçün geniş qəbul olunur. Arxasında gizli bir prinsip var: hər şeyin izahı var (“kafi səbəb prinsipi”). Leybnis onu açıq deyirdi; tənqidçilər onun hər şeyə aid olduğuna şübhə edir.',
            en: 'Widely accepted for ordinary things. Behind it lies a hidden principle: everything has an explanation (the “principle of sufficient reason”). Leibniz stated it openly; critics doubt that it applies to everything.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Hyum və Rassel: zəncirin hər halqası izah olunubsa, bütöv zəncir üçün əlavə izah lazım deyil — “kainat sadəcə var”. Müdafiəçilər cavab verir: bütöv də mümkün varlıqdır və mümkün bütövün də səbəbi olmalıdır.',
            en: 'This is the most disputed step. Hume and Russell: if each link of the chain is explained, the whole chain needs no further explanation — “the universe is just there”. Defenders reply that the whole is contingent too, and a contingent whole also needs a cause.',
          },
        ],
        contested: 2,
        validity: {
          az: 'Yazıldığı kimi, arqumentə bir gizli müqəddimə lazımdır: ən azı bir mümkün varlıq var. Onu əlavə etsək (açıq-aşkardır — sən özün birisən), arqument etibarlıdır: zəncirin izahı zəncirdən kənardadır, bütün mümkün şeylərdən kənarda olan isə zəruridir. Nəticənin nə demədiyinə də diqqət et: “zəruri varlıq” hələ heç bir dinin Tanrısı deyil — bunun üçün əlavə arqument lazımdır.',
          en: 'As written, the argument needs one hidden premise: at least one contingent thing exists. Add it (it is obvious — you are one) and the argument is valid: the explanation of the chain lies outside it, and whatever lies outside all contingent things is necessary. Notice also what the conclusion does not say: a “necessary being” is not yet the God of any religion — that needs further argument.',
        },
        source: {
          az: 'İbn Sina (XI əsr, “Vacibül-vücud”); Foma Akvinalı; Leybnis (XVIII əsr).',
          en: 'Avicenna (11th c., the “Necessary Existent”); Thomas Aquinas; Leibniz (18th c.).',
        },
      },
      objection: {
        title: { az: 'Səbəbsiz görünən əzab', en: 'Suffering that seems pointless' },
        text: {
          az: 'Uzaq meşədə ildırımdan yanğın çıxır; bir maral balası yanır və günlərlə əzab çəkib ölür. Heç kim görmür, heç kim bundan dərs çıxarmır. Arqumentin uğurlu olsa belə, sənə zəruri bir varlıq verir — amma o, xeyirxahdırmı? Heç bir xeyrə xidmət etmədiyi görünən əzab hər şeyə qadir, hər şeyi bilən və tam xeyirxah Tanrının olmamasına dəlildir.',
          en: 'Lightning starts a fire in a distant forest; a fawn is burned and suffers for days before it dies. No one sees it, no one learns from it. Even if your argument succeeds, it gives you a necessary being — but is that being good? Suffering that seems to serve no good is evidence against an all-powerful, all-knowing, wholly good God.',
        },
        source: {
          az: 'Uilyam Rou, “Şər problemi və ateizmin bəzi növləri” (1979).',
          en: 'William Rowe, “The Problem of Evil and Some Varieties of Atheism” (1979).',
        },
      },
      replies: [
        {
          id: 'sceptical',
          move: 'deny',
          text: {
            az: 'Səbəb görməməyim səbəbin olmadığını göstərmir: məhdud ağıl Tanrının səbəblərini görməyi gözləməməlidir.',
            en: 'Not seeing a reason does not show there is none: a limited mind should not expect to see God’s reasons.',
          },
          explain: {
            az: 'Buna “skeptik teizm” deyilir (Stiven Vikstra, 1984): bir xeyri görmədiyimiz üçün onun olmadığı nəticəsi yalnız onu görəcəyimizi gözləməyə əsas olanda haqlıdır.',
            en: 'This is called “sceptical theism” (Stephen Wykstra, 1984): inferring that a good is absent because we do not see it is justified only if we would expect to see it.',
          },
          cost: {
            az: 'Tanrının səbəblərini görə bilmiriksə, Onun xeyirxah olduğunu necə bilirik? Eyni təvazökarlıq dünyanın nizamından və gözəlliyindən gələn arqumentləri də zəiflədə bilər.',
            en: 'If we cannot see God’s reasons, how can we know God is good? The same humility might weaken arguments from the world’s order and beauty.',
          },
        },
        {
          id: 'soul-making',
          move: 'distinguish',
          text: {
            az: 'Əzab cəsarətin, mərhəmətin və mənəvi yetişmənin mümkün olduğu dünyanın bədəli ola bilər.',
            en: 'Suffering may be the price of a world in which courage, compassion and moral growth are possible.',
          },
          explain: {
            az: 'Con Hikin “ruhun yetişməsi” teodiseyası (“Şər və sevgi Tanrısı”, 1966): çətinliksiz dünyada fəzilətlər yarana bilməzdi.',
            en: 'John Hick’s “soul-making” theodicy (Evil and the God of Love, 1966): in a world without hardship, virtues could not grow.',
          },
          cost: {
            az: 'İnsanlardan milyonlarla il əvvəl heyvanların çəkdiyi əzaba və xarakteri qurmaq əvəzinə dağıdan əzaba tətbiq etmək çətindir.',
            en: 'It is hard to apply to animal suffering over millions of years before humans, or to suffering that destroys character rather than building it.',
          },
        },
        {
          id: 'cumulative',
          move: 'revise',
          text: {
            az: 'Şər Tanrının əleyhinə dəlildir, amma Tanrı lehinə arqument bir arqumentdən ibarət deyil: bütün dəlilləri birlikdə tərəziyə qoymaq lazımdır.',
            en: 'Evil counts against God, but the case for God does not rest on one argument: all the evidence must be weighed together.',
          },
          explain: {
            az: 'Riçard Suinbern (“Tanrının varlığı”, 1979) ehtimallara əsaslanan “məcmu arqument” qurub: kainatın varlığı, nizamı, şüur və dini təcrübə birlikdə.',
            en: 'Richard Swinburne (The Existence of God, 1979) built a “cumulative case” based on probabilities: the existence of the universe, its order, consciousness and religious experience together.',
          },
          cost: {
            az: 'Sübutdan ehtimala keçmisən. Onda dürüst çəkməli və şərin ehtimalı azaltdığını etiraf etməlisən.',
            en: 'You have moved from proof to probability. Then you must weigh honestly and admit that evil lowers the probability.',
          },
        },
      ],
    },
    {
      id: 'atheism',
      name: { az: 'Tanrı yoxdur', en: 'God does not exist' },
      short: {
        az: 'Hər şeyə qadir, hər şeyi bilən, tam xeyirxah Tanrı yoxdur (ateizm).',
        en: 'There is no all-powerful, all-knowing, wholly good God (atheism).',
      },
      argument: {
        godArg: 'evil-evidential',
        kind: 'inductive',
        notes: [
          {
            az: 'Ən çox mübahisə olunan addım budur. Daha böyük xeyrə xidmət etmədiyini haradan bilirik? Skeptik teistlər deyir: belə bir xeyri görməməyimiz zəif dəlildir. Rou cavab verirdi: belə xeyir olsaydı, heç olmasa bəzi hallarda onu görməyi gözləyərdik.',
            en: 'This is the most disputed step. How do we know no greater good is served? Sceptical theists say our not seeing such a good is weak evidence. Rowe replied that if such goods existed, we would expect to see them in at least some cases.',
          },
          {
            az: 'Teistlərin çoxu bunu qəbul edir — daha böyük xeyir olmadıqca. Mübahisə birinci müqəddimə üzərindədir.',
            en: 'Most theists accept this — unless a greater good is at stake. The dispute is over the first premise.',
          },
        ],
        contested: 0,
        validity: {
          az: 'Bu arqument qətiyyət iddia etmir — nəticə “ehtimal” deyir. Ona görə də düzgün sual “etibarlıdırmı?” yox, “güclüdürmü?” sualıdır: müqəddimələr doğrudursa, nəticəni nə qədər dəstəkləyir? Qeyd: Rounun özünün 1979-cu il versiyası deduktivdir, ehtimal mühakiməsi birinci müqəddimənin müdafiəsinə keçirilib; burada “Arqumentlər” səhifəsindəki forma göstərilir.',
          en: 'This argument does not claim certainty — the conclusion says “probably”. So the right question is not “is it valid?” but “is it strong?”: if the premises are true, how much do they support the conclusion? Note: Rowe’s own 1979 version is deductive, with the probabilistic reasoning moved into the defence of the first premise; here it is shown in the form used on the Arguments page.',
        },
        source: {
          az: 'Uilyam Rou (1979) və başqaları.',
          en: 'William Rowe (1979) and others.',
        },
      },
      objection: {
        title: { az: 'İncə tənzimləmə', en: 'Fine-tuning' },
        text: {
          az: 'Fiziklər tapıb ki, təbiətin bəzi sabitləri — məsələn, cazibə qüvvəsinin gücü və ya kosmoloji sabit — həyata imkan verən çox dar aralıqda yerləşir. Bir az fərqli olsaydılar, nə ulduz, nə kimya, nə də müşahidəçi olardı. Teizm belə kainatı gözləyir; ateizmə görə isə bu, heyrətamiz təsadüfdür. Şər Tanrının əleyhinə dəlildirsə, incə tənzimləmə Onun lehinə dəlil deyilmi?',
          en: 'Physicists have found that some constants of nature — such as the strength of gravity or the cosmological constant — fall within a very narrow range that permits life. Were they slightly different, there would be no stars, no chemistry, no observers. Theism expects such a universe; on atheism it looks like a staggering coincidence. If evil is evidence against God, is fine-tuning not evidence for?',
        },
        source: {
          az: 'Fizika üçün: Martin Riz, “Cəmi altı rəqəm” (1999); fəlsəfi arqument: Robin Kollinz (2009), Riçard Suinbern.',
          en: 'For the physics: Martin Rees, Just Six Numbers (1999); the philosophical argument: Robin Collins (2009), Richard Swinburne.',
        },
      },
      replies: [
        {
          id: 'multiverse',
          move: 'distinguish',
          text: {
            az: 'Fərqli sabitləri olan çoxlu kainat varsa, bəziləri həyata imkan verəcək — və biz yalnız onlardan birində ola bilərik.',
            en: 'If there are many universes with different constants, some will allow life — and we could only find ourselves in one of those.',
          },
          explain: {
            az: 'Kosmologiyada çoxkainat fərziyyələri var (məsələn, inflyasiya nəzəriyyəsindən doğan). Onlar mübahisəlidir və birbaşa yoxlanmayıb.',
            en: 'Cosmology has multiverse hypotheses (for example, ones arising from inflationary theory). They are contested and have not been directly tested.',
          },
          cost: {
            az: 'Müşahidə olunmamış fərziyyəyə söykənirsən — teist belə etsəydi, bunu tənqid edərdin. Üstəlik, kainatlar yaradan mexanizmin özü incə tənzimləmə tələb edə bilər.',
            en: 'You rely on an unobserved hypothesis — something you would criticise if a theist did it. And the mechanism that produces universes might itself need fine-tuning.',
          },
        },
        {
          id: 'anthropic',
          move: 'deny',
          text: {
            az: 'Təəccüblü heç nə yoxdur: sabitlər həyata imkan verməsəydi, biz burada bu sualı verməzdik.',
            en: 'There is nothing surprising here: if the constants did not allow life, we would not be here to ask.',
          },
          explain: {
            az: 'Bu, “zəif antropik prinsip”dir (Brendon Karter, 1974).',
            en: 'This is the “weak anthropic principle” (Brandon Carter, 1974).',
          },
          cost: {
            az: 'Con Leslinin güllələmə dəstəsi bənzətməsi (“Kainatlar”, 1989): əlli təcrübəli atıcı sənə atəş açır və hamısı yayınır. “Vurulsaydım, burada təəccüblənməzdim” demək izah ehtiyacını aradan qaldırmır.',
            en: 'John Leslie’s firing-squad analogy (Universes, 1989): fifty trained marksmen fire at you and all miss. “Had they hit me, I would not be here to be surprised” does not remove the need for an explanation.',
          },
        },
        {
          id: 'balance',
          move: 'revise',
          text: {
            az: 'İncə tənzimləmə yaradıcı lehinə müəyyən dəlildir — amma şər və Tanrının gizliliyi əleyhinədir; ümumi tərəzi ateizmə meyillidir.',
            en: 'Fine-tuning is some evidence for a designer — but evil and divine hiddenness count against; on balance the scales tip towards atheism.',
          },
          explain: {
            az: 'Pol Draper (“Ağrı və həzz”, 1989) kimi filosoflar dəlilləri müqayisə edir: hansı fərziyyə bütün faktları daha yaxşı izah edir?',
            en: 'Philosophers such as Paul Draper (“Pain and Pleasure”, 1989) compare the evidence: which hypothesis explains all the facts better?',
          },
          cost: {
            az: 'Ateizmin ehtimal tərəzisindən asılı olur və hər iki tərəfdə dəlil olduğunu etiraf edirsən. Bu, dürüst, amma qeyri-müəyyən mövqedir.',
            en: 'Your atheism now depends on a balance of probabilities, and you admit there is evidence on both sides. That is an honest but uncertain position.',
          },
        },
      ],
    },
    {
      id: 'agnosticism',
      name: { az: 'Bilmirəm — qərarı təxirə salıram', en: 'I don’t know — I suspend judgment' },
      short: {
        az: 'Dəlillər Tanrının varlığını nə sübut, nə də təkzib edir; ona görə hökmü təxirə salmaq lazımdır (aqnostisizm).',
        en: 'The evidence neither proves nor disproves God’s existence, so judgment should be suspended (agnosticism).',
      },
      argument: {
        premises: [
          {
            az: 'Bir şeyə yalnız dəlillərin dəstəklədiyi qədər inanmaq doğrudur.',
            en: 'It is right to believe something only to the degree that the evidence supports it.',
          },
          {
            az: 'Tanrının varlığı lehinə və əleyhinə dəlillər təxminən bərabərdir (və ya kifayət deyil).',
            en: 'The evidence for and against God’s existence is roughly balanced (or insufficient).',
          },
        ],
        conclusion: {
          az: 'Deməli, Tanrının varlığı barədə hökmü təxirə salmaq lazımdır.',
          en: 'Therefore, one should suspend judgment about whether God exists.',
        },
        notes: [
          {
            az: 'Ən çox mübahisə olunan addım budur. V. K. Klifford (1877) bunu sərt şəkildə deyirdi: kifayət qədər dəlil olmadan nəyəsə inanmaq hər zaman və hər kəs üçün yanlışdır. Uilyam Ceyms (1896) etiraz etdi: bəzi seçimlərdə dəlil gözləmək özü də seçimdir. Alvin Plantinqa isə deyir ki, bəzi inanclar — yaddaşa, başqa zehinlərə, bəlkə Tanrıya — arqumentsiz də rasional ola bilər.',
            en: 'This is the most disputed step. W. K. Clifford (1877) put it starkly: it is always wrong, for anyone, to believe anything on insufficient evidence. William James (1896) objected that in some choices waiting for evidence is itself a choice. Alvin Plantinga argues that some beliefs — in memory, in other minds, perhaps in God — can be rational without argument.',
          },
          {
            az: 'Teistlər də, ateistlər də bunu rədd edir — hər biri dəlillərin öz tərəfinə meylli olduğunu düşünür. Aqnostik arqumentlərin niyə bir-birini tarazladığını izah etməlidir.',
            en: 'Theists and atheists both reject this — each thinks the evidence leans their way. The agnostic must explain why the arguments cancel out.',
          },
        ],
        contested: 0,
        validity: {
          az: 'Etibarlıdır: inanc dəlilə uyğun olmalıdırsa və dəlil tarazdırsa, nə inanmaq, nə də inkar etmək haqlıdır. Diqqət et: bu arqument Tanrı haqqında heç nə demir — o, inanc etikası haqqındadır.',
          en: 'Valid: if belief should match the evidence and the evidence is balanced, neither belief nor disbelief is justified. Notice that this argument says nothing about God — it is about the ethics of belief.',
        },
        source: {
          az: '“Aqnostik” sözünü T. H. Haksli (1869) işlədib; birinci müqəddimə V. K. Kliffordun “İnancın etikası” (1877) prinsipinə söykənir.',
          en: 'T. H. Huxley coined the word “agnostic” (1869); the first premise draws on W. K. Clifford’s “The Ethics of Belief” (1877).',
        },
      },
      objection: {
        title: { az: 'İnanmaq iradəsi', en: 'The will to believe' },
        text: {
          az: 'Uilyam Ceyms Klifforda cavab verdi: bəzi seçimlər “canlı, məcburi və taleyüklü”dür — seçməmək mümkün deyil və risk böyükdür. Tanrı sualı belədirmi? Hökmü təxirə salsan, praktikada Tanrı yoxmuş kimi yaşayırsan: dua etmirsən, ümid bəsləmirsən, bağlanmırsan. Seçməmək də seçimdir — həqiqəti qaçırmaq riski ilə. (Ceyms Paskalın mərcindən uzaq durur, amma onun başlanğıc nöqtəsini bölüşür.)',
          en: 'William James answered Clifford: some choices are “live, forced and momentous” — you cannot avoid choosing, and the stakes are high. Is the question of God like that? If you suspend judgment, in practice you live as if there were no God: you do not pray, do not hope, do not commit. Not choosing is also a choice — with its own risk of missing the truth. (James distances himself from Pascal’s wager, but shares its starting point.)',
        },
        source: {
          az: 'Uilyam Ceyms, “İnanmaq iradəsi” (1896).',
          en: 'William James, “The Will to Believe” (1896).',
        },
      },
      replies: [
        {
          id: 'not-forced',
          move: 'deny',
          text: {
            az: 'Seçim məcburi deyil: inanmadan da açıq qala, axtara, hətta ümidlə dua edə bilərəm.',
            en: 'The choice is not forced: I can stay open, keep searching, even pray in hope, without believing.',
          },
          explain: {
            az: 'İnsan bir fərziyyəyə inanmadan da ona görə hərəkət edə bilər. Bəzi aqnostiklər dini praktikanı ümidlə davam etdirir.',
            en: 'One can act on a hypothesis without believing it. Some agnostics keep up religious practice in hope.',
          },
          cost: {
            az: 'Bir cavab doğruymuş kimi yaşayırsansa, aqnostisizmin yalnız nəzəri deyilmi?',
            en: 'If you live as if one answer were true, is your agnosticism merely theoretical?',
          },
        },
        {
          id: 'error',
          move: 'distinguish',
          text: {
            az: 'Həqiqəti qaçırmaq riski səhvə inanmaq riskindən yaxşıdır.',
            en: 'Better to risk missing a truth than to risk believing an error.',
          },
          explain: {
            az: 'Bu, Kliffordun prioritetidir: əvvəlcə səhvdən qaçmaq. Ceyms deyirdi ki, bu da ağlın qaydası yox, xasiyyət məsələsidir.',
            en: 'This is Clifford’s priority: avoid error first. James said this too is a matter of temperament, not a rule of reason.',
          },
          cost: {
            az: 'Ceymsin nöqtəsi: səhvdən qaçmağı həqiqəti qazanmaqdan üstün tutmaq özü də neytral olmayan, ehtirasa əsaslanan seçimdir.',
            en: 'James’s point: preferring to avoid error over gaining truth is itself a passional choice, not a neutral one.',
          },
        },
        {
          id: 'commit',
          move: 'revise',
          text: {
            az: 'Bilik baxımından aqnostikəm, amma praktikada bir yol seçirəm — ümidlə (və ya şübhə ilə).',
            en: 'I am agnostic about knowledge, but in practice I commit to a path — in hope (or in doubt).',
          },
          explain: {
            az: 'Bilmək və inanmaq fərqli şeylərdir: “aqnostik teist” və ya “aqnostik ateist” olmaq mümkündür. Kyerkeqorun “sıçrayış” ideyası və fideizm bu yolun dini formasıdır.',
            en: 'Knowing and believing are different: one can be an “agnostic theist” or an “agnostic atheist”. Kierkegaard’s idea of the “leap” and fideism are the religious form of this path.',
          },
          cost: {
            az: 'Mövqeyin sübutsuz bir bağlılığa çevrilir — onu içindəki dəlil tələb edən səsə qarşı müdafiə etməyə hazır olmalısan.',
            en: 'Your position becomes a commitment without proof — one you must be ready to defend against the part of you that demands evidence.',
          },
        },
      ],
    },
  ],
  twist: {
    title: { az: 'Fikrini nə dəyişərdi?', en: 'What would change your mind?' },
    text: {
      az: 'Filosoflar bəzən soruşur: fikrini nəyin dəyişəcəyini deyə bilmirsənsə, inancın ümumiyyətlə səbəblərə həssasdırmı? Bu sual Entoni Flunun 1950-ci ildəki “Teologiya və təkzib” müzakirəsini xatırladır — amma o, hər tərəfə eyni dərəcədə aiddir: möminə, ateistə və aqnostikə.',
      en: 'Philosophers sometimes ask: if you cannot say what would change your mind, is your belief responsive to reasons at all? The question echoes Antony Flew’s 1950 debate “Theology and Falsification” — but it applies equally to every side: the believer, the atheist and the agnostic.',
    },
    question: {
      az: 'Fikrini ən çox nə dəyişə bilərdi?',
      en: 'What would be most likely to change your mind?',
    },
    options: [
      {
        id: 'experience',
        text: { az: 'Güclü şəxsi təcrübə.', en: 'A powerful personal experience.' },
        note: {
          az: 'Təcrübə onu yaşayan üçün dəlildir (Suinbernin “etibar prinsipi”), amma başqaları onu yoxlaya bilmir və fərqli ənənələrdə insanlar fərqli istiqamətləri göstərən təcrübələrdən danışır.',
          en: 'An experience is evidence for the person who has it (Swinburne’s “principle of credulity”), but others cannot check it, and people in different traditions report experiences that point in different directions.',
        },
      },
      {
        id: 'argument',
        text: { az: 'Cavab verə bilmədiyim yeni arqument.', en: 'A new argument I could not answer.' },
        note: {
          az: 'Filosoflar nadir hallarda bir arqumentə görə fikir dəyişir. Amma heç bir arqumentin toxuna bilmədiyi inanc nəticədən çox bağlılığa yaxındır — bu, haqlı ola bilər (fideizm belə deyir), amma hansına sahib olduğunu bilmək yaxşıdır.',
          en: 'Philosophers rarely change their minds because of a single argument. But a belief no argument could touch is closer to a commitment than a conclusion — that can be reasonable (fideism says so), but it is good to know which one you hold.',
        },
      },
      {
        id: 'nothing',
        text: { az: 'Heç nə — mövqeyim dəlildən asılı deyil.', en: 'Nothing — my view does not depend on evidence.' },
        note: {
          az: 'Bu, dürüst cavabdır və bəzi ənənələr onu müdafiə edir (məsələn, Kyerkeqorun fideizmi). Onda sual “sübut olunubmu?” yox, “bu bağlılıq məndən nə tələb edir və onu bölüşməyənlərə necə yanaşıram?” olur.',
          en: 'That is an honest answer, and some traditions defend it (Kierkegaard’s fideism, for example). Then the question is not “is it proven?” but “what does this commitment ask of me, and how do I treat those who do not share it?”',
        },
      },
    ],
    source: {
      az: 'Entoni Flu, “Teologiya və təkzib” (1950).',
      en: 'Antony Flew, “Theology and Falsification” (1950).',
    },
  },
  openQuestion: {
    az: 'Tanrı haqqında yanıldığını öyrənsəydin — hansı istiqamətdə olursa olsun — həyatında nə dəyişərdi, nə eyni qalardı?',
    en: 'If you learned you were wrong about God — whichever way — what in your life would change, and what would stay the same?',
  },
  people: ['avicenna', 'aquinas', 'ghazali', 'pascal', 'kierkegaard', 'hume'],
  experiments: [],
  godArgs: ['contingency', 'evil-evidential', 'design', 'pascal', 'hiddenness'],
  reading: [
    {
      work: { az: 'Bertran Rassel və Frederik Koplston — Tanrının varlığı haqqında BBC debatı (1948)', en: 'Bertrand Russell and Frederick Copleston — the BBC debate on the existence of God (1948)' },
      why: { az: 'Zəruri varlıq arqumenti ətrafında klassik, ədalətli mübahisə.', en: 'A classic, fair-minded debate over the argument from contingency.' },
    },
    {
      work: { az: 'Qəzali — Zəlalətdən xilas (əl-Münqiz min əd-dəlal)', en: 'Al-Ghazali — Deliverance from Error (al-Munqidh min al-Dalal)' },
      why: { az: 'Şübhə və yəqinlik haqqında avtobioqrafik hekayə.', en: 'An autobiographical account of doubt and certainty.' },
    },
    {
      work: { az: 'Uilyam Rou — Din fəlsəfəsinə giriş', en: 'William Rowe — Philosophy of Religion: An Introduction' },
      why: { az: 'Bütün əsas arqumentlərin aydın və balanslı təqdimatı.', en: 'A clear, balanced presentation of all the main arguments.' },
    },
  ],
}
