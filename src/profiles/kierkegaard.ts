import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'kierkegaard',
  intro: T(
    'Danimarkalı filosof və dini yazıçı. Estetik, etik və dini həyat sferaları, iman, qorxu (həyəcan) və ümidsizlik haqqında təhlilləri ilə tanınır; çox vaxt təxəllüslərlə yazıb, ömrünün sonunda Danimarka dövlət kilsəsinə hücum edib.',
    'A Danish philosopher and religious writer. He is known for his analyses of the aesthetic, ethical and religious spheres of life, of faith, anxiety and despair; he often wrote under pseudonyms and at the end of his life attacked the Danish state church.',
  ),
  tradition: T('Ekzistensial fəlsəfə · xristian düşüncəsi', 'Existential philosophy · Christian thought'),
  overview: [
    {
      type: 'p',
      text: T(
        'Sören Kyerkeqor 5 may 1813-də Kopenhagendə yeddi uşağın ən kiçiyi kimi doğulub və 11 noyabr 1855-də, 42 yaşında orada vəfat edib. Kopenhagen universitetində ilahiyyat dərəcəsi və fəlsəfə magistri alıb; dissertasiyası Sokratla bağlı *İroniya anlayışı haqqında*dır (1841). Lüteran keşişliyinə hazırlaşsa da, heç vaxt təyin olunmayıb.',
        'Søren Kierkegaard was born on 5 May 1813 in Copenhagen, the youngest of seven children, and died there on 11 November 1855, aged 42. At the University of Copenhagen he took a theology degree and a *Magister* in philosophy; his dissertation, *On the Concept of Irony* (1841), dealt with Socrates. He trained for the Lutheran priesthood but was never ordained.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun mərkəzi sualı insanın necə özü ola biləcəyidir. Dini iman daxililik tələb edir; obyektiv, kənardan bilik kifayət deyil. Təxəllüslü əsərlər oxucunu fikirləri özünə mənimsəməyə təhrik etmək üçün “dolayı ünsiyyət” vasitəsidir.',
        'His central question is how a person can become a self. Religious faith requires inwardness; objective, detached knowledge is not enough. The pseudonymous works are a means of “indirect communication”, provoking readers to appropriate ideas for themselves.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('5 may 1813', '5 May 1813'), what: T('Kopenhagendə doğulur.', 'Born in Copenhagen.'), cite: ['sep'] },
        { when: T('1840–1841', '1840–1841'), what: T('Regina Olsenlə nişanlanır, sonra nişanı pozur; qısa müddət Berlində olur.', 'Becomes engaged to Regine Olsen, then breaks it off; spends a short time in Berlin.'), cite: ['sep'] },
        { when: T('1841', '1841'), what: T('*İroniya anlayışı haqqında* dissertasiyası.', 'Dissertation *On the Concept of Irony*.'), cite: ['sep'] },
        { when: T('1843', '1843'), what: T('*Ya o, ya bu* və *Qorxu və titrəmə* çıxır.', '*Either/Or* and *Fear and Trembling* appear.'), cite: ['sep'] },
        { when: T('1845–1846', '1845–1846'), what: T('“Korsar” hadisəsi: satirik hücumlar onu qapalı həyata itələyir.', 'The Corsair affair: satirical attacks make him reclusive.'), cite: ['sep'] },
        { when: T('1846 · 1849', '1846 · 1849'), what: T('*Yekun qeyri-elmi əlavə* və *Ölümcül xəstəlik* çıxır.', 'The *Concluding Unscientific Postscript* and *The Sickness unto Death* appear.'), cite: ['sep'] },
        { when: T('son iki ili', 'last two years'), what: T('Qəzetlərdə və *An* (*Øjeblikket*) broşüründə dövlət kilsəsinə hücum edir.', 'Attacks the state church in newspapers and in the pamphlet *The Moment*.'), cite: ['sep'] },
        { when: T('11 noyabr 1855', '11 November 1855'), what: T('Küçədə yıxılır, bir neçə həftə sonra Kopenhagendə vəfat edir.', 'Collapses in the street and dies in Copenhagen weeks later.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Həyatın üç sferası', 'Three spheres of existence') },
    {
      type: 'p',
      text: T(
        'Estetik, etik və dini sferalar insan həyatını anlamağın yollarıdır. Estetik həyat cansıxıcılıqdan qaçmaq və tamaşaçı kimi kənarda durmaq üzərində qurulub; etik həyat öhdəliklər və seçimə əsaslanır (səsi Hakim Vilhelmdir); dini həyatda isə immanent dindarlıq (A) xristianlıqdan (B) fərqləndirilir. Sferalar arasında keçid avtomatik deyil, nailiyyətdir.',
        'The aesthetic, ethical and religious spheres are ways of understanding human life. Aesthetic life is organised around avoiding boredom and keeping a detached, spectator’s stance; ethical life rests on commitment and choice (its voice is Judge William); religious life distinguishes immanent religiousness (A) from Christianity (B). Moving between spheres is an achievement, not automatic.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('İman və İbrahim', 'Faith and Abraham') },
    {
      type: 'p',
      text: T(
        '*Qorxu və titrəmə* İbrahim hekayəsi və “etikanın teleoloji təxirə salınması” vasitəsilə imanı araşdırır; iman cəngavərini sonsuz imtinadan fərqləndirir.',
        '*Fear and Trembling* explores faith through Abraham and the “teleological suspension of the ethical”, contrasting the knight of faith with infinite resignation.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Mən, ümidsizlik və həyəcan', 'Self, despair and anxiety') },
    {
      type: 'p',
      text: T(
        'Mən özü olmalı və son Başqası — Tanrı — ilə münasibət qurmalı olan bir sintezdir; ümidsizlik buna çatmamaqdır. *Həyəcan anlayışı* həyəcanı azadlıqla bağlayır.',
        'The self is a synthesis that must become itself and relate to an ultimate other, God; despair is the failure to do so. *The Concept of Anxiety* links anxiety to freedom.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'spheres',
      term: 'Existens-Sphærer',
      name: T('Estetik, etik, dini', 'Aesthetic, ethical, religious'),
      short: T('Həyat üç fərqli tərzdə yaşana bilər.', 'Life can be lived in three different ways.'),
      detail: T(
        'Estetik insan cansıxıcılıqdan qaçır və həyata tamaşaçı kimi baxır. Etik insan öhdəlik götürür və seçir. Dini sfera daxililik tələb edir. Estetik heç vaxt tam tərk edilmir.',
        'The aesthete flees boredom and watches life as a spectator. The ethical person takes on commitments and chooses. The religious sphere requires inwardness. The aesthetic is never fully left behind.',
      ),
      context: T('*Ya o, ya bu* və *Yekun əlavə*də işlənib.', 'Worked out in *Either/Or* and the *Postscript*.'),
      example: T(
        'Daim yeni əyləncə axtaran adamla verdiyi sözə sadiq qalan adamın həyat fərqi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The difference between a life always chasing new amusement and one faithful to its promises. (This example was written for this page.)',
      ),
      role: T('Onun ekzistensial antropologiyasının çərçivəsi.', 'The frame of his existential anthropology.'),
      related: ['faith', 'despair', 'g:existentialism'],
      cite: ['sep'],
    },
    {
      id: 'faith',
      term: 'Troens Ridder',
      name: T('İman cəngavəri', 'The knight of faith'),
      short: T('İman etikanın ümumi qaydalarından da yuxarı qalxa bilər.', 'Faith may rise even above the universal rules of ethics.'),
      detail: T(
        'İbrahim oğlunu qurban verməyə hazır olanda etikanın ümumi tələbi ilə Tanrıya münasibəti arasında qalır. Kyerkeqor buna “etikanın teleoloji təxirə salınması” deyir və iman cəngavərini hər şeydən imtina edən “sonsuz imtina” cəngavərindən ayırır.',
        'When Abraham is ready to sacrifice his son, he stands between the universal demand of ethics and his relation to God. Kierkegaard calls this the “teleological suspension of the ethical” and distinguishes the knight of faith from the knight of infinite resignation.',
      ),
      context: T('*Qorxu və titrəmə* (1843).', '*Fear and Trembling* (1843).'),
      example: T(
        'Hamının ağılsızlıq saydığı bir vədə sadiq qalan adamın tənhalığı. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The loneliness of someone keeping a promise that everyone else thinks foolish. (This example was written for this page.)',
      ),
      role: T('Onun ən çox müzakirə olunan mövzusu.', 'His most discussed theme.'),
      related: ['spheres', 'g:fideism'],
      cite: ['sep'],
    },
    {
      id: 'despair',
      term: 'Fortvivlelse',
      name: T('Ümidsizlik — özü olmamaq', 'Despair as failing to be oneself'),
      short: T('Ümidsizlik əhval yox, mənin özünə uyğun gəlməməsidir.', 'Despair is not a mood but the self failing to match itself.'),
      detail: T(
        'Mən özü olmalı və Tanrı ilə münasibət qurmalı bir sintezdir. Buna çatmamaq ümidsizlikdir — insan bunu hiss etməsə belə.',
        'The self is a synthesis that must become itself and relate to God. Failing to do so is despair — even when one does not feel it.',
      ),
      context: T('*Ölümcül xəstəlik* (1849).', '*The Sickness unto Death* (1849).'),
      example: T(
        'Xarici uğurla dolu, amma heç vaxt öz seçimlərini etməmiş həyat. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A life full of outward success that has never made its own choices. (This example was written for this page.)',
      ),
      role: T('Ekzistensial psixologiyaya mühüm töhfə.', 'A major contribution to existential psychology.'),
      related: ['spheres', 'anxiety'],
      cite: ['sep'],
    },
    {
      id: 'anxiety',
      term: 'Angest',
      name: T('Həyəcan və azadlıq', 'Anxiety and freedom'),
      short: T('Həyəcan azadlığın imkanı qarşısındakı başgicəllənmədir.', 'Anxiety is bound up with the possibility of freedom.'),
      detail: T(
        '*Həyəcan anlayışı*nda Kyerkeqor həyəcanı azadlıqla bağlayır: seçim imkanı insanı həm cəlb edir, həm də qorxudur.',
        'In *The Concept of Anxiety* Kierkegaard links anxiety to freedom: the possibility of choice both attracts and frightens.',
      ),
      context: T('Sonrakı ekzistensializmə güclü təsir göstərən mövzu.', 'A theme that strongly shaped later existentialism.'),
      example: T(
        'Hər şeyi dəyişə biləcək bir qərar ərəfəsində hiss edilən narahatlıq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The unease before a decision that could change everything. (This example was written for this page.)',
      ),
      role: T('Azadlıq anlayışını hisslə bağlayır.', 'Ties the idea of freedom to lived feeling.'),
      related: ['despair', 'g:free-will'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('İroniya anlayışı haqqında', 'On the Concept of Irony'), date: T('1841', '1841'), kind: 'written', subject: T('Sokrat, ironiya', 'Socrates, irony'), about: T('Magistr dissertasiyası.', 'His Magister dissertation.'), cite: ['sep'] },
    { title: T('Ya o, ya bu', 'Either/Or'), date: T('1843', '1843'), kind: 'written', subject: T('Estetik və etik həyat', 'Aesthetic and ethical life'), about: T('Estetik və etik həyat baxışlarının qarşılaşdırılması; etik tərəfin səsi Hakim Vilhelmdir.', 'Sets aesthetic and ethical views of life against each other; Judge William voices the ethical.'), status: T('Təxəllüslə nəşr olunub.', 'Published pseudonymously.'), cite: ['sep'] },
    { title: T('Qorxu və titrəmə', 'Fear and Trembling'), date: T('1843', '1843'), kind: 'written', subject: T('İman, İbrahim', 'Faith, Abraham'), about: T('Etikanın teleoloji təxirə salınması və iman cəngavəri.', 'The teleological suspension of the ethical and the knight of faith.'), status: T('Təxəllüslə nəşr olunub.', 'Published pseudonymously.'), cite: ['sep'] },
    { title: T('Həyəcan anlayışı', 'The Concept of Anxiety'), kind: 'written', subject: T('Həyəcan, azadlıq, günah', 'Anxiety, freedom, sin'), about: T('Həyəcanı azadlıqla bağlayır.', 'Links anxiety to freedom.'), cite: ['sep'] },
    { title: T('Yekun qeyri-elmi əlavə', 'Concluding Unscientific Postscript'), date: T('1846', '1846'), kind: 'written', subject: T('Daxililik, subyektivlik, din', 'Inwardness, subjectivity, religion'), about: T('Dindarlıq A və B fərqi; imanın daxililik tələbi.', 'The distinction of religiousness A and B; faith’s demand for inwardness.'), cite: ['sep'] },
    { title: T('Ölümcül xəstəlik', 'The Sickness unto Death'), date: T('1849', '1849'), kind: 'written', subject: T('Mən və ümidsizlik', 'The self and despair'), about: T('Ümidsizliyin mənin özünə çata bilməməsi kimi təhlili.', 'An analysis of despair as the self’s failure to become itself.'), cite: ['sep'] },
    { title: T('An', 'The Moment'), original: 'Øjeblikket', kind: 'written', subject: T('Kilsə tənqidi', 'Critique of the church'), about: T('Danimarka dövlət kilsəsinə hücum edən broşür.', 'A pamphlet attacking the Danish state church.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'predecessor', person: 'socrates', why: T('Magistr dissertasiyası Sokrat və ironiya haqqındadır.', 'His Magister dissertation is about Socrates and irony.'), cite: ['sep'] },
    { kind: 'influence', name: T('Danimarka hegelçiləri', 'The Danish Hegelians'), why: T('SEP-in gətirdiyi tədqiqatlara görə onun əsas hədəfi Hegelin özü yox, Danimarka hegelçiləri idi.', 'Scholarship cited by the SEP argues that his main target was the Danish Hegelians rather than Hegel himself.'), cite: ['sep'] },
    { kind: 'similar', person: 'pascal', why: T('Fikir oxşarlığı: hər ikisi imanı rasional sübuta yox, şəxsi qərara və daxililiyə bağlayır.', 'A likeness: both tie faith to personal decision and inwardness rather than rational proof.') },
    { kind: 'similar', person: 'sartre', why: T('Fikir oxşarlığı: seçim, azadlıq və həyəcan mövzuları sonrakı ekzistensializmdə yenidən çıxış edir.', 'A likeness: the themes of choice, freedom and anxiety return in later existentialism.') },
  ],
  critiques: [
    {
      title: T('Fideizm?', 'Fideism?'),
      objection: T(
        'Bəziləri onun “ziddiyyət” dilini imanı ağıldan tamamilə ayıran fideizm kimi oxuyur. Pojman kimi tənqidçilər bu oxunuşu mübahisələndirir, başqaları isə “ziddiyyəti” uyğunsuzluq kimi şərh edir.',
        'Some read his language of “contradiction” as fideism, cutting faith off from reason. Critics such as Pojman dispute this reading, and others read the “contradiction” as incongruity.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Səmimi izah, yoxsa təqdimat?', 'Honest account or self-presentation?'),
      objection: T(
        'Bəziləri iddia edir ki, *Müəllif kimi fəaliyyətimə baxış* Kyerkeqorun oxucuların inanmasını istədiyi şeyi təqdim edir, səmimi izah deyil; yaradıcılığının iddia olunan vahidliyi mübahisəlidir. Bioqraflar arasında da kəskin fikir ayrılığı var: Louri sadiq, Qarff isə tənqidi yanaşır.',
        'Some argue that *The Point of View* presents what Kierkegaard wanted readers to believe rather than an honest account, and the claimed unity of his authorship is contested. Biographers also disagree sharply: Lowrie is devoted, Garff critical.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Meyarsız seçim', 'A criterionless choice'),
      objection: T(
        'MakIntayr iddia edib ki, estetik və etik həyat arasında seçim “meyarsız”dır. Hakim Vilhelmin adi ictimai normalara etibarının sadəlövh olub-olmadığı da sorğulanır.',
        'MacIntyre claimed that the choice between the aesthetic and the ethical is “criterionless”. Some also question whether Judge William’s trust in conventional social norms is naïve.',
      ),
      reply: T('SEP qeyd edir ki, MakIntayrın iddiası Kyerkeqor tədqiqatçıları tərəfindən əsasən rədd edilir.', 'The SEP notes that MacIntyre’s claim is largely rejected by Kierkegaard scholars.'),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'C. Stephen Evans', title: 'Søren Kierkegaard', container: 'Stanford Encyclopedia of Philosophy', date: '2023', url: 'https://plato.stanford.edu/entries/kierkegaard/', accessed: ACC },
  ],
}
