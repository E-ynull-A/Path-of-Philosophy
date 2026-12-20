import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'justice',
  lead: {
    az: 'Siyasi fəlsəfənin mərkəzi sahəsi: ədalətli cəmiyyət necə qurulur və dövlətin hakimiyyəti nəyə əsaslanır? Fərabinin fəzilətli şəhərindən Hobbsun Leviafanına, Arendtdən Rawlsa qədər.',
    en: 'A central field of political philosophy: how is a just society built, and on what does the state’s authority rest? From al-Farabi’s virtuous city and Hobbes’s Leviathan to Arendt and Rawls.',
  },
  tags: ['pluralism', 'rawls', 'hobbes'],
  sections: [
    {
      id: 'what',
      title: { az: 'Ədalət nədir?', en: 'What is justice?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Bu qeyd bir məktəb deyil, fəlsəfə sahəsidir. SEP ədalətin ən inandırıcı əsas tərifi kimi Yustinian *İnstitusiyaları*ndakı tərifi göstərir: ədalət — “hər kəsə öz haqqını vermək üçün daimi və əbədi iradə”. Bu tərif abstraktdır; “haqq”ın nə olduğu müəyyənləşdirilənə qədər az şey deyir — ədalət nəzəriyyələrinin işi də elə budur.',
            en: 'This record is a field of philosophy, not a school. The SEP gives the definition in Justinian’s *Institutes* as the most plausible core: justice is “the constant and perpetual will to render to each his due”. The definition is abstract; it says little until we specify what is “due” — which is the work of theories of justice.',
          },
          cite: ['sep-justice'],
        },
        {
          type: 'p',
          text: {
            az: 'Rawls ədaləti “sosial institutların ilk fəziləti” adlandırırdı. Aristotel isə bütün fəzilətə uyğun gələn “ümumi” ədaləti daha dar “xüsusi” ədalətdən ayırırdı və *bölüşdürücü* (məhdud nemətlərin necə paylanacağı) və *düzəldici* (pozulmuş bərabərliyin bərpası) ədalət fərqini də o qoymuşdu.',
            en: 'Rawls called justice “the first virtue of social institutions”. Aristotle distinguished “universal” justice, corresponding to virtue as a whole, from narrower “particular” justice, and he is credited with the distinction between *distributive* justice (how scarce goods are shared) and *corrective* justice (restoring equality between parties).',
          },
          cite: ['sep-justice'],
        },
      ],
    },
    {
      id: 'thinkers',
      title: { az: 'Dörd cavab', en: 'Four answers' },
      blocks: [
        { type: 'h3', id: 'farabi', title: { az: 'Fərabi: fəzilətli şəhər', en: 'Al-Farabi: the virtuous city' } },
        {
          type: 'p',
          text: {
            az: 'Fərabi (təq. 870 — 950/951) “ikinci müəllim” kimi tanınırdı (birincisi Aristotel). *Fəzilətli şəhər əhlinin baxışları* əsərində Platonun *Dövlət* və *Qanunlar*ından ilham alsa da, Platonun şəhər-dövlətini çoxmədəniyyətli, çoxdilli, çoxdinli böyük bir imperiyaya çevirdi; filosof-hökmdarı isə “filosof-peyğəmbər” hökmdara.',
            en: 'Al-Farabi (c. 870 — 950/951) was known as the “second master” (the first being Aristotle). In *The Opinions of the People of the Virtuous City* he drew on Plato’s *Republic* and *Laws* but transformed Plato’s city-state into a vast multicultural, multilingual, multireligious empire, and the philosopher-king into a “philosopher-prophet” ruler.',
          },
          cite: ['sep-farabi'],
        },
        { type: 'h3', id: 'hobbes', title: { az: 'Hobbs: təbiət halı və suveren', en: 'Hobbes: the state of nature and the sovereign' } },
        {
          type: 'p',
          text: {
            az: '*Leviafan* (1651) dövlətsiz vəziyyəti — hər kəsin özü üçün hakim olduğu, mübahisələri həll edən heç bir hakimiyyətin olmadığı “təbiət halı”nı — “müharibə halı” kimi təsvir edir. İnsanlar ümumi hakimiyyətə tabe olmaq üçün bir-biri ilə razılaşır; hakimiyyətin legitimliyi tabe olanları qoruya bilməsindən asılıdır. Hobbs effektiv hökumətin mütləq — bölünməz və məhdudlaşdırılmamış — olmalı olduğunu müdafiə edirdi.',
            en: '*Leviathan* (1651) describes the condition without government — the “state of nature”, where each judges for herself and no authority settles disputes — as a “state of war”. People covenant with one another to obey a common power; its legitimacy depends on its ability to protect those who obey. Hobbes argued that effective government must be absolute — undivided and unlimited.',
          },
          cite: ['sep-hobbes', 'leviathan'],
        },
        {
          type: 'quote',
          text: { az: 'Və insanın həyatı tənha, yoxsul, iyrənc, vəhşi və qısadır.', en: 'And the life of man, solitary, poore, nasty, brutish, and short.' },
          by: { az: 'Tomas Hobbs, *Leviafan* (1651), təbiət halı haqqında', en: 'Thomas Hobbes, *Leviathan* (1651), on the state of nature' },
          where: { az: 'SEP-də orijinal yazılışla sitat gətirildiyi kimi (“poore”).', en: 'as quoted in the SEP, with the original spelling “poore”.' },
          source: 'sep-hobbes',
          translated: true,
        },
        { type: 'h3', id: 'arendt', title: { az: 'Arendt: plüralizm və şərin bayağılığı', en: 'Arendt: plurality and the banality of evil' } },
        {
          type: 'p',
          text: {
            az: 'Hanna Arendt (1906–1975) *Totalitarizmin mənşəyi* (1951) əsərində totalitarizmi despotizm və diktaturadan fərqli yeni fenomen kimi təhlil etdi. *İnsan vəziyyəti* (1958) əmək, iş və əməli (*action*) fərqləndirir; əməl plüralizmlə — “yer üzündə İnsanın deyil, insanların yaşaması” faktı ilə — bağlıdır. Hakimiyyət (*power*) insanların birgə hərəkətindən doğur və məcburiyyətə yox, inandırmağa söykənir.',
            en: 'Hannah Arendt (1906–1975) analysed totalitarianism in *The Origins of Totalitarianism* (1951) as a new phenomenon distinct from despotism and dictatorship. *The Human Condition* (1958) distinguishes labour, work and action; action is tied to plurality — “the fact that men, not Man, live on the earth and inhabit the world”. Power arises when people act in concert and rests on persuasion, not coercion.',
          },
          cite: ['sep-arendt'],
        },
        {
          type: 'p',
          text: {
            az: '*Eyxman Yerusəlimdə* (1963) kitabında “şərin bayağılığı” ifadəsi şərin ümumi təbiətini yox, icraçının — Eyxmanın — xarakter və motivlərini təsvir edirdi: onun “düşüncəsizliyi”ni, yəni heç vaxt başqasının nöqteyi-nəzərindən baxa bilməməsini. Kitab böyük mübahisə doğurdu və SEP-ə görə tez-tez nasist cinayətlərini kiçiltmək kimi yanlış oxunub.',
            en: 'In *Eichmann in Jerusalem* (1963) the phrase “banality of evil” described not the nature of evil in general but the character and motives of the doer — Eichmann’s “thoughtlessness”, an inability ever to look at anything from another’s point of view. The book caused deep controversy and, according to the SEP, was often misread as trivialising Nazi crimes.',
          },
          cite: ['sep-arendt'],
        },
        { type: 'h3', id: 'rawls', title: { az: 'Rawls: ilkin vəziyyət', en: 'Rawls: the original position' } },
        {
          type: 'p',
          text: {
            az: 'Rawlsın “ilkin vəziyyəti” tarixi hadisə deyil, düşüncə təcrübəsidir: azad və bərabər şəxslərin nümayəndələri ədalətli cəmiyyətin prinsiplərini seçir. “Cəhalət pərdəsi” arxasında onlar öz sinfini, var-dövlətini, irqini, cinsini, istedadını və həyat məqsədini bilmir, amma psixologiya, iqtisadiyyat və cəmiyyət haqqında ümumi faktları bilirlər.',
            en: 'Rawls’s “original position” is a thought experiment, not a historical event: representatives of free and equal persons choose principles for a just society. Behind the “veil of ignorance” they do not know their class, wealth, race, gender, talents or conception of the good, but they do know general facts of psychology, economics and society.',
          },
          cite: ['sep-orig'],
        },
        { type: 'diagram', name: 'veil', caption: { az: 'İlkin vəziyyətdə seçilən prinsiplər (SEP “Original Position” §6.1 əsasında).', en: 'The principles chosen in the original position (based on SEP “Original Position” §6.1).' }, cite: ['sep-orig'] },
        {
          type: 'p',
          text: {
            az: 'Rawls maksimin qaydasına — ən pis nəticəsi ən yaxşı olan alternativi seçməyə — müraciət edir: seçim təkrarsız və geri dönməzdir, ehtimallar etibarlı deyil və bəzi alternativlər qəbuledilməz nəticələr verə bilər. Onun prinsipləri əsas azadlıqları və sosial minimumu təmin edir, orta və ya ümumi fayda isə etmir.',
            en: 'Rawls appeals to the maximin rule — choose the alternative whose worst outcome is best: the choice is unique and irreversible, probabilities are unreliable, and some alternatives could have unacceptable outcomes. His principles guarantee basic liberties and a social minimum; average or aggregate utility does not.',
          },
          cite: ['sep-orig'],
        },
      ],
    },
    {
      id: 'concepts',
      title: { az: 'Əsas anlayışlar', en: 'Key concepts' },
      blocks: [
        {
          type: 'concepts',
          items: [
            {
              term: 'social contract',
              name: { az: 'İctimai müqavilə', en: 'Social contract' },
              definition: { az: 'Siyasi hakimiyyətin və ya ədalət prinsiplərinin insanların (real və ya fərziyyəvi) razılığına əsaslandırılması.', en: 'Grounding political authority or principles of justice in people’s (actual or hypothetical) agreement.' },
              plain: { az: 'Qaydalar ona görə keçərlidir ki, ağıllı insanlar onlara razı olardı.', en: 'The rules hold because reasonable people would agree to them.' },
              example: { az: 'Hobbsda qorxu və təhlükəsizlik razılığa gətirir; Rawlsda pərdə arxasındakı ədalətli seçim.', en: 'In Hobbes, fear and security drive agreement; in Rawls, a fair choice behind the veil.' },
              role: { az: 'Hobbs və Rawlsı birləşdirən, amma çox fərqli istiqamətlərə aparan ideya.', en: 'An idea linking Hobbes and Rawls, though leading in very different directions.' },
              cite: ['sep-hobbes', 'sep-orig'],
            },
            {
              term: 'difference principle',
              name: { az: 'Fərq prinsipi', en: 'Difference principle' },
              definition: { az: 'Sosial və iqtisadi bərabərsizliklər ən az imkanlı olanlara ən çox fayda verməlidir.', en: 'Social and economic inequalities must benefit the least advantaged most.' },
              plain: { az: 'Bərabərsizlik yalnız ən zəifə xeyir verirsə qəbul olunar.', en: 'Inequality is acceptable only if it helps those worst off.' },
              example: { az: 'Həkimə daha yüksək maaş vermək, bu, kasıb bölgələrdə də tibbi xidməti yaxşılaşdırırsa.', en: 'Paying doctors more, if that improves healthcare in poor areas too.' },
              role: { az: 'Rawlsın ikinci prinsipinin bir hissəsi; ən çox tənqid olunan hissələrdən biri.', en: 'Part of Rawls’s second principle; among the most debated parts.' },
              cite: ['sep-orig', 'sep-justice'],
            },
            {
              term: 'plurality',
              name: { az: 'Plüralizm (Arendt)', en: 'Plurality (Arendt)' },
              definition: { az: 'Yer üzündə tək bir İnsanın deyil, fərqli insanların yaşaması faktı; siyasi həyatın zəruri şərti.', en: 'The fact that not one Man but many different people live on the earth; the necessary condition of political life.' },
              plain: { az: 'Siyasət eyni fikirdə olmayan insanların birlikdə yaşamağı öyrənməsidir.', en: 'Politics is people who don’t think alike learning to live together.' },
              example: { az: 'Məhəllə yığıncağında hər səsin eşidilməsi.', en: 'Every voice being heard at a neighbourhood meeting.' },
              role: { az: 'Arendtin əməl, hakimiyyət və mühakimə anlayışlarının əsası.', en: 'The basis of Arendt’s notions of action, power and judgement.' },
              cite: ['sep-arendt'],
            },
          ],
        },
      ],
    },
    {
      id: 'example',
      title: { az: 'Gündəlik həyatdan nümunə', en: 'An everyday example' },
      blocks: [
        {
          type: 'example',
          title: { az: 'Sinif qaydalarını kim yazmalıdır?', en: 'Who should write the class rules?' },
          text: {
            az: 'Müəllim sinfə deyir: “Növbətçilik və qiymət qaydalarını özünüz yazın — amma kimin növbətçi olacağı, kimin hansı qiyməti alacağı qaydalar yazıldıqdan sonra püşklə müəyyən ediləcək.” Bu, Rawlsın pərdəsinin kiçik modelidir: öz yerini bilməyən şagirdlər ədalətli qaydalara daha çox meyl edə bilər. Hobbsçu sual isə başqadır: qaydalara əməl olunmasını kim təmin edəcək?',
            en: 'A teacher tells the class: “Write the rules for duties and marks yourselves — but who does which duty and who gets which mark will be drawn by lot after the rules are written.” This is a small model of Rawls’s veil: pupils who don’t know their place may lean towards fair rules. A Hobbesian asks a different question: who will make sure the rules are kept?',
          },
        },
      ],
    },
    {
      id: 'people',
      title: { az: 'Əsas filosoflar', en: 'Key philosophers' },
      blocks: [
        {
          type: 'people',
          items: [
            { id: 'farabi', note: { az: 'Fərab — Bağdad — Dəməşq. Fəzilətli şəhər, filosof-peyğəmbər hökmdar, Fəal Ağılla birləşmə — son xoşbəxtlik kimi.', en: 'Farab — Baghdad — Damascus. The virtuous city, the philosopher-prophet ruler, conjunction with the Agent Intellect as ultimate happiness.' }, cite: ['sep-farabi'] },
            { id: 'hobbes', note: { az: '*Leviafan* (1651; latın redaksiyası 1668). Təbiət halı, ictimai müqavilə, mütləq suverenlik.', en: '*Leviathan* (1651; Latin revision 1668). The state of nature, the social contract, absolute sovereignty.' }, cite: ['sep-hobbes'] },
            { id: 'arendt', note: { az: 'Hannover — Nyu-York. Totalitarizm, əməl və plüralizm, şərin bayağılığı, mühakimə.', en: 'Hanover — New York. Totalitarianism, action and plurality, the banality of evil, judgement.' }, cite: ['sep-arendt'] },
            { id: 'rawls', note: { az: 'İlkin vəziyyət, cəhalət pərdəsi, iki ədalət prinsipi; utilitarizmə alternativ.', en: 'The original position, the veil of ignorance, two principles of justice; an alternative to utilitarianism.' }, cite: ['sep-orig'] },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: { az: 'Tənqidlər və mübahisələr', en: 'Criticisms and debates' },
      blocks: [
        {
          type: 'debate',
          items: [
            {
              title: { az: 'Harşani: niyə maksimin?', en: 'Harsanyi: why maximin?' },
              objection: { az: 'Ehtimallar bilinmirsə, bərabər ehtimal fərz etmək lazımdır; onda tərəflər orta faydanı seçərdi. Maksimin əksər hallarda irrasionaldır.', en: 'If probabilities are unknown, assume equal ones; then the parties would choose average utility. Maximin is irrational in most circumstances.' },
              cite: ['sep-orig'],
            },
            {
              title: { az: 'Noziq: tarixi ədalət', en: 'Nozick: historical justice' },
              objection: { az: 'Ədalət əşyaların necə əldə edildiyinə (tarixi prinsiplər) bağlıdır, paylanmanın son nəticəsinə yox; ilkin vəziyyət yox, təbiət halı düzgün başlanğıcdır.', en: 'Justice depends on how holdings were acquired (historical principles), not on the end-state pattern; the state of nature, not the original position, is the right starting point.' },
              cite: ['sep-justice', 'sep-orig'],
            },
            {
              title: { az: 'Kommunitar tənqid', en: 'The communitarian critique' },
              objection: { az: 'Makintayr və Sendel: insanlar son məqsədlərini və icma dəyərlərini bilmədən etik prinsipləri rasional seçə bilməz.', en: 'MacIntyre and Sandel: people cannot rationally choose ethical principles without knowing their final ends and community values.' },
              cite: ['sep-orig'],
            },
            {
              title: { az: 'Hobbsun mütləqçiliyi', en: 'Hobbes’s absolutism' },
              objection: { az: 'Hobbs özünümüdafiə və müqavimət hüquqlarını saxlayır — bu, mütləq suverenliklə uyğun gəlmir; yepiskop Bramhol *Leviafan*ı “Üsyançının katexizisi” adlandırırdı.', en: 'Hobbes keeps rights of self-defence and resistance — which seem incompatible with absolute sovereignty; Bishop Bramhall called *Leviathan* a “Rebell’s Catechism”.' },
              cite: ['sep-hobbes'],
            },
          ],
        },
      ],
    },
    { id: 'in-app', title: { az: 'Bu tətbiqdə', en: 'In this app' }, blocks: [{ type: 'in-app' }] },
    {
      id: 'summary',
      title: { az: 'Yekun', en: 'Summary' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Bu dörd mütəfəkkir ədalətə fərqli suallarla yanaşır: Fərabi xoşbəxtliyə aparan ideal şəhəri, Hobbs sülhü təmin edən hakimiyyəti, Arendt insanların birgə hərəkət edə bildiyi siyasi məkanı, Rawls isə qərəzsiz seçiləcək prinsipləri axtarır. “Hər kəsə haqqını vermək” tərifi sadədir; “haqq”ın nə olduğu isə bu gün də mübahisəlidir.',
            en: 'These four thinkers approach justice with different questions: al-Farabi seeks the ideal city leading to happiness, Hobbes the power that secures peace, Arendt the political space where people can act together, Rawls the principles that would be chosen impartially. “Render to each their due” is simple; what is due remains contested today.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* Cəmiyyətdəki yerini bilməsəydin, hansı qaydaları seçərdin?', en: '*A question to think about:* If you didn’t know your place in society, which rules would you choose?' } },
      ],
    },
  ],
  sources: [
    { id: 'leviathan', kind: 'primary', author: 'Thomas Hobbes', title: 'Leviathan', container: 'Project Gutenberg, eBook #3207', date: '1651', url: 'https://www.gutenberg.org/ebooks/3207', accessed: A },
    { id: 'sep-justice', kind: 'secondary', author: 'David Miller', title: 'Justice', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 26 June 2017; substantive revision 19 January 2026', url: 'https://plato.stanford.edu/entries/justice/', accessed: A },
    { id: 'sep-orig', kind: 'secondary', author: 'Samuel Freeman', title: 'Original Position', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 20 December 2008; substantive revision 24 October 2023', url: 'https://plato.stanford.edu/entries/original-position/', accessed: A },
    { id: 'sep-hobbes', kind: 'secondary', author: 'Sharon A. Lloyd and Susanne Sreedhar', title: 'Hobbes’s Moral and Political Philosophy', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 12 February 2002; substantive revision 12 September 2022', url: 'https://plato.stanford.edu/entries/hobbes-moral/', accessed: A },
    { id: 'sep-arendt', kind: 'secondary', author: 'Maurizio Passerin d’Entreves', title: 'Hannah Arendt', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 27 July 2006; substantive revision 12 February 2024', url: 'https://plato.stanford.edu/entries/arendt/', accessed: A },
    { id: 'sep-farabi', kind: 'secondary', author: 'Thérèse-Anne Druart', title: 'al-Farabi', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 15 July 2016; substantive revision 14 May 2024', url: 'https://plato.stanford.edu/entries/al-farabi/', accessed: A },
  ],
}
