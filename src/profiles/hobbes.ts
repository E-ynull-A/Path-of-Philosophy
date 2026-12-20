import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'hobbes',
  intro: T(
    'İngilis filosofu. *Leviafan*da hökumətsiz “təbii vəziyyəti” hamının hamıya qarşı müharibəsi kimi təsvir edib və sülh üçün mütləq suveren hakimiyyəti əsaslandırıb. Fəlsəfəsi materialist və mexanistdir: insan, ağlı da daxil olmaqla, tamamilə maddidir.',
    'An English philosopher. In *Leviathan* he described the “state of nature” without government as a war of all against all and argued for absolute sovereign power as the way to peace. His philosophy is materialist and mechanistic: human beings, minds included, are wholly material.',
  ),
  tradition: T('Erkən Yeni dövr · siyasi fəlsəfə · materializm', 'Early modern philosophy · political philosophy · materialism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Tomas Hobbs 5 aprel 1588-ci ildə Uiltşirdə, Malmsberidə doğulub, Oksfordda oxuyub və ömrünün çoxunu Kavendiş ailəsinin xidmətində keçirib. 1640–1651-ci illərdə Parisdə sürgündə yaşayıb və *Leviafan*ı orada yazıb. 4 dekabr 1679-da Hardvik Holda vəfat edib.',
        'Thomas Hobbes was born on 5 April 1588 in Malmesbury, Wiltshire, studied at Oxford and spent most of his life in the service of the Cavendish family. From 1640 to 1651 he lived in exile in Paris, where he wrote *Leviathan*. He died at Hardwick Hall on 4 December 1679.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Hobbsun sistemi bilik nəzəriyyəsindən siyasətə qədər uzanır: bütün ideyalar hissdən gəlir, hiss isə hərəkətin səbəb zənciridir; düşünmək hesablamadır; dövlət isə qorxu və ağıl əsasında, razılaşma yolu ilə qurulur.',
        'Hobbes’s system runs from epistemology to politics: all ideas come from sensation, and sensation is a causal chain of motion; reasoning is computation; and the state is founded on fear and reason, by agreement.',
      ),
      cite: ['sep', 'pol'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('5 aprel 1588', '5 April 1588'), what: T('Malmsberidə (Uiltşir) doğulur.', 'Born in Malmesbury, Wiltshire.'), cite: ['sep'] },
        { when: T('gəncliyi', 'youth'), what: T('Oksfordda, Maqdalen Holda oxuyur; sonra Kavendiş ailəsinin xidmətinə girir.', 'Studies at Magdalen Hall, Oxford; then enters the service of the Cavendish family.'), cite: ['sep'] },
        { when: T('1629', '1629'), what: T('Fukididin tərcüməsini nəşr edir.', 'Publishes his translation of Thucydides.'), cite: ['sep'] },
        { when: T('1640–1651', '1640–1651'), what: T('Parisdə sürgün; *Leviafan*ı yazır (1651).', 'Exile in Paris; writes *Leviathan* (1651).'), cite: ['sep'] },
        { when: T('1655 · 1658', '1655 · 1658'), what: T('*Cisim haqqında* və *İnsan haqqında* nəşr olunur.', '*De Corpore* and *De Homine* are published.'), cite: ['sep'] },
        { when: T('4 dekabr 1679', '4 December 1679'), what: T('Hardvik Holda vəfat edir; *Behemot* ölümündən sonra çıxır.', 'Dies at Hardwick Hall; *Behemoth* appears posthumously.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Təbii vəziyyət', 'The state of nature') },
    {
      type: 'p',
      text: T(
        'Hökumət olmayanda hər kəs özü üçün hakimdir və mübahisələri həll edəcək hakimiyyət yoxdur. Hobbsa görə bu vəziyyət rəqabət, inamsızlıq və şöhrət hərisliyi ucbatından “müharibə vəziyyəti”nə çevrilir; orada həyat “tənha, yoxsul, iyrənc, vəhşi və qısa”dır.',
        'Without government each person judges for herself and there is no authority to settle disputes. Hobbes argues that competition, diffidence and the desire for glory turn this into a “state of war”, where life is “solitary, poore, nasty, brutish, and short”.',
      ),
      cite: ['pol'],
    },
    { type: 'h', title: T('Təbiət qanunları və müqavilə', 'Laws of nature and covenant') },
    {
      type: 'p',
      text: T(
        'Təbiət qanunları sülh axtarmağı əmr edən ağıl göstərişləridir: insanlar hər şeyə olan hüquqlarının bir hissəsindən imtina edib suverenə tabe olmaq barədə razılığa gəlməlidirlər. Bu qanunların ehtiyatlılıq qaydaları, ilahi əmrlər, yoxsa əxlaqi imperativlər olduğu barədə şərhçilər razılaşmır.',
        'The laws of nature are precepts of reason directing people to seek peace: they should lay down part of their right to all things and covenant to submit to a sovereign. Interpreters disagree whether these laws are prudential rules, divine commands or moral imperatives.',
      ),
      cite: ['pol'],
    },
    { type: 'h', title: T('Mütləq suveren', 'The absolute sovereign') },
    {
      type: 'p',
      text: T(
        'Suverenlik ya qarşılıqlı razılaşma (təsis), ya da fatehə tabe olma (əldə etmə) yolu ilə yaranır; hər ikisinin hərəkətverici qüvvəsi qorxudur. Suverenin hakimiyyəti mütləq və bölünməz olmalıdır, çünki məhdudiyyətlər mübahisə doğurur və cəmiyyəti yenidən müharibəyə qaytara bilər.',
        'Sovereignty arises either by institution (mutual agreement) or by acquisition (submission to a conqueror), both driven by fear. The sovereign’s authority must be absolute and undivided, since limits invite disputes that could return society to war.',
      ),
      cite: ['pol'],
    },
    { type: 'h', title: T('Maddə, dil və hesablama', 'Matter, language and computation') },
    {
      type: 'p',
      text: T(
        'İnsan və onun ağlı tamamilə maddidir. Yalnız adlar ümumidir (nominalizm); ümumi sözlər fərdi şeylərə onların oxşarlığına görə tətbiq olunur. Düşünmək toplama və çıxmadır — bu fikri sonra Leybnis inkişaf etdirib.',
        'Human beings and their minds are wholly material. Only names are universal (nominalism); general terms apply to individual things because of their similarities. Reasoning is addition and subtraction — a view Leibniz later developed.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'state-of-nature',
      term: 'state of nature',
      name: T('Təbii vəziyyət — hamının hamıya qarşı müharibəsi', 'The state of nature as a war of all against all'),
      short: T('Hakimiyyət olmayanda həyat “tənha, yoxsul, iyrənc, vəhşi və qısa”dır.', 'Without authority life is “solitary, poore, nasty, brutish, and short”.'),
      detail: T(
        'Rəqabət, inamsızlıq və şöhrət istəyi insanları bir-birinə qarşı qoyur. Mübahisələri həll edəcək hakimiyyət olmadıqda hər kəs özü üçün hakimdir və bu vəziyyət müharibə vəziyyətinə çevrilir.',
        'Competition, diffidence and the desire for glory set people against one another. With no authority to settle disputes, each person judges for herself, and this condition becomes a state of war.',
      ),
      context: T('Şərhçilər bu vəziyyəti oyun nəzəriyyəsi və “məhbus dilemması” ilə təhlil ediblər.', 'Interpreters have analysed it with game theory and the prisoner’s dilemma.'),
      example: T(
        'Elektrik kəsiləndə və polis olmayanda hər qonşunun öz evini silahla qorumağa başlaması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'When the power fails and there are no police, every neighbour starts guarding their house with weapons. (This example was written for this page.)',
      ),
      role: T('Onun siyasi fəlsəfəsinin çıxış nöqtəsi.', 'The starting point of his political philosophy.'),
      related: ['covenant', 'sovereign'],
      cite: ['pol'],
    },
    {
      id: 'covenant',
      term: 'covenant',
      name: T('Müqavilə', 'The covenant'),
      short: T('Sülh üçün hüquqların bir hissəsini ortaq hakimiyyətə vermək.', 'Giving part of one’s rights to a common power for the sake of peace.'),
      detail: T(
        'Ağıl insanlara sülh axtarmağı əmr edir. Bunun yolu hər şeyə olan hüquqdan qismən imtina edib birlikdə bir suverenə tabe olmaqdır. Beləliklə, dövlət qorxu və ağıl əsasında qurulur.',
        'Reason commands people to seek peace. The way to it is to give up part of the right to all things and submit together to a sovereign. So the state is founded on fear and reason.',
      ),
      context: T('Suverenlik təsis (razılaşma) və ya əldə etmə (fatehə tabe olma) yolu ilə yaranır.', 'Sovereignty arises by institution (agreement) or by acquisition (submission to a conqueror).'),
      example: T(
        'Hamı razılaşır ki, svetoforda qırmızıda dayansın — hər kəs bir az azadlıq itirir, amma hamı təhlükəsiz olur. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Everyone agrees to stop at red lights — each loses a little freedom, but all are safer. (This example was written for this page.)',
      ),
      role: T('Təbii vəziyyətdən dövlətə keçidi izah edir.', 'Explains the move from the state of nature to the state.'),
      related: ['state-of-nature', 'sovereign'],
      cite: ['pol'],
    },
    {
      id: 'sovereign',
      term: 'Leviathan',
      name: T('Mütləq suverenlik', 'Absolute sovereignty'),
      short: T('Bölünmüş hakimiyyət müharibəyə qayıdışdır.', 'Divided power means a return to war.'),
      detail: T(
        'Suverenin hakimiyyətinə məhdudiyyət qoymaq kimin haqlı olduğu barədə yeni mübahisələr yaradır. Hobbsa görə buna görə də suveren mütləq və bölünməz olmalıdır. Lakin təbəələr özünümüdafiə hüququnu və bəzi azadlıqları saxlayırlar.',
        'Placing limits on the sovereign creates new disputes about who is right. For Hobbes the sovereign must therefore be absolute and undivided. Yet subjects keep a right of self-defence and certain liberties.',
      ),
      context: T('SEP qeyd edir ki, bu azadlıqlar mütləqiyyətlə çətin uzlaşır.', 'The SEP notes that these liberties sit uneasily with absolutism.'),
      example: T(
        'Komandada iki kapitan eyni anda fərqli əmrlər versə, oyun dağılır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'If two captains give different orders at once, the team falls apart. (This example was written for this page.)',
      ),
      role: T('Onun ən çox mübahisə doğuran nəticəsi.', 'His most controversial conclusion.'),
      related: ['covenant'],
      cite: ['pol'],
    },
    {
      id: 'computation',
      term: 'ratiocination',
      name: T('Düşünmək — hesablamaqdır', 'Reasoning is computation'),
      short: T('Ağıl adları toplayıb-çıxarır.', 'Reason adds and subtracts names.'),
      detail: T(
        'Bütün ideyalar hissdən gəlir; hiss isə hərəkətin səbəb zənciridir. Anlamaq dil ilə formalaşan təxəyyül növüdür, düşünmək isə adların toplanması və çıxılmasıdır.',
        'All ideas come from sensation, and sensation is a causal chain of motion. Understanding is a kind of imagination shaped by language, and reasoning is the adding and subtracting of names.',
      ),
      context: T('Leybnis bu fikri sonradan inkişaf etdirib.', 'Leibniz later developed this view.'),
      example: T(
        '“İnsan = canlı + ağıllı” kimi tərifləri birləşdirərək nəticə çıxarmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Drawing conclusions by combining definitions like “human = living + rational”. (This example was written for this page.)',
      ),
      role: T('Onun materialist ağıl nəzəriyyəsinin özəyi.', 'The core of his materialist theory of mind.'),
      related: ['state-of-nature'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Fukididin tərcüməsi', 'Translation of Thucydides'),
      date: T('1629', '1629'),
      kind: 'written',
      subject: T('Tarix', 'History'),
      about: T('Fukididin *Peloponnes müharibəsinin tarixi*nin ingiliscəyə tərcüməsi.', 'An English translation of Thucydides.'),
      cite: ['sep'],
    },
    {
      title: T('Leviafan', 'Leviathan'),
      date: T('1651', '1651'),
      kind: 'written',
      subject: T('Siyasi fəlsəfə, din, insan təbiəti', 'Political philosophy, religion, human nature'),
      about: T('Təbii vəziyyət, təbiət qanunları və mütləq suverenlik haqqında baş əsəri; Paris sürgünündə yazılıb.', 'His major work on the state of nature, the laws of nature and absolute sovereignty, written in exile in Paris.'),
      cite: ['sep', 'pol'],
    },
    {
      title: T('Cisim haqqında', 'De Corpore'),
      date: T('1655', '1655'),
      kind: 'written',
      subject: T('Məntiq, metod, fizika', 'Logic, method, physics'),
      about: T('Elmi biliyi nəticələri onların təsiredici səbəbləri ilə bilmək kimi izah edir.', 'Explains scientific knowledge as knowing effects through their efficient causes.'),
      cite: ['sep'],
    },
    {
      title: T('İnsan haqqında', 'De Homine'),
      date: T('1658', '1658'),
      kind: 'written',
      subject: T('İnsan təbiəti', 'Human nature'),
      about: T('Onun fəlsəfi sisteminin insana həsr olunmuş hissəsi.', 'The part of his philosophical system devoted to human beings.'),
      cite: ['sep'],
    },
    {
      title: T('Behemot', 'Behemoth'),
      kind: 'written',
      subject: T('Tarix və siyasət', 'History and politics'),
      about: T('Ölümündən sonra nəşr olunub.', 'Published posthumously.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'influenced',
      name: T('Leybnis', 'Leibniz'),
      why: T('Hobbsla geniş polemika aparıb və düşüncənin hesablama olduğu fikrini inkişaf etdirib.', 'Engaged with Hobbes extensively and developed the idea that reasoning is computation.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      person: 'hume',
      why: T('SEP-ə görə Lokk və Hyum Hobbsun bir neçə mövzusunu inkişaf etdiriblər.', 'According to the SEP, Locke and Hume developed several Hobbesian themes.'),
      cite: ['sep'],
    },
    {
      kind: 'similar',
      person: 'rawls',
      why: T('Fikir oxşarlığı: hər ikisi siyasi hakimiyyəti rasional şəxslərin razılığı ilə əsaslandırır, amma Rouls mütləq hakimiyyətə yox, ədalət prinsiplərinə gəlir.', 'A likeness: both ground political authority in the agreement of rational persons, but Rawls arrives at principles of justice, not absolute power.'),
    },
  ],
  critiques: [
    {
      title: T('“Üsyançının katexizisi”', 'A “Rebell’s Catechism”'),
      objection: T(
        'Təbəələr özünümüdafiə hüququnu və bəzi azadlıqları saxlayırlar; bu isə mütləq suverenlik ideyası ilə çətin uzlaşır. Yepiskop Bramhol *Leviafan*ı “üsyançının katexizisi” adlandırıb; bəzi tədqiqatçılar bunu nəzəriyyənin mərkəzi zəifliyi sayır.',
        'Subjects keep a right of self-defence and certain liberties, which sits uneasily with absolute sovereignty. Bishop Bramhall called *Leviathan* a “Rebell’s Catechism”, and some scholars see this as the theory’s central weakness.',
      ),
      cite: ['pol'],
    },
    {
      title: T('Ateizm ittihamı', 'The charge of atheism'),
      objection: T(
        'Hobbs vəhyə və möcüzələrə skeptik yanaşıb, sonralar Tanrını cismani ruh kimi təsvir edib. Onu tez-tez ateizmdə ittiham ediblər; bəzi tədqiqatçılar onun Tanrıya inancını pərdə sayır.',
        'Hobbes was sceptical of revelation and miracles and later described God as a corporeal spirit. He was often accused of atheism, and some scholars argue his professed belief in God was a cover.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Zəif materializm arqumentləri', 'Weak arguments for materialism'),
      objection: T(
        'SEP qeyd edir ki, Hobbsun qeyri-maddi ağıl ideyasına qarşı arqumentləri çox vaxt zəif sayılır. Kadvort, Henri Mor və Marqaret Kavendiş onun tənqidçiləri arasında olub.',
        'The SEP notes that Hobbes’s arguments against immaterial minds are often seen as weak. Cudworth, Henry More and Margaret Cavendish were among his critics.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Stewart Duncan', title: 'Thomas Hobbes', container: 'Stanford Encyclopedia of Philosophy', date: '2009, rev. 2025', url: 'https://plato.stanford.edu/entries/hobbes/', accessed: ACC },
    { id: 'pol', kind: 'secondary', form: 'encyclopedia', author: 'Sharon A. Lloyd, Susanne Sreedhar', title: 'Hobbes’s Moral and Political Philosophy', container: 'Stanford Encyclopedia of Philosophy', date: '2002, rev. 2022', url: 'https://plato.stanford.edu/entries/hobbes-moral/', accessed: ACC },
  ],
}
