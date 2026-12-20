import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'pascal',
  intro: T(
    'Fransız riyaziyyatçısı, fiziki və xristian mütəfəkkiri. Hesablama maşını qurub, vakuum və hava təzyiqi təcrübələri aparıb; ölümündən sonra çıxan *Düşüncələr*dəki “mərc” arqumenti qərar nəzəriyyəsinin ilk töhfələrindən sayılır.',
    'A French mathematician, physicist and Christian thinker. He built a calculating machine and carried out experiments on air pressure; the “wager” in his posthumous *Pensées* is counted among the first contributions to decision theory.',
  ),
  tradition: T('Erkən Yeni dövr · xristian fəlsəfəsi · yansenizm', 'Early modern philosophy · Christian philosophy · Jansenism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Blez Paskal 19 iyun 1623-cü ildə Fransada, Klermonda doğulub. Yeganə formal təhsilini evdə riyaziyyatçı atası Etyendən alıb; zəif sağlamlığı həyatının çox hissəsini müəyyən edib. 19 avqust 1662-də, 39 yaşında Parisdə vəfat edib.',
        'Blaise Pascal was born on 19 June 1623 in Clermont, France. His only formal education came at home from his father Étienne, a mathematician; poor health shaped much of his life. He died in Paris on 19 August 1662, aged 39.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Avqustinin ardınca Paskal insan təbiətinin düşüşdən sonra pozulduğunu, xilasın tamamilə Tanrının lütfündən asılı olduğunu düşünürdü. Tanrının varlığının rasional sübutlarını rədd edir; iman ağlın dərk edə bilmədiyini qəbul edən bir hədiyyədir.',
        'Following Augustine, Pascal held that the Fall left human nature corrupt and that recovery depends entirely on God’s grace. He rejected rational proofs of God’s existence; faith is a gift that can accept what reason cannot grasp.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('19 iyun 1623', '19 June 1623'), what: T('Klermonda doğulur.', 'Born in Clermont.'), cite: ['sep'] },
        { when: T('1645', '1645'), what: T('Hesablama maşınının prototipini hazırlayır.', 'Develops a prototype calculating machine.'), cite: ['sep'] },
        { when: T('təx. 1646', 'c. 1646'), what: T('Yansenizmlə ilk dəfə tanış olur.', 'First encounters Jansenism.'), cite: ['sep'] },
        { when: T('1648', '1648'), what: T('Qohumu Floren Perye ilə Pyui-de-Dom dağında barometr təcrübələri aparılır.', 'Barometer experiments on the puy-de-Dôme are carried out with his brother-in-law Florin Périer.'), cite: ['sep'] },
        { when: T('23 noyabr 1654', '23 November 1654'), what: T('Güclü dini təcrübə gecəsi; onu *Memorial*da qeyd edir. Diqqəti dinə yönəlir.', 'A night of intense religious experience, recorded in the *Memorial*; his focus turns to religion.'), cite: ['sep'] },
        { when: T('1656–1657', '1656–1657'), what: T('*Əyalət məktubları*: Arnonu Sorbonna senzurasına qarşı müdafiə edir, yezuit əxlaq təlimini tənqid edir.', '*Provincial Letters*: defends Arnauld against Sorbonne censure and attacks Jesuit moral teaching.'), cite: ['sep'] },
        { when: T('19 avqust 1662', '19 August 1662'), what: T('Parisdə vəfat edir.', 'Dies in Paris.'), cite: ['sep'] },
        { when: T('1670', '1670'), what: T('*Düşüncələr* ölümündən sonra nəşr olunur.', 'The *Pensées* are published posthumously.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Ağlın sərhədləri', 'The limits of reason') },
    {
      type: 'p',
      text: T(
        'Paskal Tanrının varlığının rasional sübutlarını rədd edir. Ağıl bu məsələni həll edə bilmir; iman isə ağlın dərk edə bilmədiyini qəbul edən hədiyyədir.',
        'Pascal rejects rational proofs of God’s existence. Reason cannot settle the question; faith is a gift that accepts what reason cannot grasp.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('İnsanın böyüklüyü və səfaləti', 'Human greatness and wretchedness') },
    {
      type: 'p',
      text: T(
        '“Düşünən qamış” obrazı insanın zəifliyini və ləyaqətini birlikdə ifadə edir: insanın böyüklüyü öz səfalətini bilməsindədir.',
        'The image of the “thinking reed” expresses human fragility and dignity together: human greatness lies in knowing one’s wretchedness.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Mərc', 'The wager') },
    {
      type: 'p',
      text: T(
        'Ağıl Tanrının varlığını həll edə bilmədiyi halda belə mərc etmək məcburiyyətindəyik. Tanrının lehinə mərc hər halda ən azı eyni, Tanrı varsa isə daha yaxşı nəticə verir; sonsuz mükafat sonlu itki qarşısında dayanır. Arqument sübut yox, ehtiyatlılıq arqumentidir: Tanrının olduğunu deyil, inanmalı olduğumuzu göstərmək istəyir.',
        'Even though reason cannot settle whether God exists, we must wager. Wagering for God does at least as well in every case and better if God exists; an infinite reward stands against a finite cost. The argument is prudential, not evidential: it aims to show that we ought to believe, not that God exists.',
      ),
      cite: ['wager'],
    },
  ],
  ideas: [
    {
      id: 'wager',
      term: 'le pari',
      name: T('Paskalın mərci', 'Pascal’s wager'),
      short: T('Sonsuz mükafat qarşısında Tanrının lehinə mərc etmək ağıllıdır.', 'Facing infinite reward, it is rational to wager for God.'),
      detail: T(
        'Tanrının varlığının hər hansı müsbət, sonlu ehtimalı üçün Tanrının lehinə mərcin gözlənilən faydası ən yüksəkdir. Hakinq mərci qərar nəzəriyyəsinə “ilk yaxşı anlaşılmış töhfə” adlandırıb.',
        'For any positive, finite probability of God’s existence, wagering for God has the highest expected utility. Hacking called the wager “the first well-understood contribution to decision theory”.',
      ),
      context: T('*Düşüncələr*in 397-ci fraqmenti; SEP-ə görə o, artıq inanan birinə ünvanlanıb.', 'Fragment 397 of the *Pensées*; according to the SEP it addresses someone who already believes.'),
      example: T(
        'Hava proqnozu qeyri-müəyyəndir, amma çətiri götürmək az şey itirir, götürməmək isə çox şey. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The forecast is uncertain, but taking an umbrella costs little, while not taking it may cost a lot. (This example was written for this page.)',
      ),
      role: T('Onun ən məşhur arqumenti.', 'His most famous argument.'),
      related: ['as-if', 'reason'],
      cite: ['wager', 'sep'],
    },
    {
      id: 'as-if',
      term: 'abêtir',
      name: T('İnanırmış kimi davranmaq', 'Acting as if one believed'),
      short: T('İnanc iradə ilə yaranmır, amma əməllər ona yol aça bilər.', 'Belief cannot be willed, but actions can prepare the way.'),
      detail: T(
        'Paskal inanmaq istəyən, amma inana bilməyənə mərc edənlərdən öyrənməyi məsləhət görür: inanırmış kimi davranmaq — müqəddəs su götürmək, ibadət etdirmək — və inanca mane olan ehtirasları azaltmaq. SEP qeyd edir ki, bunlar iradə ilə edilə bilən əməllərdir.',
        'Pascal advises one who wants faith but cannot believe to learn from those who have wagered: act as if one believed — take holy water, have masses said — and lessen the passions that obstruct belief. The SEP notes that these are actions one can perform at will.',
      ),
      context: T('İnancın iradə ilə seçilə bilməməsi etirazına cavab.', 'A response to the objection that belief cannot be chosen at will.'),
      example: T(
        'Mütaliəni sevmək istəyən adamın hər gün on dəqiqə oxumağa başlaması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone who wants to love reading starting with ten minutes a day. (This example was written for this page.)',
      ),
      role: T('Mərci praktik həyata bağlayır.', 'Links the wager to practical life.'),
      related: ['wager'],
      cite: ['wager'],
    },
    {
      id: 'reed',
      term: 'roseau pensant',
      name: T('Düşünən qamış', 'The thinking reed'),
      short: T('İnsan zəifdir, amma öz zəifliyini bilir.', 'Humans are frail, but know their frailty.'),
      detail: T(
        'İnsan təbiətdə ən kövrək varlıqlardandır, amma düşünür. Onun böyüklüyü öz səfalətini dərk etməsindədir — bu, Paskalın insan varlığına baxışının özəyidir.',
        'Humans are among the frailest things in nature, yet they think. Their greatness lies in knowing their wretchedness — the core of Pascal’s view of human existence.',
      ),
      context: T('Avqustindən gələn pozulmuş insan təbiəti təlimi ilə bağlıdır.', 'Linked to the Augustinian doctrine of corrupt human nature.'),
      example: T(
        'Xəstəxanada öz ölümlülüyünü dərk edən adamın həyata daha dərin baxması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone in hospital, aware of their mortality, seeing life more deeply. (This example was written for this page.)',
      ),
      role: T('Onun antropologiyasının simvolu.', 'The emblem of his view of humanity.'),
      related: ['reason'],
      cite: ['sep'],
    },
    {
      id: 'reason',
      term: 'foi et raison',
      name: T('İman ağlın o tayında', 'Faith beyond reason'),
      short: T('Tanrının varlığı rasional sübutla yox, lütflə bilinir.', 'God is known through grace, not rational proof.'),
      detail: T(
        'Paskal Tanrının varlığının rasional sübutlarını rədd edir və imanı Tanrının hədiyyəsi sayır. Elmdə isə təcrübəyə və riyazi isbata yüksək qiymət verir.',
        'Pascal rejects rational proofs of God’s existence and treats faith as God’s gift. In science, by contrast, he prizes experiment and mathematical demonstration.',
      ),
      context: T('Dekart kimi rasionalistlərdən fərqli mövqe.', 'A position different from rationalists such as Descartes.'),
      example: T(
        'Riyazi teoremi isbat edən alimin həyatın mənası sualında isbatın kifayət etmədiyini görməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A scientist who proves theorems finding that proof is not enough for the question of life’s meaning. (This example was written for this page.)',
      ),
      role: T('Onun dini fəlsəfəsinin əsası.', 'The basis of his religious philosophy.'),
      related: ['wager', 'g:fideism'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Əyalət məktubları', 'Provincial Letters'), original: 'Les Provinciales', date: T('1656–1657', '1656–1657'), kind: 'letters', subject: T('Əxlaq ilahiyyatı, polemika', 'Moral theology, polemic'), about: T('Arnonun müdafiəsi və yezuit probabilizminin tənqidi.', 'A defence of Arnauld and a critique of Jesuit probabilism.'), cite: ['sep'] },
    { title: T('Düşüncələr', 'Pensées'), date: T('1670 (ölümündən sonra)', '1670 (posthumous)'), kind: 'compiled', subject: T('Din, insan təbiəti, mərc', 'Religion, human nature, the wager'), about: T('Xristianlığın müdafiəsi üçün qeydlər; mərc 397-ci fraqmentdədir.', 'Notes towards a defence of Christianity; the wager is in fragment 397.'), cite: ['sep'] },
    { title: T('Memorial', 'Memorial'), date: T('23 noyabr 1654', '23 November 1654'), kind: 'written', subject: T('Dini təcrübə', 'Religious experience'), about: T('Həmin gecənin dini təcrübəsinin qeydi.', 'A record of that night’s religious experience.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'teacher', name: T('Etyen Paskal', 'Étienne Pascal'), why: T('Atası; yeganə formal təhsilini ondan alıb.', 'His father, from whom he received his only formal education.'), cite: ['sep'] },
    { kind: 'predecessor', name: T('Avqustin', 'Augustine'), why: T('Pozulmuş insan təbiəti və lütf təlimini ondan götürüb.', 'He takes from him the doctrine of corrupt human nature and grace.'), cite: ['sep'] },
    { kind: 'similar', person: 'kierkegaard', why: T('Fikir oxşarlığı: hər ikisi imanı rasional sübuta deyil, şəxsi qərara və risk etməyə bağlayır.', 'A likeness: both tie faith to personal decision and risk rather than rational proof.') },
    { kind: 'similar', person: 'epictetus', why: T('Fikir oxşarlığı və gərginlik: Paskal stoik əxlaq idealını insan zəifliyi baxımından sorğulayıb.', 'A likeness and a tension: Pascal questioned the Stoic moral ideal in light of human frailty.') },
  ],
  critiques: [
    {
      title: T('Çoxlu tanrılar', 'Many gods'),
      objection: T(
        'Bir-birinə rəqib çoxlu teist fərziyyə eyni dərəcədə ciddi ola bilər; o zaman Paskalın qərar cədvəli natamamdır. SEP qeyd edir ki, Paskal özü də bir-birinə zidd çoxlu dinin olduğunu görürdü.',
        'Many rival theistic hypotheses may be equally live options, in which case Pascal’s decision table is incomplete. The SEP notes that Pascal himself saw many inconsistent religions.',
      ),
      cite: ['wager', 'sep'],
    },
    {
      title: T('Sonsuzluq problemləri', 'Problems with infinity'),
      objection: T(
        'Bəziləri sonsuz faydanın mənalı olmasına şübhə edir. Üstəlik, Tanrının lehinə yalnız müəyyən ehtimalla mərc edən “qarışıq strategiyalar” da sonsuz gözlənilən fayda verir; bu isə arqumentin seçimi yeganə etməsini zəiflədir.',
        'Some doubt that infinite utility makes sense. Moreover, “mixed strategies” that wager for God only with some probability also have infinite expected utility, which undermines the argument’s claim to single out one choice.',
      ),
      cite: ['wager'],
    },
    {
      title: T('İnanc və mənfəət', 'Belief and self-interest'),
      objection: T(
        'İnancı iradə ilə seçmək olmur; üstəlik, mənfəət üçün mərc etmək dindarlıqla uyğun gəlməyən eqoist motiv ola bilər. SEP də qeyd edir ki, mərc tək başına həqiqi iman yarada bilməz.',
        'Belief cannot be chosen at will; and wagering for gain may be a self-interested motive at odds with piety. The SEP also notes that a wager cannot by itself produce genuine faith.',
      ),
      reply: T('Paskal inanırmış kimi davranmağı məsləhət görür — bunlar iradə ilə edilə bilən əməllərdir.', 'Pascal advises acting as if one believed — actions one can perform at will.'),
      cite: ['wager', 'sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Desmond Clarke, William Wood', title: 'Blaise Pascal', container: 'Stanford Encyclopedia of Philosophy', date: '2007, rev. 2015', url: 'https://plato.stanford.edu/entries/pascal/', accessed: ACC },
    { id: 'wager', kind: 'secondary', form: 'encyclopedia', author: 'Alan Hájek', title: 'Pascal’s Wager', container: 'Stanford Encyclopedia of Philosophy', date: '1998, rev. 2022', url: 'https://plato.stanford.edu/entries/pascal-wager/', accessed: ACC },
  ],
}
