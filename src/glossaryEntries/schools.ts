import { IEP, SEP, type GlossEntry } from './types'

/* Schools, the self and method: stoicism, existentialism, the absurd, Buddhism, dāna, Zen, anattā, personal identity, thought experiment. */

export const schools: Record<string, GlossEntry> = {
  stoicism: {
    category: 'ancient',
    detail: [
      {
        az: 'Stoiklərə görə yeganə həqiqi yaxşılıq fəzilətdir: müdriklik, ədalət, cəsarət və mötədillik. Sərvət, sağlamlıq, şöhrət “laqeyd” şeylərdir — üstün tutula bilər, amma xoşbəxtlik onlardan asılı deyil.',
        en: 'For the Stoics the only true good is virtue: wisdom, justice, courage and temperance. Wealth, health and fame are “indifferents” — they can be preferred, but happiness does not depend on them.',
      },
      {
        az: 'Məşhur ayrım Epiktetdəndir: bəzi şeylər bizdən asılıdır (mühakimələrimiz, niyyətimiz), bəziləri yox (bədən, başqalarının fikri, hadisələr). Narahatlığı hadisələrin özü yox, onlar haqqındakı mühakimələrimiz yaradır — ona görə də iş mühakiməni düzəltməkdir.',
        en: 'A famous distinction comes from Epictetus: some things are up to us (our judgements, our intentions), others are not (our body, others’ opinions, events). What disturbs us is not events themselves but our judgements about them — so the work is to correct the judgement.',
      },
    ],
    example: {
      az: 'Qatarın gecikdi. Qatarın gecikməsi səndən asılı deyil; ona necə reaksiya verməyin isə səndəndir. Stoik əsəbiləşmək əvəzinə vaxtı necə istifadə edəcəyini düşünür.',
      en: 'Your train is late. The delay is not up to you; how you respond to it is. A Stoic, instead of fuming, thinks about how to use the time.',
    },
    history: [
      {
        az: 'Məktəbi təxminən e.ə. 300-cü ildə Afinada Kitionlu Zenon qurdu; ad dərslərin keçirildiyi “Stoa Poikile” (Rəngli Eyvan) ilə bağlıdır. Roma dövründə Seneka, Epiktet və imperator Mark Avreli onun ən çox oxunan müəllifləri oldu.',
        en: 'Zeno of Citium founded the school in Athens around 300 BCE; the name comes from the Stoa Poikile (Painted Porch) where it met. In the Roman period Seneca, Epictetus and the emperor Marcus Aurelius became its most widely read authors.',
      },
    ],
    significance: {
      az: 'Stoisizm həm qədim etikaya, həm də xristian düşüncəsinə təsir edib; bu gün də emosiyaları idarə etmək və dözümlülük haqqında praktiki fəlsəfə kimi oxunur.',
      en: 'Stoicism influenced both ancient ethics and Christian thought; today it is still read as a practical philosophy of managing emotions and resilience.',
    },
    distinctions: [
      { term: { az: '“Stoik” sözü gündəlik dildə', en: '“Stoic” in everyday speech' }, text: { az: 'hiss göstərməmək mənasındadır; stoiklər isə hissləri yox, yanlış mühakimədən doğan ehtirasları aradan qaldırmaq istəyirdi.', en: 'means showing no feeling; the Stoics wanted to remove not feelings but passions born of false judgement.' } },
      { term: { az: 'Epikürçülük', en: 'Epicureanism' }, text: { az: 'xoşbəxtliyi ağrısız, sakit həzzdə görürdü; stoiklər isə fəzilətdə.', en: 'saw happiness in calm, painless pleasure; the Stoics in virtue.' } },
    ],
    related: ['virtue', 'eudaimonia', 'determinism'],
    people: ['seneca', 'epictetus', 'marcus'],
    sources: [SEP('Stoicism', 'stoicism'), IEP('Stoic Ethics', 'stoiceth')],
  },

  existentialism: {
    category: 'existentialism',
    detail: [
      {
        az: 'Ekzistensializm insanın konkret varlığından — seçimlərindən, narahatlığından, ölümlülüyündən — başlayır. Sartrın məşhur düsturu: “varlıq mahiyyətdən əvvəl gəlir”. Yəni insan əvvəlcə var olur, sonra öz hərəkətləri ilə kim olduğunu müəyyənləşdirir.',
        en: 'Existentialism starts from a person’s concrete existence — their choices, anxiety and mortality. Sartre’s well-known formula: “existence precedes essence”. A person first exists, then defines who they are by their actions.',
      },
      {
        az: 'Bundan iki şey çıxır: radikal azadlıq və tam məsuliyyət. Bəhanə yoxdur — “təbiətim belədir” demək azadlıqdan qaçmaqdır; Sartr bunu “pis niyyət” (mauvaise foi) adlandırırdı.',
        en: 'Two things follow: radical freedom and full responsibility. There are no excuses — saying “that’s just my nature” is a flight from freedom; Sartre called this “bad faith” (mauvaise foi).',
      },
    ],
    example: {
      az: 'Kimsə “ailəm istədiyi üçün bu ixtisası seçməli oldum” deyir. Ekzistensialist cavab verir: ailənin istəyi bir faktdır, amma ona tabe olmaq da sənin seçimindir.',
      en: 'Someone says, “I had to choose this degree because my family wanted it.” The existentialist replies: your family’s wish is a fact, but going along with it is still your choice.',
    },
    history: [
      {
        az: 'Kyerkeqor (XIX əsr) və Nitsşe sələf hesab olunur. Termin 1940-cı illərdə Fransada yayıldı; Sartrın “Ekzistensializm humanizmdir” (1945) mühazirəsi geniş oxundu. Simona de Bovuar bu baxışı qadının vəziyyətinə tətbiq etdi. Kamyu tez-tez bu cərəyana aid edilsə də, özü bu adı qəbul etmirdi.',
        en: 'Kierkegaard (19th century) and Nietzsche are seen as forerunners. The term spread in France in the 1940s; Sartre’s lecture “Existentialism Is a Humanism” (1945) was widely read. Simone de Beauvoir applied the view to the situation of women. Camus, though often grouped with the movement, rejected the label.',
      },
    ],
    significance: {
      az: 'Fəlsəfəni şəxsi həyatın suallarına — məna, seçim, səmimiyyət — yaxınlaşdırdı; ədəbiyyata, psixoterapiyaya və teatra güclü təsir etdi.',
      en: 'It brought philosophy close to the questions of personal life — meaning, choice, authenticity — and strongly influenced literature, psychotherapy and theatre.',
    },
    distinctions: [
      { term: { az: 'Nihilizm', en: 'Nihilism' }, text: { az: 'heç bir dəyərin olmadığını deyir; ekzistensializm isə dəyərlərin hazır verilmədiyini, seçimlə yaradıldığını deyir.', en: 'says there are no values; existentialism says values are not given ready-made but created by choice.' } },
    ],
    related: ['absurd', 'free-will', 'fideism'],
    people: ['sartre', 'beauvoir', 'kierkegaard', 'nietzsche', 'camus'],
    sources: [SEP('Existentialism', 'existentialism'), IEP('Existentialism', 'existent')],
  },

  absurd: {
    category: 'existentialism',
    detail: [
      {
        az: 'Kamyuya görə absurd nə insanda, nə də dünyadadır — onların qarşılaşmasındadır: insan aydınlıq və məna tələb edir, dünya isə səssiz qalır. Absurd bu uyğunsuzluğun özüdür.',
        en: 'For Camus the absurd is neither in us nor in the world but in their encounter: we demand clarity and meaning, and the world stays silent. The absurd is this mismatch itself.',
      },
      {
        az: 'Kamyu üç cavabı müzakirə edir: həyatdan imtina, ümidə və ya inanca “sıçrayış” (o bunu “fəlsəfi intihar” adlandırır) və üsyan — absurdu bilə-bilə, ondan qaçmadan yaşamaq. O, üçüncüsünü seçir: azadlıq, ehtiras və üsyanla dolu həyat.',
        en: 'Camus discusses three responses: giving up on life, a “leap” into hope or faith (which he calls “philosophical suicide”), and revolt — living with full awareness of the absurd without escaping it. He chooses the third: a life of freedom, passion and revolt.',
      },
    ],
    example: {
      az: 'İnsan illərlə hər gün eyni işə gedir və bir səhər birdən soruşur: “Bütün bunlar nə üçündür?” Kamyuya görə absurd hissi çox vaxt belə adi bir anda doğur.',
      en: 'Someone goes to the same job every day for years and one morning suddenly asks, “What is all this for?” For Camus the feeling of the absurd is often born in just such an ordinary moment.',
    },
    history: [
      {
        az: 'Anlayış ən aydın şəkildə Kamyunun “Sizif haqqında mif” (1942) esse kitabında işlənib. Kitab tanrıların cəzası ilə daşı əbədi olaraq dağa qaldıran Sizifin obrazı ilə bitir və Kamyu oxucunu Sizifi xoşbəxt təsəvvür etməyə çağırır. Mövzu “Yad” romanında və “Üsyankar insan” (1951) əsərində davam edir.',
        en: 'The idea is worked out most clearly in Camus’s essay The Myth of Sisyphus (1942). The book ends with Sisyphus, condemned by the gods to roll a rock up a hill forever, and Camus invites the reader to imagine him happy. The theme continues in the novel The Stranger and in The Rebel (1951).',
      },
    ],
    significance: {
      az: 'Mənasızlıq qorxusuna ümidsizlik olmadan cavab vermə cəhdidir; həyatın dəyərini hazır cavablara bağlamadan müdafiə edir.',
      en: 'It is an attempt to answer the fear of meaninglessness without despair, defending life’s worth without tying it to ready-made answers.',
    },
    distinctions: [
      { term: { az: 'Nihilizm', en: 'Nihilism' }, text: { az: 'mənanın olmamasından hər şeyin eyni olduğu nəticəsini çıxarır; Kamyu isə buradan üsyan və azadlıq çıxarır.', en: 'concludes from the lack of meaning that nothing matters; Camus draws revolt and freedom from it instead.' } },
      { term: { az: 'Ekzistensializm', en: 'Existentialism' }, text: { az: 'mənanın seçimlə yaradıldığını deyir; Kamyu isə mənanın yoxluğu ilə yaşamağı vurğulayır.', en: 'says meaning is created by choice; Camus stresses living with its absence.' } },
    ],
    related: ['existentialism', 'fideism'],
    people: ['camus'],
    sources: [SEP('Albert Camus', 'camus'), IEP('Camus, Albert', 'camus')],
  },

  buddhism: {
    category: 'eastern',
    detail: [
      {
        az: 'Buddizmin əsası “dörd nəcib həqiqət”dir: həyatda əziyyət (dukkha) var; onun səbəbi yapışmaq və istəkdir; əziyyətin sonu mümkündür (nirvana); ona aparan yol “səkkiz qatlı yol”dur — düzgün görüş, niyyət, söz, əməl, yaşayış, səy, diqqət və konsentrasiya.',
        en: 'Buddhism rests on the “four noble truths”: there is suffering (dukkha) in life; its cause is craving and clinging; an end to suffering is possible (nirvana); and the path to it is the “eightfold path” — right view, intention, speech, action, livelihood, effort, mindfulness and concentration.',
      },
      {
        az: 'Buddizm həm də fəlsəfi təlimdir: hər şeyin keçici olduğunu (anicca) və sabit “mən”in olmadığını (anatta) öyrədir. Əsas ənənələri Teravada (Cənub-Şərqi Asiya) və Mahayanadır (Şərqi Asiya, Tibet); Zen Mahayananın bir qoludur.',
        en: 'Buddhism is also a philosophical teaching: it holds that everything is impermanent (anicca) and that there is no fixed “self” (anatta). Its main traditions are Theravada (South-East Asia) and Mahayana (East Asia, Tibet); Zen is a branch of Mahayana.',
      },
    ],
    example: {
      az: 'Kimsə tənqidi uzun müddət unuda bilmir və hər dəfə yada düşəndə əzab çəkir. Buddist baxışa görə əzabı sözlərin özündən çox, onlardan yapışmağımız yaradır.',
      en: 'Someone can’t let go of a criticism and suffers each time they remember it. On the Buddhist view the suffering comes less from the words themselves than from our clinging to them.',
    },
    history: [
      {
        az: 'Siddhartha Qautama — Budda (“oyanmış”) — Şimali Hindistanda e.ə. V əsr ətrafında yaşayıb (dəqiq tarixlər mübahisəlidir). Buddizm sonralar Şri-Lankaya, Cənub-Şərqi Asiyaya, Çinə, Koreyaya, Yaponiyaya və Tibetə yayıldı.',
        en: 'Siddhartha Gautama — the Buddha (“the awakened one”) — lived in northern India around the 5th century BCE (exact dates are disputed). Buddhism later spread to Sri Lanka, South-East Asia, China, Korea, Japan and Tibet.',
      },
    ],
    significance: {
      az: 'Əziyyət, mənlik və zehin haqqında Qərbdən fərqli, amma müqayisəyə açıq bir fəlsəfi sistem təklif edir; müasir zehin fəlsəfəsi və psixologiya ilə dialoqdadır.',
      en: 'It offers a philosophical system about suffering, self and mind that differs from Western ones yet invites comparison; it is in dialogue with modern philosophy of mind and psychology.',
    },
    distinctions: [
      { term: { az: 'Teizm', en: 'Theism' }, text: { az: 'yaradıcı şəxsi Tanrıya əsaslanır; buddizmin mərkəzində belə Tanrı yoxdur.', en: 'rests on a personal creator God; no such God is at the centre of Buddhism.' } },
      { term: { az: 'Stoisizm', en: 'Stoicism' }, text: { az: 'də əziyyəti mühakimə ilə əlaqələndirir, amma sabit rasional mənlik qəbul edir.', en: 'also links suffering to judgement, but accepts a stable rational self.' } },
    ],
    related: ['anatta', 'dana', 'zen', 'stoicism'],
    people: ['buddha'],
    sources: [SEP('Buddha', 'buddha'), IEP('Buddha', 'buddha')],
  },

  dana: {
    category: 'eastern',
    detail: [
      {
        az: 'Dana (pali və sanskrit dillərində “vermə”) buddizmdə əsas əməllərdən biridir: maddi şeyləri, vaxtı, bilgini, hətta təhlükəsizliyi və qorxusuzluğu başqası ilə bölüşmək. Mahayana ənənəsində altı “kamillikdən” (paramita) birincisidir.',
        en: 'Dāna (Pali and Sanskrit for “giving”) is one of the basic practices of Buddhism: sharing material things, time, knowledge, even safety and freedom from fear. In the Mahayana tradition it is the first of the six “perfections” (pāramitā).',
      },
      {
        az: 'Danada vacib olan hədiyyənin böyüklüyü yox, niyyətin təmizliyidir: qarşılıq, tərif və ya mükafat gözləmədən vermək. Bu, verənin özündəki yapışma meylini də zəiflədir.',
        en: 'What matters in dāna is not the size of the gift but the purity of intention: giving without expecting return, praise or reward. This also weakens the giver’s own tendency to cling.',
      },
    ],
    example: {
      az: 'Kimsə adını demədən kitabxanaya kitab bağışlayır. Danaya görə bu vermənin dəyəri onun gizli və təmənnasız olmasındadır.',
      en: 'Someone donates books to a library without giving their name. On the idea of dāna, the gift’s worth lies in its being quiet and selfless.',
    },
    history: [
      {
        az: 'Erkən buddist mətnlərində dana laiklərin rahiblərə yemək və paltar verməsi ilə sıx bağlıdır; sonrakı Mahayana ədəbiyyatında bodhisattva yolunun əsas fəzilətinə çevrilir.',
        en: 'In early Buddhist texts dāna is closely tied to lay people giving food and robes to monks; in later Mahayana literature it becomes a central virtue of the bodhisattva path.',
      },
    ],
    significance: {
      az: 'Səxavəti yalnız başqasına kömək kimi yox, verənin özünü dəyişən təcrübə kimi görür.',
      en: 'It sees generosity not only as helping others but as a practice that changes the giver.',
    },
    distinctions: [
      { term: { az: 'Xeyriyyə', en: 'Charity' }, text: { az: 'çox vaxt nəticəyə — kömək olunan insana — baxır; dana həm də verənin niyyətinə və yapışmadan azad olmasına baxır.', en: 'often looks at the result — the person helped; dāna also looks at the giver’s intention and freedom from clinging.' } },
    ],
    related: ['buddhism', 'anatta', 'virtue'],
    people: ['buddha'],
    sources: [SEP('Ethics in Indian Buddhism', 'ethics-indian-buddhism')],
  },

  zen: {
    category: 'eastern',
    detail: [
      {
        az: 'Zen (çincə Çan, sanskritcə dhyana — “meditasiya” sözündən) oyanışın uzun nəzəri öyrənmə ilə yox, birbaşa təcrübə ilə gəldiyini vurğulayır. Əsas təcrübə oturaraq meditasiyadır (zazen).',
        en: 'Zen (Chinese Chan, from Sanskrit dhyāna — “meditation”) stresses that awakening comes through direct experience rather than long theoretical study. Its central practice is seated meditation (zazen).',
      },
      {
        az: 'Rinzai məktəbi kōan — məntiqlə həll olunmayan qısa suallar və ya hekayələr — istifadə edir ki, adi düşüncə vərdişləri qırılsın. Sōtō məktəbi isə “sadəcə oturmağı” vurğulayır. Hər ikisində gündəlik iş — çay hazırlamaq, təmizlik — də təcrübənin bir hissəsidir.',
        en: 'The Rinzai school uses kōans — short questions or stories that logic cannot solve — to break habits of ordinary thinking. The Sōtō school stresses “just sitting”. In both, everyday work — making tea, cleaning — is part of practice.',
      },
    ],
    example: {
      az: 'Qab yuyarkən fikrin başqa yerdədir. Zen yanaşması deyir: qab yuyanda sadəcə qab yu — suyu, istini, hərəkəti tam fərq et.',
      en: 'While washing dishes your mind is elsewhere. The Zen approach says: when washing dishes, just wash dishes — fully notice the water, the warmth, the movement.',
    },
    history: [
      {
        az: 'Çan buddizmi Çində eramızın VI–VIII əsrlərində formalaşdı. Yaponiyaya XII–XIII əsrlərdə keçdi: Eysai Rinzai, Doqen isə Sōtō ənənəsini yaydı. XX əsrdə Qərbdə geniş tanındı.',
        en: 'Chan Buddhism took shape in China between the 6th and 8th centuries CE. It reached Japan in the 12th–13th centuries: Eisai spread the Rinzai tradition and Dōgen the Sōtō. It became widely known in the West in the 20th century.',
      },
    ],
    significance: {
      az: 'Bilikdə təcrübənin və diqqətin rolunu vurğulayır; Yapon estetikasına — çay mərasiminə, bağ sənətinə — dərin təsir edib.',
      en: 'It stresses the role of experience and attention in knowing; it deeply influenced Japanese aesthetics — the tea ceremony, garden art.',
    },
    distinctions: [
      { term: { az: 'Rahatlama texnikası', en: 'A relaxation technique' }, text: { az: 'məqsədi stresi azaltmaqdır; zen meditasiyası isə dini-fəlsəfi oyanış yoludur.', en: 'aims to reduce stress; Zen meditation is a religious-philosophical path to awakening.' } },
    ],
    related: ['buddhism', 'anatta'],
    people: ['buddha'],
    sources: [SEP('Japanese Zen Buddhist Philosophy', 'japanese-zen')],
  },

  anatta: {
    category: 'eastern',
    detail: [
      {
        az: 'Anatta (sanskritcə anatman — “mənsizlik”) təliminə görə insanda dəyişməyən, müstəqil “mən” və ya ruh yoxdur. İnsan beş daim dəyişən “yığın”dan (skandha) ibarətdir: bədən, hiss, qavrayış, zehni meyllər və şüur.',
        en: 'The doctrine of anattā (Sanskrit anātman — “no-self”) holds that there is no unchanging, independent “self” or soul in a person. A person consists of five constantly changing “aggregates” (skandhas): body, feeling, perception, mental formations and consciousness.',
      },
      {
        az: 'Bu, insanın olmadığını demir; “mən” sözünün dəyişən proseslərə verilən rahat bir ad olduğunu deyir. Buddizmə görə sabit mənliyə yapışmaq əziyyətin əsas səbəblərindən biridir.',
        en: 'This does not say persons don’t exist; it says “I” is a convenient name for changing processes. On the Buddhist view clinging to a fixed self is one of the main causes of suffering.',
      },
    ],
    example: {
      az: '“Milindanın sualları” mətnində rahib Nagasena arabanı nümunə gətirir: təkər, ox, gövdə ayrı-ayrılıqda araba deyil, amma birlikdə “araba” adlanır. İnsan da belədir.',
      en: 'In The Questions of King Milinda the monk Nāgasena uses a chariot: the wheels, axle and body are not the chariot one by one, but together they are called “chariot”. So too with a person.',
    },
    history: [
      {
        az: 'Təlim erkən buddist mətnlərindədir və buddizmi o dövrün ruhun (atman) əbədiliyini qəbul edən hind fəlsəfələrindən ayırır. Sonrakı buddist məktəbləri onu müxtəlif cür şərh etdilər.',
        en: 'The teaching appears in early Buddhist texts and sets Buddhism apart from the Indian philosophies of its time that accepted an eternal self (ātman). Later Buddhist schools interpreted it in different ways.',
      },
    ],
    significance: {
      az: 'Mənlik haqqında Qərb fəlsəfəsindəki “dəstə nəzəriyyəsi” (Hyum) və müasir şəxsiyyət eyniliyi müzakirələri ilə tez-tez müqayisə olunur.',
      en: 'It is often compared with the “bundle theory” of the self in Western philosophy (Hume) and with modern debates on personal identity.',
    },
    distinctions: [
      { term: { az: 'Nihilizm', en: 'Nihilism' }, text: { az: 'heç nəyin olmadığını deyə bilər; anatta isə yalnız sabit mənliyin olmadığını deyir — proseslər realdır.', en: 'may say nothing exists; anattā says only that there is no fixed self — the processes are real.' } },
    ],
    related: ['buddhism', 'identity', 'zen'],
    people: ['buddha', 'hume'],
    sources: [SEP('Mind in Indian Buddhist Philosophy', 'mind-indian-buddhism')],
  },

  identity: {
    category: 'self',
    detail: [
      {
        az: 'Problem budur: bir şey dəyişəndə nə zaman “eyni” qalır? Uşaqlıq şəklindəki uşaq ilə bu günkü sən eyni insansınızmı — bədəninin hüceyrələri, fikirlərin, xatirələrin dəyişsə də?',
        en: 'The problem: when does something that changes remain “the same”? Are the child in your childhood photo and you today the same person — though your cells, opinions and memories have changed?',
      },
      {
        az: 'Əsas cavablar: psixoloji davamlılıq (xatirə və xarakter zənciri), bədən və ya beyin davamlılığı, ruh, və “dəstə” baxışı — mənin sabit bir nüvəsi yoxdur. Derek Parfit isə iddia etdi ki, əsas olan eynilik deyil, psixoloji bağlılıqdır.',
        en: 'The main answers: psychological continuity (a chain of memory and character), bodily or brain continuity, the soul, and the “bundle” view — there is no fixed core self. Derek Parfit argued that what matters is not identity but psychological connectedness.',
      },
    ],
    example: {
      az: 'Teseyin gəmisi: köhnə taxtaları bir-bir yenisi ilə əvəz edirlər. Sonda bütün taxtalar yenidir. Bu, hələ də Teseyin gəmisidirmi? Bəs köhnə taxtalardan yenidən gəmi düzəltsək?',
      en: 'The ship of Theseus: its old planks are replaced one by one. In the end every plank is new. Is it still Theseus’s ship? And what if we build a ship from the old planks?',
    },
    history: [
      {
        az: 'Teseyin gəmisi Plutarxda qeyd olunur. Lokk “İnsan idrakı haqqında təcrübə”nin ikinci nəşrində (1694) şəxsiyyəti şüur və yaddaşla əlaqələndirdi; Hyum mənliyi qavrayışlar dəstəsi kimi təsvir etdi. Parfitin “Səbəblər və şəxslər” (1984) kitabı müasir müzakirənin əsas mənbələrindəndir.',
        en: 'The ship of Theseus appears in Plutarch. Locke, in the second edition of his Essay Concerning Human Understanding (1694), tied personal identity to consciousness and memory; Hume described the self as a bundle of perceptions. Parfit’s Reasons and Persons (1984) is a key source for the modern debate.',
      },
    ],
    significance: {
      az: 'Məsuliyyət (dünən səhv edən bu gün cavabdehdirmi?), vəd, yaddaş itkisi və ölüm haqqında suallarla birbaşa bağlıdır.',
      en: 'It bears directly on questions of responsibility (is today’s you answerable for yesterday’s mistake?), promises, memory loss and death.',
    },
    distinctions: [
      { term: { az: 'Kəmiyyət eyniliyi', en: 'Numerical identity' }, text: { az: '“bir və eyni şey” olmaqdır; keyfiyyət eyniliyi isə “tamamilə oxşar” olmaqdır — iki eyni stəkan kimi.', en: 'is being “one and the same thing”; qualitative identity is being “exactly alike” — like two identical cups.' } },
    ],
    related: ['anatta', 'thought-experiment', 'free-will'],
    people: ['hume'],
    sources: [SEP('Personal Identity', 'identity-personal'), IEP('Personal Identity', 'person-i')],
  },

  'thought-experiment': {
    category: 'method',
    detail: [
      {
        az: 'Düşüncə təcrübəsi təsəvvür olunan bir vəziyyətdir və bir prinsipi, anlayışı və ya nəzəriyyəni sınamaq üçün qurulur. Real təcrübə kimi, burada da bir şərti dəyişib qalanını sabit saxlayırıq ki, nəyin həqiqətən önəmli olduğunu görək.',
        en: 'A thought experiment is an imagined scenario built to test a principle, concept or theory. As in a real experiment, we change one condition and hold the rest fixed to see what really matters.',
      },
      {
        az: 'Fəlsəfədə çox vaxt əks-nümunə kimi işləyir: tərifə uyğun gələn, amma intuisiyamıza görə anlayışa uyğun gəlməyən hal. Gücü bizim hala verdiyimiz hökmə nə qədər əmin olmağımızdan asılıdır.',
        en: 'In philosophy it often works as a counterexample: a case that fits a definition but, by our intuitions, not the concept. Its force depends on how sure we are of our verdict on the case.',
      },
    ],
    example: {
      az: 'Qalileyin məşhur arqumenti: ağır cisim yüngüldən tez düşürsə, onları bağlasaq nə olar? Yüngül cisim ağırı yavaşladar, amma bağlı cüt daha ağırdır və daha tez düşməlidir — ziddiyyət. Deməli, ilkin fərziyyə səhvdir.',
      en: 'Galileo’s famous argument: if heavy bodies fall faster than light ones, what if we tie them together? The light one should slow the heavy one down, yet the pair is heavier and should fall faster — a contradiction. So the original assumption is false.',
    },
    history: [
      {
        az: 'Belə arqumentlər qədimdən var (Platonun Giqesin üzüyü, Qalileyin düşən cisimləri). Almanca Gedankenexperiment termini XIX əsrdə yayıldı. Fəlsəfədə vaqon problemi, Gettier halları və Frankfurt halları ən məşhur nümunələrdəndir.',
        en: 'Such arguments are ancient (Plato’s ring of Gyges, Galileo’s falling bodies). The German term Gedankenexperiment spread in the 19th century. In philosophy the trolley problem, Gettier cases and Frankfurt cases are among the best known.',
      },
    ],
    significance: {
      az: 'Real həyatda sınamaq mümkün olmayan və ya etik olmayan sualları yoxlamağa imkan verir.',
      en: 'It lets us test questions that cannot be tried in real life, or could not ethically be.',
    },
    distinctions: [
      { term: { az: 'Fantastika', en: 'Fiction' }, text: { az: 'əyləndirmək və ya təsir etmək üçündür; düşüncə təcrübəsi bir iddianı sınamaq üçün diqqətlə qurulur.', en: 'entertains or moves; a thought experiment is carefully built to test a claim.' } },
    ],
    related: ['trolley', 'identity'],
    people: ['plato'],
    sources: [SEP('Thought Experiments', 'thought-experiment')],
  },
}
