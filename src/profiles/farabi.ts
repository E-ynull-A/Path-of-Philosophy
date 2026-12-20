import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'farabi',
  intro: T(
    'Bağdadda və Dəməşqdə yaşamış filosof; ərəb fəlsəfi ənənəsində Aristoteldən sonra “İkinci müəllim” adlanır. Məntiq, dil, metafizika, siyasət və musiqi nəzəriyyəsi haqqında yazıb; “fazil şəhər” təlimi ilə tanınır.',
    'A philosopher who lived in Baghdad and Damascus, known in the Arabic philosophical tradition as the “Second Master” after Aristotle. He wrote on logic, language, metaphysics, politics and music theory, and is known for his teaching on the “virtuous city”.',
  ),
  tradition: T('İslam fəlsəfəsi (fəlsəfə) · peripatetik və neoplatonik', 'Islamic philosophy (falsafa) · Peripatetic and Neoplatonic'),
  overview: [
    {
      type: 'p',
      text: T(
        'Fərabinin həyatı haqqında etibarlı məlumat azdır. Ehtimal ki, 870-ci ildə Farab və ya Faryabda doğulub, gəncliyində İraqa, Bağdada köçüb, 943-cü ildə Suriyaya gedib və 950/951-ci illərdə Dəməşqdə vəfat edib. Onun türk mənşəli olduğu iddia edilib, daha yeni tədqiqatlar isə fars mənşəyinə işarə edir.',
        'Little reliable is known about al-Farabi’s life. He was probably born in 870 in Farab or Faryab, moved to Iraq and Baghdad in his youth, went to Syria in 943 and died in Damascus in 950/951. Some have claimed he was Turkish; more recent research points to Persian origin.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun fəlsəfəsi Aristotel məntiqini və təbiət elmini neoplatonik kosmologiya və Platonun siyasi fəlsəfəsi ilə birləşdirir. Fərabiyə görə insanın son məqsədi xoşbəxtlikdir, ona isə bilik və birgə, fəzilətli həyat vasitəsilə çatılır.',
        'His philosophy combines Aristotle’s logic and natural science with a Neoplatonic cosmology and Plato’s political philosophy. For al-Farabi the final end of human beings is happiness, reached through knowledge and a shared, virtuous life.',
      ),
      cite: ['sep', 'soc'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('təx. 870', 'c. 870'), what: T('Ehtimal ki, Farab və ya Faryabda doğulur.', 'Probably born in Farab or Faryab.'), uncertain: true, cite: ['sep'] },
        { when: T('gəncliyi', 'youth'), what: T('İraqa və Bağdada köçür.', 'Moves to Iraq and Baghdad.'), cite: ['sep'] },
        { when: T('943', '943'), what: T('Suriyaya, Dəməşqə gedir.', 'Goes to Syria and Damascus.'), cite: ['sep'] },
        { when: T('dekabr 950 və ya yanvar 951', 'December 950 or January 951'), what: T('Dəməşqdə vəfat edir.', 'Dies in Damascus.'), cite: ['sep'] },
      ],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Məlumatın sərhədi', 'The limits of what is known'),
      text: T(
        'SEP qeyd edir ki, onun həyatı haqqında həqiqətən etibarlı məlumat çox azdır; müəllimləri və Misirə gedib-getməməsi kimi məsələlər açıq qalır.',
        'The SEP notes that very little truly reliable information about his life exists; questions such as who his teachers were and whether he went to Egypt remain open.',
      ),
      cite: ['sep'],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Məntiq — xoşbəxtliyə yol', 'Logic as a path to happiness') },
    {
      type: 'p',
      text: T(
        'Fərabi danışıq növlərini ayırır: yeganə həqiqi fəlsəfi danışıq olan isbat (demonstrasiya), ilahiyyatçılarla bağladığı dialektika, və müqəddəs mətnlərin geniş xalqa müraciətdə işlətdiyi ritorika və poetika. İsgəndəriyyə ənənəsinə uyğun olaraq Aristotelin *Ritorika* və *Poetika*sını da məntiq külliyyatına (*Orqanon*) daxil edir.',
        'Al-Farabi distinguishes kinds of discourse: demonstration, the only truly philosophical kind; dialectic, which he links to the theologians; and rhetoric and poetics, which scripture uses to address ordinary people. Following the Alexandrian tradition, he counts Aristotle’s *Rhetoric* and *Poetics* as part of the logical corpus (*Organon*).',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Ağıl və Fəal Ağıl', 'Intellect and the Agent Intellect') },
    {
      type: 'p',
      text: T(
        'Fərabi ağlın dörd mənasını ayırır: potensial (maddi), aktual, qazanılmış və fəal ağıl. Fəal Ağıl maddədən ayrı formadır; günəş işığının görməyə imkan verdiyi kimi, o da insan ağlını aktuallaşdırır. Qazanılmış ağıl insan ağlının kamilliyidir.',
        'Al-Farabi distinguishes four senses of intellect: potential (material), actual, acquired and agent. The Agent Intellect is a form separate from matter; as sunlight makes sight possible, it brings the human intellect into act. The acquired intellect is the perfection of the human intellect.',
      ),
      cite: ['psy'],
    },
    { type: 'h', title: T('Fazil şəhər', 'The virtuous city') },
    {
      type: 'p',
      text: T(
        'Cəmiyyət yalnız insanın təbii məqsədinə — xoşbəxtliyə — yönələn əməkdaşlıqda “fazil” olur. Şəhər kainat nizamı və canlı orqanizm nümunəsində qurulur: hər vətəndaşın bədəndəki orqan kimi təbii yeri və vəzifəsi var. İlk rəhbər həm filosof, həm peyğəmbər, həm qanunverici olmalıdır.',
        'A society is “virtuous” only when its cooperation aims at humanity’s natural end, happiness. The city is modelled on the cosmic order and on a living organism: each citizen has a natural place and function, like an organ in the body. The first ruler must be philosopher, prophet and lawgiver at once.',
      ),
      cite: ['soc'],
    },
    { type: 'h', title: T('Din və fəlsəfə', 'Religion and philosophy') },
    {
      type: 'p',
      text: T(
        'Fəlsəfə şeyləri olduğu kimi, isbat yolu ilə öyrədir; din isə eyni həqiqəti simvol və inandırıcı dil vasitəsilə çatdırır. Fəlsəfə yalnız bilik baxımından üstündür; praktik baxımdan din vacibdir, çünki insanların çoxu həqiqəti birbaşa dərk edə bilmir.',
        'Philosophy teaches things as they are, by demonstration; religion conveys the same truth through symbols and persuasive speech. Philosophy is superior only in epistemic terms; practically, religion is essential, since most people cannot grasp truth directly.',
      ),
      cite: ['soc'],
    },
    { type: 'h', title: T('Musiqi', 'Music') },
    {
      type: 'p',
      text: T(
        '*Böyük musiqi kitabı* İslam dünyasında orta əsrlərin ən mühüm musiqi traktatı sayılır. Fərabiyə görə musiqinin prinsipləri qismən riyaziyyatdan, qismən ifanın müşahidəsindən gəlir; bəzi məsələlərdə son hakim qulaqdır.',
        'The *Great Book of Music* is considered the most important medieval musical treatise in Islamic lands. For al-Farabi the principles of music come partly from mathematics and partly from observing performance; on some points the ear is the final judge.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'virtuous-city',
      term: 'al-madīna al-fāḍila',
      name: T('Fazil şəhər', 'The virtuous city'),
      short: T('Vətəndaşların xoşbəxtliyə birlikdə çatmaq üçün əməkdaşlıq etdiyi şəhər.', 'A city whose people cooperate to reach happiness together.'),
      detail: T(
        'Fərabiyə görə kamil cəmiyyət üçün ən kiçik vahid şəhərdir; kənd, məhəllə və ev natamamdır. Fazil şəhərdə hər kəs bədən orqanı kimi öz təbii yerində ümumi məqsədə — xoşbəxtliyə — xidmət edir.',
        'For al-Farabi the smallest unit fit for a perfect society is the city; villages, quarters and households are incomplete. In the virtuous city each person, like an organ of the body, serves the shared end — happiness — from their natural place.',
      ),
      context: T('Platonun *Dövlət*ini çoxdilli, çoxdinli bir imperiyanın şəraitinə uyğunlaşdırır.', 'It adapts Plato’s *Republic* to the conditions of a multilingual, multireligious empire.'),
      example: T(
        'Xəstəxanada həkim, tibb bacısı və aşpaz fərqli işlər görür, amma hamı xəstənin sağalmasına xidmət edir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'In a hospital the doctor, the nurse and the cook do different work, but all serve the patient’s recovery. (This example was written for this page.)',
      ),
      role: T('Onun siyasi fəlsəfəsinin mərkəzi anlayışı.', 'The central concept of his political philosophy.'),
      related: ['ruler', 'imperfect'],
      cite: ['soc'],
    },
    {
      id: 'ruler',
      term: 'al-raʾīs al-awwal',
      name: T('İlk rəhbər', 'The first ruler'),
      short: T('Filosof, peyğəmbər və qanunverici bir şəxsdə.', 'Philosopher, prophet and lawgiver in one person.'),
      detail: T(
        'Təbii rəhbər həqiqəti isbat yolu ilə bilən kamil filosofdur və bu biliyi simvollara və inandırıcı dilə çevirə bilir. O, dini (*milla*) qurur; sonrakı rəhbərlər onun qanunlarını müəyyən etmədiyi işlərə tətbiq edir.',
        'The natural ruler is an accomplished philosopher who knows reality demonstratively and can translate that knowledge into symbols and persuasive speech. He establishes the religion (*milla*); later rulers extend his legislation to matters he did not prescribe.',
      ),
      context: T('Platonun filosof-hökmdarının İslam şəraitində yenidən düşünülməsi.', 'A rethinking of Plato’s philosopher-king in an Islamic setting.'),
      example: T(
        'Mürəkkəb elmi kəşfi həm alimlərə dəqiq dildə, həm də uşaqlara nağılla izah edə bilən müəllim. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A teacher who can explain a complex scientific finding precisely to scientists and as a story to children. (This example was written for this page.)',
      ),
      role: T('Fəlsəfə, din və siyasəti bir fiqurda birləşdirir.', 'Unites philosophy, religion and politics in a single figure.'),
      related: ['virtuous-city', 'religion'],
      cite: ['soc', 'sep'],
    },
    {
      id: 'imperfect',
      term: 'al-mudun ghayr al-fāḍila',
      name: T('Natamam şəhərlər', 'Imperfect cities'),
      short: T('Xoşbəxtlik əvəzinə zərurət, şöhrət, güc və ya ləzzət güdən cəmiyyətlər.', 'Societies that pursue necessity, honour, power or pleasure instead of happiness.'),
      detail: T(
        '*Siyasi idarə* əsərində Fərabi altı natamam şəhər növü sayır; onlardan biri yalnız maddi ehtiyaclar ətrafında qurulan “zəruri cəmiyyət”dir. Şöhrətə, hökmranlığa və ya ləzzətə yönələn şəhərlərin sakinləri daha yaxşısını bilsələr də bu məqsədlərin ardınca gedirlər və xoşbəxtliyə çatmırlar.',
        'In the *Political Regime* al-Farabi lists six kinds of imperfect city, among them the “necessary society” organised only around material needs. The inhabitants of cities aimed at honour, domination or pleasure know better yet pursue these ends, and do not reach happiness.',
      ),
      context: T('Platonun *Dövlət*indəki pozulmuş idarə formalarının təsnifatını xatırladır.', 'Recalls the classification of corrupt regimes in Plato’s *Republic*.'),
      example: T(
        'Bütün məqsədi yalnız reytinq və şöhrət olan bir təşkilat. (Bu nümunə bu səhifə üçün yazılıb.)',
        'An organisation whose only goal is rankings and fame. (This example was written for this page.)',
      ),
      role: T('Fazil şəhəri əksi ilə aydınlaşdırır.', 'Clarifies the virtuous city by contrast.'),
      related: ['virtuous-city'],
      cite: ['soc'],
    },
    {
      id: 'religion',
      term: 'milla wa-falsafa',
      name: T('Din fəlsəfənin təqlidi kimi', 'Religion as an imitation of philosophy'),
      short: T('Din fəlsəfi həqiqəti simvol və obrazlarla ifadə edir.', 'Religion expresses philosophical truth in symbols and images.'),
      detail: T(
        'Dinin əqidəsi fəlsəfənin nəzəri, qanunları isə praktik hissəsinə uyğun gəlir. Din idarəçilik vasitəsidir, özü məqsəd deyil, və yalnız “fazil” olduğu qədər doğrudur.',
        'Religion’s creed corresponds to philosophy’s theory and its laws to philosophy’s practice. Religion is an instrument of rule, not an end in itself, and is valid only insofar as it is “excellent”.',
      ),
      context: T('Onun danışıq növləri nəzəriyyəsinə — isbat, dialektika, ritorika, poetika — söykənir.', 'It rests on his theory of kinds of discourse — demonstration, dialectic, rhetoric, poetics.'),
      example: T(
        'Fizik qanunu düsturla yazmaq və onu bənzətmə ilə danışmaq — eyni həqiqətin iki dili. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Writing a law of physics as a formula and telling it as an analogy — two languages for one truth. (This example was written for this page.)',
      ),
      role: T('İslam fəlsəfəsində din–fəlsəfə münasibətinin təsirli modeli.', 'An influential model of the relation between religion and philosophy in Islamic thought.'),
      related: ['ruler', 'intellect'],
      cite: ['soc', 'sep'],
    },
    {
      id: 'intellect',
      term: 'al-ʿaql al-faʿʿāl',
      name: T('Fəal Ağıl', 'The Agent Intellect'),
      short: T('İnsan ağlını aktuallaşdıran, maddədən ayrı ağıl.', 'A separate intellect that brings the human intellect into act.'),
      detail: T(
        'Fəal Ağıl heç vaxt maddə ilə bağlı olmamış formadır. O, potensial anlayışları aktual edir — işığın rəngləri görünən etdiyi kimi. Peyğəmbərlikdə Fəal Ağıl anlayışları son dərəcə güclü təxəyyülə verir və təxəyyül onları hissi obrazlarla ifadə edir.',
        'The Agent Intellect is a form never linked to matter. It makes potential intelligibles actual — as light makes colours visible. In prophecy the Agent Intellect supplies intelligibles to an exceptionally powerful imagination, which expresses them in sensible images.',
      ),
      context: T('Ağlın mərhələləri sxemini Aristotelə aid etsə də, SEP-ə görə o, əslində Afrodisiyalı İsgəndərin *Ağıl haqqında* əsərindən gəlir.', 'He attributes the stages of intellect to Aristotle, but according to the SEP they actually come from Alexander of Aphrodisias’s *On the Intellect*.'),
      example: T(
        'Qaranlıq otaqda əşyalar var, amma işıq yandırılmayınca görünmür. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A dark room holds objects, but they cannot be seen until the light is switched on. (This example was written for this page.)',
      ),
      role: T('Onun bilik, xoşbəxtlik və peyğəmbərlik nəzəriyyələrini birləşdirir.', 'Links his theories of knowledge, happiness and prophecy.'),
      related: ['religion'],
      cite: ['psy'],
    },
  ],
  works: [
    {
      title: T('Fazil şəhər əhalisinin görüşləri', 'The Opinions of the People of the Virtuous City'),
      original: 'Mabādiʾ ārāʾ ahl al-madīna al-fāḍila',
      kind: 'written',
      subject: T('Metafizika, kosmologiya, psixologiya, siyasət', 'Metaphysics, cosmology, psychology, politics'),
      about: T('Kainatın quruluşundan başlayıb fazil və natamam şəhərlərə qədər gedən sistemli əsər.', 'A systematic work that moves from the structure of the cosmos to virtuous and imperfect cities.'),
      status: T('SEP onu son əsərlərindən biri ola biləcəyini göstərir.', 'The SEP suggests it may be among his latest works.'),
      cite: ['sep', 'psy'],
    },
    {
      title: T('Siyasi idarə (Mövcudatın prinsipləri)', 'The Political Regime (The Principles of Beings)'),
      original: 'Kitāb al-siyāsa al-madaniyya',
      kind: 'written',
      subject: T('Varlığın prinsipləri, cəmiyyət növləri', 'The principles of beings, kinds of society'),
      about: T('Altı natamam şəhər növünün təsnifatını verir.', 'Gives the classification of six kinds of imperfect city.'),
      cite: ['sep', 'soc'],
    },
    {
      title: T('Elmlərin təsnifi', 'Enumeration of the Sciences'),
      original: 'Iḥṣāʾ al-ʿulūm',
      kind: 'written',
      subject: T('Elmlərin bölgüsü', 'The division of the sciences'),
      about: T('Bilikləri Aristotel ardıcıllığı ilə düzür: dil, məntiq, riyaziyyat (musiqi daxil), fizika, metafizika, etika və siyasət. Orta əsr latın tərcümələri Qərbdə təsirli olub.', 'Orders knowledge in the Aristotelian sequence: language, logic, mathematics (including music), physics, metaphysics, ethics and politics. Its medieval Latin versions were influential in the West.'),
      cite: ['sep'],
    },
    {
      title: T('Hərflər kitabı', 'Book of Letters'),
      original: 'Kitāb al-ḥurūf',
      kind: 'written',
      subject: T('Dil və metafizika', 'Language and metaphysics'),
      about: T('Dil haqqında əsas mətni; metafizika üçün də böyük əhəmiyyəti var.', 'His main text on language, also of great metaphysical importance.'),
      cite: ['sep'],
    },
    {
      title: T('Böyük musiqi kitabı', 'Great Book of Music'),
      original: 'Kitāb al-mūsīqā al-kabīr',
      kind: 'written',
      subject: T('Musiqi nəzəriyyəsi', 'Music theory'),
      about: T('İslam dünyasında orta əsrlərin ən mühüm musiqi traktatı; fəlsəfi bölmələr də var.', 'The most important medieval musical treatise in Islamic lands; it includes philosophical sections.'),
      cite: ['sep'],
    },
    {
      title: T('Aristotelin “Metafizika”sının məqsədləri', 'On the Aims of Aristotle’s Metaphysics'),
      kind: 'written',
      subject: T('Metafizikanın predmeti', 'The subject of metaphysics'),
      about: T('Metafizikanın ilahiyyat elmi deyil, bütün varlıqlar üçün ümumi olanı — varlıq və vahidliyi — öyrənən elm olduğunu göstərir. İbn Sina Aristotelin məqsədini yalnız bu qısa əsəri oxuduqdan sonra anladığını yazır.', 'Argues that metaphysics is not a theological science but studies what is common to all beings, such as being and unity. Avicenna wrote that he understood Aristotle’s aim only after reading this short work.'),
      cite: ['sep', 'psy'],
    },
    {
      title: T('İki hakimin görüşlərinin uzlaşdırılması', 'Harmonization of the Opinions of the Two Sages'),
      kind: 'attributed',
      subject: T('Platon və Aristotel', 'Plato and Aristotle'),
      about: T('Platonla Aristotel arasındakı görünən ziddiyyətlərin aradan qaldırıla biləcəyini iddia edir.', 'Argues that the apparent contradictions between Plato and Aristotle can be resolved.'),
      status: T('Müəllifliyi mübahisəlidir: Marvan Raşid şübhə edir, Çeçiliya Martini Bonadeo və Şarl Jenekan müdafiə edir.', 'Authorship is disputed: Marwan Rashed doubts it, while Cecilia Martini Bonadeo and Charles Genequand defend it.'),
      cite: ['sep'],
    },
  ],
  worksNote: T(
    'SEP-ə görə onun bir çox mətninin hələ tənqidi nəşri və tam tərcüməsi yoxdur; *Nikomax etikası*na şərhi itib və yalnız sonrakı Əndəlus məlumatlarından bilinir.',
    'According to the SEP many of his texts still lack critical editions and full translations; his commentary on the *Nicomachean Ethics* is lost and known only from later Andalusian reports.',
  ),
  relations: [
    {
      kind: 'predecessor',
      person: 'aristotle',
      why: T('“İkinci müəllim” adı Aristotelə — “Birinci müəllim”ə nisbətdə verilib; məntiq və elmlər bölgüsü onun ardınca qurulub.', 'The title “Second Master” is given in relation to Aristotle, the “First”; his logic and division of the sciences follow Aristotle.'),
      cite: ['sep'],
    },
    {
      kind: 'predecessor',
      person: 'plato',
      why: T('Siyasi fəlsəfəsi Platondan uyğunlaşdırılıb; filosof-hökmdar ideyası “filosof-peyğəmbər-rəhbər”ə çevrilir.', 'His political philosophy is adapted from Plato; the philosopher-king becomes a “philosopher-prophet-ruler”.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      person: 'avicenna',
      why: T('İbn Sina tərcümeyi-halında Aristotelin *Metafizika*sını Fərabi sayəsində anladığını yazır.', 'Avicenna writes in his autobiography that he understood Aristotle’s *Metaphysics* thanks to al-Farabi.'),
      cite: ['psy'],
    },
    {
      kind: 'influenced',
      name: T('Gundissalinus və Kremonalı Gerard', 'Dominicus Gundissalinus and Gerard of Cremona'),
      why: T('*Elmlərin təsnifi*ni latıncaya çevirdilər; bu tərcümələr Qərbdə böyük təsir göstərdi.', 'They translated the *Enumeration of the Sciences* into Latin; these versions had much influence in the West.'),
      cite: ['sep'],
    },
  ],
  critiques: [
    {
      title: T('Ziddiyyətli mətnlər', 'Conflicting texts'),
      objection: T(
        'İbn Bəccə, İbn Tufeyl və İbn Rüşd Fərabinin itmiş şərhində şəxsi ölümsüzlüyü və Fəal Ağılla birləşməni inkar etdiyini yazırlar; bu, onun digər əsərləri ilə ziddiyyət təşkil edir.',
        'Ibn Bajja, Ibn Tufayl and Averroes report that al-Farabi’s lost commentary denied personal immortality and conjunction with the Agent Intellect, which conflicts with his other works.',
      ),
      reply: T(
        'Straussçu oxucular bunu açıq və gizli (ezoterik) mətnlərin fərqi ilə izah edir; Damyen Yanos bəzi ziddiyyətləri fikrin inkişafı ilə izah edir. SEP qeyd edir ki, məsələ hələ də mübahisəlidir.',
        'Straussian readers explain this as a split between open and esoteric texts; Damien Janos attributes some inconsistencies to intellectual development. The SEP notes the question remains debated.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Metafizika, yoxsa ritorika?', 'Metaphysics or rhetoric?'),
      objection: T(
        'Coşua Parens iddia edir ki, Fərabinin neoplatonik metafizikası ciddi təlim deyil, ritorika funksiyası daşıyır. Bu oxunuşda onun kosmologiyası siyasi məqsədlər üçün işlənmiş vasitədir.',
        'Joshua Parens argues that al-Farabi’s Neoplatonic metaphysics functions as rhetoric rather than as serious doctrine. On this reading his cosmology is a tool used for political purposes.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Din yalnız alət kimi', 'Religion as a mere instrument'),
      objection: T(
        'Fərabi dini fəlsəfənin simvolik versiyası və idarəçilik vasitəsi sayır, onu yalnız bilik baxımından fəlsəfədən aşağı qoyur. Bu baxış dinin özünəməxsus həqiqət iddiasını kiçildir və ilahiyyatçılar üçün qəbuledilməz görünə bilər.',
        'Al-Farabi treats religion as a symbolic version of philosophy and an instrument of rule, ranking it below philosophy in epistemic terms. This view diminishes religion’s own claim to truth and could seem unacceptable to theologians.',
      ),
      cite: ['soc'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Therese-Anne Druart', title: 'al-Farabi', container: 'Stanford Encyclopedia of Philosophy', date: '2016, rev. 2024', url: 'https://plato.stanford.edu/entries/al-farabi/', accessed: ACC },
    { id: 'soc', kind: 'secondary', form: 'encyclopedia', author: 'Nadja Germann', title: 'al-Farabi’s Philosophy of Society and Religion', container: 'Stanford Encyclopedia of Philosophy', date: '2016, rev. 2021', url: 'https://plato.stanford.edu/entries/al-farabi-soc-rel/', accessed: ACC },
    { id: 'psy', kind: 'secondary', form: 'encyclopedia', author: 'Luis Xavier López-Farjeat', title: 'al-Farabi’s Psychology and Epistemology', container: 'Stanford Encyclopedia of Philosophy', date: '2016, rev. 2024', url: 'https://plato.stanford.edu/entries/al-farabi-psych/', accessed: ACC },
  ],
}
