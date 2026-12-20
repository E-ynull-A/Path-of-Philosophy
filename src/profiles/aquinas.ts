import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'aquinas',
  intro: T(
    'Dominikan rahibi, orta əsrin ən təsirli ilahiyyatçı-filosoflarından biri. Aristotel fəlsəfəsini xristian ilahiyyatı ilə birləşdirib; *İlahiyyat külliyyatı* (*Summa theologiae*) onun ən düşünülmüş əsəridir.',
    'A Dominican friar and one of the most influential theologian-philosophers of the Middle Ages. He joined Aristotle’s philosophy to Christian theology; the *Summa theologiae* is his most considered work.',
  ),
  tradition: T('Sxolastika · Aristotelçilik · tomizm', 'Scholasticism · Aristotelianism · Thomism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Foma Akvinalı təxminən 1225-ci ildə İtaliyada, Akvino yaxınlığında doğulub. Uşaqlıqda Monte-Kassinoda, yeniyetməlikdə Neapolda oxuyub və orada dominikanların təsirinə düşüb. 19 yaşında ordenə daxil olub; valideynləri buna qarşı çıxıb onu bir il Rokkasekkada saxlayıblar. Kölndə Böyük Albertin yanında oxuyub, Parisdə ilahiyyat doktoru olub və orada iki dəfə dərs deyib.',
        'Thomas Aquinas was born around 1225 near Aquino in Italy. As a child he studied at Monte Cassino and as a teenager in Naples, where he came under the influence of the Dominicans. He joined the order at nineteen; his parents opposed it and confined him at Roccasecca for a year. He studied under Albert the Great in Cologne, earned his doctorate in theology in Paris and taught there in two terms.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Akvinalıya görə təbii ağıl Tanrının varlığını və bəzi sifətlərini sübut edə bilər, amma Üçlük kimi bəzi həqiqətlər yalnız vəhylə bilinir. Etikasında insan həyatı xoşbəxtliyə yönəlir, əxlaq isə təbii qanuna söykənir.',
        'For Aquinas natural reason can prove God’s existence and some of God’s attributes, but certain truths, such as the Trinity, are known only through revelation. In his ethics human life aims at happiness, and morality rests on natural law.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('təx. 1225', 'c. 1225'), what: T('Akvino yaxınlığında doğulur.', 'Born near Aquino.'), uncertain: true, cite: ['sep'] },
        { when: T('uşaqlıq–yeniyetməlik', 'childhood–teens'), what: T('Monte-Kassinoda, sonra Neapolda oxuyur.', 'Studies at Monte Cassino, then in Naples.'), cite: ['sep'] },
        { when: T('19 yaşında', 'aged nineteen'), what: T('Dominikan ordeninə daxil olur; ailəsi onu bir il Rokkasekkada saxlayır.', 'Joins the Dominicans; his family confines him at Roccasecca for a year.'), cite: ['sep'] },
        { when: T('sonra', 'later'), what: T('Kölndə Böyük Albertin yanında oxuyur.', 'Studies under Albert the Great in Cologne.'), cite: ['sep'] },
        { when: T('1256–1259', '1256–1259'), what: T('Parisdə ilahiyyat magistri kimi birinci dövr.', 'First term as master of theology in Paris.'), cite: ['sep'] },
        { when: T('1268–1272', '1268–1272'), what: T('Parisdə ikinci dövr; arada İtaliyada vəzifələr.', 'Second term in Paris, after posts in Italy.'), cite: ['sep'] },
        { when: T('1272–', '1272–'), what: T('Neapola gedir; təxminən il yarımdan sonra yazmağı dayandırır.', 'Moves to Naples; after about a year and a half he stops writing.'), cite: ['sep'] },
        { when: T('7 mart 1274', '7 March 1274'), what: T('Fossanova sisterian abbatlığında vəfat edir.', 'Dies at the Cistercian abbey of Fossanova.'), cite: ['sep'] },
        { when: T('1323', '1323'), what: T('Müqəddəs elan olunur.', 'Canonised.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('İman və ağıl', 'Faith and reason') },
    {
      type: 'p',
      text: T(
        'Ağıl Tanrının varlığını və sadəlik, kamillik kimi sifətlərini sübut edə bilər; Üçlük kimi həqiqətlər isə vəhy tələb edir. Tanrı haqqında biliyimiz analogiyadır: Tanrının yaxşı olduğunu deyə bilərik, amma bunun necə olduğunu tam dərk edə bilmərik.',
        'Reason can prove God’s existence and attributes such as simplicity and perfection; truths such as the Trinity require revelation. Our knowledge of God is analogical: we can say God is good without fully grasping how.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Yaradılış', 'Creation') },
    {
      type: 'p',
      text: T(
        'Dünya heçdən, azad şəkildə yaradılıb. Amma dünyanın başlanğıcı olub-olmadığını ağıl həll edə bilmir; bu sual imana aiddir.',
        'The world was created freely from nothing. But reason cannot settle whether the world had a beginning; that question rests on faith.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Forma, materiya və ruh', 'Form, matter and soul') },
    {
      type: 'p',
      text: T(
        'Substansiyalar substansial forma ilə ilkin materiyanın birləşməsidir; canlıların forması onların ruhudur. Akvinalı hər substansiyada yalnız bir substansial forma olduğunu müdafiə edib. İnsan ağlı külliləri dərk edə bilir, amma bilik hiss təcrübəsindən başlayır; o, bütün insanlar üçün vahid ağıl haqqında İbn Rüşdçü görüşü rədd edib.',
        'Substances combine substantial form and prime matter; the form of a living thing is its soul. Aquinas defended a single substantial form per substance. The human intellect grasps universals, yet knowledge begins in sense experience; he rejected the Averroist view of one possible intellect shared by all.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Xoşbəxtlik və təbii qanun', 'Happiness and natural law') },
    {
      type: 'p',
      text: T(
        'İnsan həyatının məqsədi xoşbəxtlikdir və o, əsasən Tanrının seyrindədir. Əxlaq ilk praktik prinsiplərə və anadangəlmə meyllərə söykənən təbii qanuna əsaslanır. Fəzilətlər — dörd əsas və teoloji fəzilətlər — əxlaqi əməl üçün zəruridir.',
        'The end of human life is happiness, found chiefly in the contemplation of God. Morality rests on natural law, grounded in first practical principles and innate inclinations. The virtues — the cardinal and the theological — are necessary for moral action.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'five-ways',
      term: 'quinque viae',
      name: T('Beş yol', 'The Five Ways'),
      short: T('Dəyişmə, səbəbiyyət və təsadüfilikdən İlk Səbəbə.', 'From change, causation and contingency to a first cause.'),
      detail: T(
        'Akvinalı Tanrının varlığını dünyada müşahidə olunan faktlardan çıxış edən beş arqumentlə əsaslandırır: dəyişən şeylər, səbəb zəncirləri və təsadüfi varlıqlar ilk səbəbə işarə edir. Bu, Anselmin anlayışdan çıxış edən arqumentindən fərqli yoldur.',
        'Aquinas argues for God’s existence in five arguments that start from observed facts: changing things, chains of causes and contingent beings point to a first cause. This differs from Anselm’s argument from a concept.',
      ),
      context: T('Təbii ağlın imkanlarına dair onun nikbin baxışının nümunəsi.', 'An instance of his confidence in what natural reason can do.'),
      example: T(
        'Hər domino daşını əvvəlki yıxır; bəs ilk daşı kim itələdi? (Bu nümunə bu səhifə üçün yazılıb.)',
        'Each domino is toppled by the one before; but who pushed the first? (This example was written for this page.)',
      ),
      role: T('Ən məşhur kosmoloji arqumentlərdən biri.', 'One of the best-known cosmological arguments.'),
      related: ['analogy', 'g:aquinas'],
      cite: ['sep', 'oa'],
    },
    {
      id: 'analogy',
      term: 'analogia',
      name: T('Tanrı haqqında analoji danışıq', 'Analogical talk of God'),
      short: T('“Tanrı yaxşıdır” doğrudur, amma bu yaxşılığın necəliyi bizdən gizlidir.', '“God is good” is true, but how God is good escapes us.'),
      detail: T(
        'Tanrıya aid sözlər nə tam eyni mənada (insan haqqında deyildiyi kimi), nə də tam fərqli mənada işlənir; analogiya yolu ilə işlənir. Ona görə də biz Tanrı haqqında doğru danışa bilərik, amma Onu tam dərk edə bilmərik.',
        'Words applied to God are used neither in exactly the same sense as of humans nor in a wholly different one, but analogically. So we can speak truly about God without fully grasping God.',
      ),
      context: T('Ağlın Tanrı haqqında nə qədər bilə biləcəyi sualına cavab.', 'An answer to how much reason can know of God.'),
      example: T(
        '“Sağlam” sözü həm insana, həm də yeməyə aid edilir — əlaqəli, amma eyni olmayan mənalarda. (Bu nümunə bu səhifə üçün yazılıb.)',
        '“Healthy” applies both to a person and to food — in related but not identical senses. (This example was written for this page.)',
      ),
      role: T('Onun ilahiyyat dilinin əsası.', 'The basis of his theological language.'),
      related: ['five-ways'],
      cite: ['sep'],
    },
    {
      id: 'natural-law',
      term: 'lex naturalis',
      name: T('Təbii qanun', 'Natural law'),
      short: T('Əxlaq insan təbiətinə və ağlın ilk prinsiplərinə söykənir.', 'Morality rests on human nature and reason’s first principles.'),
      detail: T(
        'Əxlaqi bilik ilk praktik prinsiplərdən və anadangəlmə meyllərdən çıxır. Fəzilətlər bu bilikləri əmələ çevirir; lütfdən gələn fəzilətlər üçün isə ilahi lütf lazımdır.',
        'Moral knowledge comes from first practical principles and innate inclinations. The virtues turn this knowledge into action; the infused virtues require divine grace.',
      ),
      context: T('Fəzilət etikası ilə birlikdə işləyir: qanun prinsipləri, fəzilət isə onları yaşamaq bacarığını verir.', 'It works together with virtue ethics: law gives the principles, virtue the ability to live by them.'),
      example: T(
        'Heç bir qanun yazılmasa da, uşağa qəsdən zərər vermənin pis olduğunu bilmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Knowing that deliberately harming a child is wrong even if no law were written. (This example was written for this page.)',
      ),
      role: T('Onun etikasının dayağı.', 'The foundation of his ethics.'),
      related: ['happiness', 'g:virtue'],
      cite: ['sep'],
    },
    {
      id: 'happiness',
      term: 'beatitudo',
      name: T('Xoşbəxtlik — Tanrının seyri', 'Happiness as contemplating God'),
      short: T('İnsanın son məqsədi Tanrını seyr etməkdir.', 'The final human end is the contemplation of God.'),
      detail: T(
        'Aristotel kimi Akvinalı da insan həyatının xoşbəxtliyə yönəldiyini qəbul edir, amma tam xoşbəxtliyi Tanrının seyrində görür. Fəzilətlər bu məqsədə aparan vərdişlərdir.',
        'Like Aristotle, Aquinas holds that human life aims at happiness, but he finds complete happiness in contemplating God. The virtues are the habits that lead there.',
      ),
      context: T('[[p:aristotle|Aristotelin]] [[g:eudaimonia|evdemoniya]] anlayışının xristian işlənməsi.', 'A Christian reworking of [[p:aristotle|Aristotle’s]] [[g:eudaimonia|eudaimonia]].'),
      example: T(
        'Sevdiyin musiqini dinləmək üçün bütün diqqətini ona vermək — Akvinalıya görə ən yüksək sevincin kiçik bənzəri. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Giving all your attention to music you love — for Aquinas, a faint likeness of the highest joy. (This example was written for this page.)',
      ),
      role: T('Onun etikasının son məqsədi.', 'The final goal of his ethics.'),
      related: ['natural-law'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('İlahiyyat külliyyatı', 'Summa theologiae'),
      kind: 'written',
      subject: T('İlahiyyat, fəlsəfə, etika', 'Theology, philosophy, ethics'),
      about: T('Onun ən düşünülmüş əsəri.', 'His most considered work.'),
      status: T('Tamamlanmamış qalıb.', 'Left unfinished.'),
      cite: ['sep'],
    },
    {
      title: T('Bütpərəstlərə qarşı külliyyat', 'Summa contra gentiles'),
      kind: 'written',
      subject: T('Ağıl yolu ilə xristian həqiqətləri', 'Christian truths by reason'),
      about: T('Onun iki böyük sistemli əsərindən biri.', 'One of his two great systematic works.'),
      cite: ['sep'],
    },
    {
      title: T('Varlıq və mahiyyət haqqında', 'On Being and Essence'),
      original: 'De ente et essentia',
      kind: 'written',
      subject: T('Metafizika', 'Metaphysics'),
      about: T('Qısa metafizik traktat.', 'A brief metaphysical treatise.'),
      cite: ['sep'],
    },
    {
      title: T('Mübahisəli suallar; Aristotel və Bibliya şərhləri', 'Disputed questions; commentaries on Aristotle and the Bible'),
      kind: 'written',
      subject: T('Müxtəlif mövzular', 'Various topics'),
      about: T('Universitet mübahisələrinin mətnləri və Aristotel ilə Bibliyaya geniş şərhlər.', 'Texts of university disputations and extensive commentaries on Aristotle and the Bible.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'teacher',
      name: T('Böyük Albert', 'Albert the Great'),
      why: T('Kölndə onun yanında oxuyub.', 'He studied under him in Cologne.'),
      cite: ['sep'],
    },
    {
      kind: 'predecessor',
      person: 'aristotle',
      why: T('Aristotelə şərhlər yazıb; forma–materiya və xoşbəxtlik anlayışları ondan gəlir.', 'He wrote commentaries on Aristotle; his notions of form and matter and of happiness come from him.'),
      cite: ['sep'],
    },
    {
      kind: 'predecessor',
      person: 'anselm',
      why: T('Anselmdən gələn ontoloji arqumenti tənqid edib.', 'He criticised the ontological argument descending from Anselm.'),
      cite: ['oa'],
    },
    {
      kind: 'influenced',
      name: T('Tomizm', 'Thomism'),
      why: T('Dominikan və Katolik düşüncəsinin mərkəzinə çevrilib; Papa XIII Leonun 1879-cu il ensiklikası XX əsrdə marağı yenidən canlandırıb.', 'Became central to Dominican and Catholic thought; Pope Leo XIII’s 1879 encyclical revived interest in the twentieth century.'),
      cite: ['sep'],
    },
  ],
  critiques: [
    {
      title: T('1277-ci il qadağaları', 'The condemnations of 1277'),
      objection: T(
        'Onun bəzi fikirləri, xüsusilə substansial forma və ilkin materiya haqqında, 1277-ci il Paris qadağalarının və Vilyam de la Mar kimi tənqidçilərin hədəfi olub.',
        'Several of his views, especially on substantial form and prime matter, were targeted by the 1277 Paris condemnations and by critics such as William de la Mare.',
      ),
      cite: ['sep'],
    },
    {
      title: T('İradə azaddırmı?', 'Is the will free?'),
      objection: T(
        'Akvinalı insan azadlığını israrla müdafiə edir, amma tədqiqatçılar hələ də mübahisə edirlər: onun fikrincə iradə qeyri-determinist idimi, yoxsa səbəbiyyət determinizmi ilə uyğun gəlirdimi? Mövqeyin qeyri-müəyyənliyi onun azadlıq nəzəriyyəsinin aydınlığını şübhə altına alır.',
        'Aquinas insists on human freedom, yet scholars still debate whether he thought the will indeterministic or compatible with causal determinism. This unclarity calls into question how clear his theory of freedom is.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Robert Pasnau', title: 'Thomas Aquinas', container: 'Stanford Encyclopedia of Philosophy', date: '2022', url: 'https://plato.stanford.edu/entries/aquinas/', accessed: ACC },
    { id: 'oa', kind: 'secondary', form: 'encyclopedia', author: 'Graham Oppy', title: 'Ontological Arguments', container: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/ontological-arguments/', accessed: ACC },
  ],
}
