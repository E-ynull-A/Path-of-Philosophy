import { ACCESSED, T } from './text'
import type { Profile } from './types'

export const profile: Profile = {
  id: 'plato',
  intro: T(
    'Sokratın tələbəsi, Aristotelin müəllimi və Afinada Akademiyanın banisi. Dialoqları ilə metafizika, bilik nəzəriyyəsi, etika və siyasi fəlsəfənin əsas suallarını ilk dəfə sistemli şəkildə qoyan mütəfəkkir.',
    'Student of Socrates, teacher of Aristotle and founder of the Academy in Athens. Through his dialogues he was the first to pose systematically the central questions of metaphysics, the theory of knowledge, ethics and political philosophy.',
  ),
  tradition: T('Klassik yunan fəlsəfəsi · metafizika, etika, siyasət', 'Classical Greek philosophy · metaphysics, ethics, politics'),
  overview: [
    {
      type: 'p',
      text: T(
        'Platon (təx. e.ə. 428/427 – 348/347) Afinanın ən varlı və siyasi cəhətdən fəal ailələrindən birində doğulub. Gəncliyində [[p:socrates|Sokratın]] ətrafında olub; Sokratın e.ə. 399-da edamı onun həyatını və fəlsəfəsini dərindən dəyişib. Sonralar Afinada Akademiyanı qurub və ömrünün sonuna qədər orada dərs deyib.',
        'Plato (c. 428/427 – 348/347 BCE) was born into one of the wealthiest and most politically active families of Athens. As a young man he belonged to [[p:socrates|Socrates’]] circle; Socrates’ execution in 399 BCE deeply changed his life and philosophy. He later founded the Academy in Athens and taught there until the end of his life.',
      ),
      cite: ['iep', 'sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun əsərlərinin demək olar hamısı dialoqdur: Platon heç vaxt öz adından danışmır, fikirlərini personajların — çox vaxt Sokratın — dili ilə ifadə edir. Bu forma oxucunu düşünməyə cəlb edir, eyni zamanda Platonun “öz” fikirlərini müəyyənləşdirməyi çətinləşdirir.',
        'Nearly all his works are dialogues: Plato never speaks in his own voice and conveys his views through characters — usually Socrates. The form draws the reader into thinking for themselves, but also makes Plato’s “own” views harder to pin down.',
      ),
      cite: ['sep'],
    },
    {
      type: 'note',
      tone: 'context',
      title: T('Ən vacib töhfəsi', 'His most important contribution'),
      text: T(
        'Platon dəyişən, hissi dünyanın arxasında dəyişməz, ağılla dərk olunan “İdeyalar”ın (Formaların) olduğunu iddia etdi və bilik, əxlaq, siyasət suallarını bu fikirlə birləşdirdi. Sonrakı fəlsəfə — Aristoteldən neoplatonizmə və orta əsr düşüncəsinə qədər — bu iddia ilə ya razılaşaraq, ya da mübahisə edərək inkişaf etdi.',
        'Plato argued that behind the changing world of the senses there are changeless “Forms” grasped by reason, and he tied questions of knowledge, ethics and politics to that idea. Later philosophy — from Aristotle to Neoplatonism and medieval thought — developed by agreeing or arguing with it.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        {
          when: T('e.ə. 428/427', '428/427 BCE'),
          what: T(
            'Afinada doğulur; valideynləri Ariston və Periktiona. Qardaşları Qlavkon və Adimant *Dövlət*də danışan obrazlardır. Qohumları Kritiy və Xarmid “Otuz tiran” rejiminin üzvləri olub.',
            'Born in Athens to Ariston and Perictione. His brothers Glaucon and Adeimantus appear as speakers in the *Republic*. His relatives Critias and Charmides belonged to the regime of the Thirty.',
          ),
          uncertain: true,
          cite: ['iep'],
        },
        { when: T('e.ə. 399', '399 BCE'), what: T('Sokratın mühakiməsi və edamı.', 'The trial and execution of Socrates.'), cite: ['iep'] },
        {
          when: T('təx. 40 yaşında', 'around forty'),
          what: T(
            'Birinci Siciliya səfəri: Sirakuzada tiran I Dionisinin qohumu Dionla dostlaşır. Sonrakı hekayələrə görə Dionisi onu qul kimi satdırıb — bu hekayə şübhəli sayılır.',
            'First trip to Sicily: in Syracuse he befriends Dion, brother-in-law of the tyrant Dionysius I. Later stories that Dionysius had him sold into slavery are considered doubtful.',
          ),
          uncertain: true,
          cite: ['iep'],
        },
        {
          when: T('Afinaya qayıdış', 'return to Athens'),
          what: T(
            'Akademiyanı qurur — fəlsəfə, riyaziyyat və siyasət üzrə araşdırma və təlim mərkəzi.',
            'Founds the Academy — a centre of research and teaching in philosophy, mathematics and politics.',
          ),
          cite: ['iep'],
        },
        {
          when: T('sonrakı səfərlər', 'later trips'),
          what: T(
            'İkinci və üçüncü Siciliya səfərləri: Dion II Dionisini “filosof-hökmdar”a çevirmək ümidi ilə Platonu dəvət edir; Platon praktiki olaraq ev dustağı olur və dostlarının köməyi ilə qayıdır.',
            'Second and third trips to Sicily: Dion invites Plato hoping to make Dionysius II a “philosopher-ruler”; Plato is effectively held under house arrest and returns with the help of friends.',
          ),
          uncertain: true,
          cite: ['iep', 'sep'],
        },
        {
          when: T('e.ə. 348/347', '348/347 BCE'),
          what: T(
            'Afinada vəfat edir; son on üç ilini Akademiyada keçirib. [[p:aristotle|Aristotel]] onun tələbəsi idi.',
            'Dies in Athens, having spent his last thirteen years at the Academy. [[p:aristotle|Aristotle]] was his student.',
          ),
          cite: ['iep'],
        },
      ],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Siciliya hekayələri haqqında', 'About the Sicilian stories'),
      text: T(
        'Siciliya səfərlərinin təfərrüatları əsasən Platona aid edilən *Məktublar*dan, xüsusən *Yeddinci məktub*dan gəlir; bu məktubların əksəriyyətinin Platona aid olması bir çox tədqiqatçı tərəfindən şübhə altındadır.',
        'The details of the Sicilian trips come mostly from the *Letters* attributed to Plato, especially the *Seventh Letter*; many scholars doubt that most of these letters are his.',
      ),
      cite: ['sep'],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Görünüş və həqiqət', 'Appearance and reality') },
    {
      type: 'p',
      text: T(
        'Platonun orta dövr dialoqlarında (*Fedon*, *Dövlət*, *Ziyafət*, *Fedr*) əsas fikir budur: hisslərlə qavradığımız gözəl, bərabər və ya ədalətli şeylər natamam və dəyişkəndir; onların hamısı əbədi, dəyişməz bir nümunədən — Gözəlliyin, Bərabərliyin, Ədalətin özündən — pay alır. Həqiqi bilik bu nümunələrə yönəlir; hisslərə əsaslanan fikir isə yalnız “rəy”dir.',
        'In Plato’s middle dialogues (*Phaedo*, *Republic*, *Symposium*, *Phaedrus*) the central thought is this: the beautiful, equal or just things we perceive are imperfect and changing; all of them share in an eternal, changeless pattern — Beauty, Equality, Justice itself. True knowledge is of these patterns; belief based on the senses is only “opinion”.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Ruh və əxlaq', 'Soul and ethics') },
    {
      type: 'p',
      text: T(
        '*Dövlət*də ruh üç hissəyə bölünür: ağıl, cəsarət (qeyrət) və istəklər. Ədalətli insan ağlın idarə etdiyi, hər hissənin öz işini gördüyü ahəngdar ruha malikdir. Belə insan, Platona görə, ədalətsiz insandan daha xoşbəxtdir — hətta ədalətsizlik ona mükafat gətirsə belə.',
        'In the *Republic* the soul has three parts: reason, spirit and appetite. The just person has a harmonious soul in which reason rules and each part does its own work. Such a person, Plato argues, is happier than the unjust one — even if injustice were rewarded.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Şəhər: filosof-hökmdarlar', 'The city: philosopher-rulers') },
    {
      type: 'p',
      text: T(
        'Ruh ilə şəhər arasında paralel qurulur: ədalətli şəhərdə də hər təbəqə öz işini görür, idarəçilik isə Xeyirin İdeyasını dərk etmiş filosoflara verilir. Mağara alleqoriyası (*Dövlət* VII) bu təhsil yolunu təsvir edir: kölgələrdən həqiqətə doğru çətin yüksəliş və sonra qayıdıb başqalarına xidmət vəzifəsi.',
        'A parallel is drawn between soul and city: in the just city each class also does its own work, and rule is given to philosophers who have grasped the Form of the Good. The allegory of the cave (*Republic* VII) pictures this education: a hard ascent from shadows to truth, followed by the duty to return and serve others.',
      ),
      cite: ['sep'],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Xronologiya mübahisəsi', 'The chronology debate'),
      text: T(
        'Dialoqlar ənənəvi olaraq erkən (Sokratik), orta (İdeyalar nəzəriyyəsi) və gec (*Qanunlar*, *Sofist*, *Timey*) dövrlərə bölünür; gec qrup əsasən üslub analizinə görə müəyyənləşdirilir. Lakin bu qrupların Platonun inkişafında ayrı mərhələlər olduğuna dair konsensus yoxdur.',
        'The dialogues are traditionally grouped as early (Socratic), middle (theory of Forms) and late (*Laws*, *Sophist*, *Timaeus*); the late group is identified mainly by stylometry. But there is no consensus that these groups mark distinct stages of Plato’s development.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'forms',
      term: 'εἶδος / ἰδέα eidos, idea',
      name: T('İdeyalar (Formalar)', 'The Forms'),
      short: T('Hissi şeylərin pay aldığı əbədi, dəyişməz nümunələr.', 'The eternal, changeless patterns in which sensible things share.'),
      detail: T(
        'Hər gözəl şey gözəldir, çünki Gözəlliyin özündən pay alır. İdeyalar zaman və məkandan kənardır, yalnız ağılla dərk olunur və həm varlığın, həm də biliyin əsasıdır. *Fedon*da onlar “fərziyyə” kimi təqdim olunur; *Dövlət*də ən yüksək İdeya — Xeyir — çətin dərk olunan bir şey kimi təsvir edilir.',
        'Each beautiful thing is beautiful because it shares in Beauty itself. Forms are outside time and space, grasped only by reason, and ground both being and knowledge. The *Phaedo* presents them as hypotheses; the *Republic* describes the highest Form — the Good — as hard to grasp.',
      ),
      context: T(
        'Herakleitin “hər şey axır” fikri ilə Parmenidin dəyişməz varlıq fikri arasında bir həll kimi oxunur.',
        'Often read as a resolution between Heraclitus’ “everything flows” and Parmenides’ changeless being.',
      ),
      example: T(
        'Heç bir çəkilmiş dairə mükəmməl dairə deyil, amma riyaziyyatçı “dairə”nin nə olduğunu dəqiq bilir — Platona görə bu bilik çəkilmiş dairələrə deyil, Dairənin özünə aiddir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'No drawn circle is a perfect circle, yet a mathematician knows exactly what a circle is — for Plato that knowledge is of the Circle itself, not of drawn ones. (This example was written for this page.)',
      ),
      role: T('Platonun metafizikasının, bilik nəzəriyyəsinin və etikasının mərkəzi.', 'The centre of his metaphysics, epistemology and ethics.'),
      related: ['knowledge-opinion', 'cave'],
      cite: ['sep'],
    },
    {
      id: 'knowledge-opinion',
      term: 'ἐπιστήμη / δόξα episteme, doxa',
      name: T('Bilik və rəy', 'Knowledge and opinion'),
      short: T('Bilik dəyişməz olana yönəlir və əsaslandırılıb; rəy dəyişən görünüşə yönəlir.', 'Knowledge is of what is changeless and is grounded; opinion is of changing appearances.'),
      detail: T(
        '*Dövlət*in V–VII kitablarında Platon biliyi rəydən ayırır: rəy doğru da ola bilər, amma səbəbi göstərilmədiyi üçün sabit deyil. *Menon*da doğru rəyin “bağlanmayınca qaçıb gedən” heykəllərə bənzədildiyi bilinir; *Teetet* biliyin tərifini axtarır və aydın nəticəyə gəlmir.',
        'In *Republic* V–VII Plato separates knowledge from opinion: opinion may be true, but without its reason it is unstable. In the *Meno* true opinions are compared to statues that run away unless tied down; the *Theaetetus* seeks a definition of knowledge and reaches none.',
      ),
      context: T(
        'Bu ayırma sonrakı epistemologiyanın “bilik = əsaslandırılmış doğru inam” müzakirəsinin qaynağıdır.',
        'This distinction is a source of later epistemology’s discussion of knowledge as justified true belief.',
      ),
      example: T(
        'Yolu təsadüfən düzgün göstərən insan ilə yolu bilən bələdçi eyni nəticəyə gəlir, amma yalnız ikincisi niyə düzgün olduğunu bilir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A person who happens to point the right way and a guide who knows the way reach the same result, but only the second knows why it is right. (This example was written for this page.)',
      ),
      role: T('İdeyalar nəzəriyyəsinin epistemoloji tərəfi.', 'The epistemological side of the theory of Forms.'),
      related: ['forms'],
      cite: ['sep', 'cooper'],
    },
    {
      id: 'soul',
      term: 'ψυχή psyche',
      name: T('Ruhun üç hissəsi', 'The three-part soul'),
      short: T('Ağıl, qeyrət və istək; ədalət onların ahəngidir.', 'Reason, spirit and appetite; justice is their harmony.'),
      detail: T(
        '*Dövlət* IV-də Platon göstərir ki, eyni anda bir şeyi həm istəyib, həm də ondan çəkinə bilirik — deməli, ruhda fərqli hissələr var. Ədalətli ruhda ağıl idarə edir, qeyrət ona kömək edir, istəklər isə ölçüdə qalır.',
        'In *Republic* IV Plato argues that we can at once want something and hold back from it — so the soul has different parts. In the just soul reason rules, spirit supports it and appetites stay within measure.',
      ),
      context: T('*Fedon*da ruhun ölməzliyi üçün dəlillər də gətirilir.', 'The *Phaedo* also offers arguments for the soul’s immortality.'),
      example: T(
        'Susuz insan suyun çirkli olduğunu biləndə içməkdən çəkinir: istək bir yana, ağıl o biri yana çəkir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A thirsty person who knows the water is dirty holds back from drinking: appetite pulls one way, reason the other. (This example was written for this page.)',
      ),
      role: T('Etikanı və siyasəti birləşdirən körpü.', 'The bridge between his ethics and politics.'),
      related: ['philosopher-kings', 'g:virtue'],
      cite: ['sep'],
    },
    {
      id: 'philosopher-kings',
      term: 'φιλόσοφοι βασιλεῖς',
      name: T('Filosof-hökmdarlar', 'Philosopher-kings'),
      short: T('İdeal şəhəri Xeyiri dərk etmiş filosoflar idarə etməlidir.', 'The ideal city should be ruled by philosophers who know the Good.'),
      detail: T(
        'Platon iddia edir ki, filosoflar hökmdar olmayınca və ya hökmdarlar fəlsəfə ilə məşğul olmayınca şəhərlərin bəlası bitməyəcək (*Dövlət* V). Hökmdar təbəqə xüsusi mülkiyyətsiz, ortaq həyat sürür ki, şəxsi maraq idarəçiliyi pozmasın.',
        'Plato claims that until philosophers rule or rulers take up philosophy, cities will have no rest from evils (*Republic* V). The ruling class lives without private property, in common, so that private interest does not corrupt rule.',
      ),
      context: T(
        'Platonun Sirakuzada II Dionisini tərbiyə etmək cəhdi, *Məktublar* həqiqidirsə, bu ideyanın praktikada sınağı idi.',
        'Plato’s attempt to educate Dionysius II in Syracuse, if the *Letters* are genuine, was a practical test of this idea.',
      ),
      example: T(
        'Gəmini sərnişinlərin səsverməsi ilə deyil, naviqasiyanı bilən kapitan idarə etməlidir — Platonun öz bənzətməsi (*Dövlət* VI).',
        'A ship should be steered by a captain who knows navigation, not by the passengers’ vote — Plato’s own image (*Republic* VI).',
      ),
      role: T('Platonun siyasi fəlsəfəsinin ən mübahisəli ideyası.', 'The most controversial idea of his political philosophy.'),
      related: ['soul', 'cave'],
      cite: ['sep', 'cooper'],
    },
    {
      id: 'cave',
      term: 'Allegory of the Cave',
      name: T('Mağara alleqoriyası', 'The allegory of the cave'),
      short: T('Kölgələri həqiqət sanan məhbuslar və onların azadlığa yüksəlişi.', 'Prisoners who take shadows for reality, and their ascent to freedom.'),
      detail: T(
        '*Dövlət* VII-də insanlar mağarada zəncirlənmiş halda divardakı kölgələri seyr edir və onları yeganə reallıq sanır. Azad edilən biri əvvəlcə işıqdan gözləri qamaşır, sonra tədricən əşyaları, ən sonda Günəşi (Xeyir İdeyasını) görür. Geri qayıdanda isə digərləri ona inanmır.',
        'In *Republic* VII people chained in a cave watch shadows on a wall and take them for the only reality. One who is freed is first dazzled by light, then gradually sees the objects and finally the Sun (the Form of the Good). When he returns, the others do not believe him.',
      ),
      context: T('Alleqoriya Platonun təhsil nəzəriyyəsini və Sokratın taleyinə işarəni birləşdirir.', 'The allegory joins Plato’s theory of education with an allusion to Socrates’ fate.'),
      example: T(
        'Yalnız sosial şəbəkə lentindən dünyanı tanıyan insanın ilk dəfə hadisəni yerində görməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone who knows the world only through a social media feed seeing an event in person for the first time. (This example was written for this page.)',
      ),
      role: T('İdeyalar, bilik və təhsil haqqında fikirlərinin obrazlı xülasəsi.', 'A pictorial summary of his views on Forms, knowledge and education.'),
      related: ['forms', 'knowledge-opinion'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Dövlət', 'Republic'),
      original: 'Πολιτεία',
      kind: 'written',
      subject: T('Ədalət, ruh, ideal şəhər, təhsil', 'Justice, soul, ideal city, education'),
      about: T(
        '“Ədalət nədir və ədalətli insan niyə daha xoşbəxtdir?” sualı ətrafında on kitablıq dialoq; Mağara alleqoriyası VII kitabdadır.',
        'A ten-book dialogue on what justice is and why the just person is happier; the allegory of the cave is in Book VII.',
      ),
      status: T('Orta dövr dialoqu sayılır; Platona aid olması şübhəsizdir.', 'Counted among the middle dialogues; its authenticity is not in doubt.'),
      cite: ['sep'],
    },
    {
      title: T('Fedon', 'Phaedo'),
      original: 'Φαίδων',
      kind: 'written',
      subject: T('Ruhun ölməzliyi, İdeyalar, Sokratın ölümü', 'Immortality of the soul, Forms, the death of Socrates'),
      about: T('Sokratın son günü; İdeyaların “fərziyyə” kimi təqdim olunduğu dialoq.', 'Socrates’ last day; the dialogue presenting Forms as hypotheses.'),
      cite: ['sep'],
    },
    {
      title: T('Ziyafət', 'Symposium'),
      original: 'Συμπόσιον',
      kind: 'written',
      subject: T('Sevgi (eros), gözəllik', 'Love (eros), beauty'),
      about: T('Ziyafətdə sevgi haqqında nitqlər; gözəlliyin özünə yüksəliş.', 'Speeches on love at a banquet; the ascent to beauty itself.'),
      cite: ['sep'],
    },
    {
      title: T('Parmenid', 'Parmenides'),
      original: 'Παρμενίδης',
      kind: 'written',
      subject: T('İdeyalar nəzəriyyəsinin tənqidi, vahidlik', 'Criticism of the Forms, oneness'),
      about: T(
        'Parmenid obrazı İdeyalar nəzəriyyəsini ciddi tənqid edir, sonra vahidlik haqqında araşdırma aparır.',
        'The character Parmenides subjects the Forms to severe criticism, then inquires into oneness.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Timey, Sofist, Qanunlar', 'Timaeus, Sophist, Laws'),
      kind: 'written',
      subject: T('Kosmologiya, varlıq və yoxluq, qanunvericilik', 'Cosmology, being and not-being, legislation'),
      about: T('Gec dövr dialoqları; *Qanunlar* Platonun ən uzun əsəridir.', 'Late dialogues; the *Laws* is Plato’s longest work.'),
      cite: ['sep'],
    },
    {
      title: T('Məktublar (o cümlədən Yeddinci məktub)', 'Letters (including the Seventh Letter)'),
      kind: 'attributed',
      subject: T('Siciliya hadisələri, fəlsəfə və yazı', 'Sicilian events, philosophy and writing'),
      about: T('On üç məktub; əsasən Sirakuza siyasətindəki iştirakından bəhs edir.', 'Thirteen letters; mostly about his involvement in the politics of Syracuse.'),
      status: T('Çoxunun Platona aid olması şübhəlidir; *Yeddinci məktub*un həqiqiliyi mübahisəlidir.', 'Many doubt most are his; the authenticity of the *Seventh Letter* is disputed.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'teacher',
      person: 'socrates',
      why: T(
        'Platonun gəncliyindəki müəllimi; dialoqların əsas obrazı. Sokratın ölümü Platonun siyasətə münasibətini dəyişdi.',
        'His teacher in youth and the main figure of the dialogues. Socrates’ death changed Plato’s attitude to politics.',
      ),
      cite: ['iep', 'sep'],
    },
    {
      kind: 'student',
      person: 'aristotle',
      why: T(
        'Akademiyada Platonun tələbəsi; sonra İdeyaların ayrıca mövcudluğunu tənqid edib öz sistemini qurdu.',
        'Plato’s student at the Academy; he later criticised the separate existence of Forms and built his own system.',
      ),
      cite: ['iep', 'aristotle-sep'],
    },
    {
      kind: 'influenced',
      person: 'farabi',
      why: T(
        'Fərabinin “Fazil şəhər əhlinin görüşləri” qismən Platonun *Dövlət* və *Qanunlar*ından ilham alır, lakin onları çoxmədəniyyətli bir imperiya üçün dəyişdirir: filosof-hökmdar burada “filosof-peyğəmbər-hökmdar”a çevrilir.',
        'Al-Farabi’s *Opinions of the People of the Virtuous City* draws partly on Plato’s *Republic* and *Laws* but transforms them for a very different, multicultural empire: the philosopher-king becomes a “philosopher-prophet-ruler”.',
      ),
      cite: ['farabi-sep'],
    },
  ],
  critiques: [
    {
      title: T('Özünütənqid: “Parmenid”', 'Self-criticism: the Parmenides'),
      objection: T(
        'Platonun öz dialoqunda Parmenid İdeyalar nəzəriyyəsinə ciddi etirazlar edir — məsələn, şeylərin İdeyadan necə “pay aldığı” sualı və sonsuz geriləməyə aparan arqument (sonralar “üçüncü insan” adlandırılan).',
        'In Plato’s own dialogue Parmenides raises serious objections to the Forms — e.g. how things “share” in a Form, and an argument leading to infinite regress (later called the “third man”).',
      ),
      reply: T('Platonun bu tənqidlərə cavab verib-vermədiyi, nəzəriyyəsini dəyişib-dəyişmədiyi mübahisəlidir.', 'Whether Plato answered these objections or revised his theory is debated.'),
      cite: ['sep'],
    },
    {
      title: T('Aristotelin tənqidi', 'Aristotle’s critique'),
      objection: T(
        'Aristotel İdeyaların şeylərdən ayrı mövcud olduğu fikrini rədd edir: forma maddə ilə birlikdə, konkret varlıqların içindədir; ayrıca İdeyalar heç nəyi izah etmir.',
        'Aristotle rejects the idea that Forms exist apart from things: form is in concrete beings, together with matter; separate Forms explain nothing.',
      ),
      cite: ['aristotle-sep'],
    },
    {
      title: T('Siyasi tənqid: “açıq cəmiyyət”in düşməni?', 'Political critique: an enemy of the “open society”?'),
      objection: T(
        'Karl Popper *Açıq cəmiyyət və onun düşmənləri* (1945) əsərində Platonun ideal şəhərini fərdi azadlığı boğan totalitar layihə kimi tənqid etdi.',
        'In *The Open Society and Its Enemies* (1945) Karl Popper attacked Plato’s ideal city as a totalitarian project suppressing individual freedom.',
      ),
      cite: ['popper'],
    },
  ],
  sources: [
    {
      id: 'cooper',
      kind: 'primary',
      form: 'translation',
      author: 'John M. Cooper (ed.)',
      title: 'Plato: Complete Works',
      container: 'Hackett Publishing',
      date: '1997',
      locator: T('Stefanus səhifələri ilə', 'cited by Stephanus pages'),
    },
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Richard Kraut',
      title: 'Plato',
      container: 'Stanford Encyclopedia of Philosophy',
      date: '2004, rev. 2026',
      url: 'https://plato.stanford.edu/entries/plato/',
      accessed: ACCESSED,
    },
    {
      id: 'iep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Thomas Brickhouse, Nicholas D. Smith',
      title: 'Plato (427–347 B.C.E.)',
      container: 'Internet Encyclopedia of Philosophy',
      url: 'https://iep.utm.edu/plato/',
      accessed: ACCESSED,
    },
    {
      id: 'aristotle-sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Christopher Shields',
      title: 'Aristotle',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/aristotle/',
      accessed: ACCESSED,
    },
    {
      id: 'farabi-sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Thérèse-Anne Druart',
      title: 'al-Farabi',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/al-farabi/',
      accessed: ACCESSED,
    },
    { id: 'popper', kind: 'secondary', form: 'book', author: 'Karl R. Popper', title: 'The Open Society and Its Enemies, vol. 1: The Spell of Plato', container: 'Routledge', date: '1945' },
  ],
  gaps: T('Platonun riyaziyyat və kosmologiya (*Timey*) haqqında fikirləri burada yalnız qısaca qeyd olunub.', 'Plato’s views on mathematics and cosmology (*Timaeus*) are only touched on here.'),
}
