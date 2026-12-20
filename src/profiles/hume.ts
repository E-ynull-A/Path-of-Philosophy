import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'hume',
  intro: T(
    'Edinburqdan olan Şotlandiya Maarifçiliyi mütəfəkkiri. Səbəbiyyət və induksiya haqqında skeptik təhlilləri, “mən”in qavrayışlar dəstəsi olduğu fikri və əxlaqın ağıldan yox, hissdən gəldiyi tezisi ilə tanınır.',
    'A Scottish Enlightenment thinker from Edinburgh. He is known for his sceptical analyses of causation and induction, the view that the self is a bundle of perceptions, and the thesis that morality comes from sentiment rather than reason.',
  ),
  tradition: T('Şotlandiya Maarifçiliyi · empirizm', 'Scottish Enlightenment · empiricism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Devid Hyum 1711-ci ildə doğulub, 1729-da sinir böhranı keçirib. *İnsan təbiəti haqqında traktat*a 1734-də Fransada başlayıb (I–II kitablar 1739, III kitab 1740). 1745 və 1751-ci illərdə skeptik və ateist kimi şöhrəti qismən səbəb olmaqla universitet vəzifələrinə qəbul edilməyib; esseləri və *İngiltərə tarixi* fəlsəfəsindən daha uğurlu olub. 1776-da xərçəngdən vəfat edib.',
        'David Hume was born in 1711 and suffered a nervous breakdown in 1729. He began *A Treatise of Human Nature* in France in 1734 (Books 1–2 in 1739, Book 3 in 1740). In 1745 and 1751 he was denied academic posts, partly because of his reputation as a sceptic and atheist; his essays and *History of England* were more successful than his philosophy. He died of cancer in 1776.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Hyuma görə bütün sadə ideyalar təəssüratların surətidir. Bu prinsiplə o, səbəbiyyət, induksiya, “mən”, əxlaq və din haqqında adi inamlarımızın ağılla deyil, vərdiş və hisslə izah olunduğunu göstərir.',
        'For Hume all simple ideas are copies of impressions. With this principle he shows that our ordinary beliefs about causation, induction, the self, morality and religion are explained by custom and feeling rather than reason.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1711', '1711'), what: T('Edinburqda doğulur.', 'Born in Edinburgh.'), cite: ['sep'] },
        { when: T('1729', '1729'), what: T('Sinir böhranı keçirir.', 'Suffers a nervous breakdown.'), cite: ['sep'] },
        { when: T('1734', '1734'), what: T('Fransada *Traktat*a başlayır.', 'Begins the *Treatise* in France.'), cite: ['sep'] },
        { when: T('1739–1740', '1739–1740'), what: T('*Traktat* çıxır; Hyum onun “mətbəədən ölü doğulduğunu” deyir — SEP bunu mübaliğə sayır.', 'The *Treatise* appears; Hume says it fell “deadborn from the press” — the SEP calls this an exaggeration.'), cite: ['sep'] },
        { when: T('1745 · 1751', '1745 · 1751'), what: T('Universitet vəzifələrinə qəbul edilmir.', 'Denied academic posts.'), cite: ['sep'] },
        { when: T('1748 · 1751', '1748 · 1751'), what: T('*İnsan idrakı haqqında araşdırma* və *Əxlaq prinsipləri haqqında araşdırma* çıxır.', 'The *Enquiry concerning Human Understanding* and the *Enquiry concerning the Principles of Morals* appear.'), cite: ['sep'] },
        { when: T('1754–1762', '1754–1762'), what: T('*İngiltərə tarixi* çıxır.', 'The *History of England* appears.'), cite: ['sep'] },
        { when: T('1766', '1766'), what: T('Parisdəki xidmətindən sonra Russonu qonaq edir; münasibətləri pozulur.', 'After service in Paris, hosts Rousseau; their relationship sours.'), cite: ['sep'] },
        { when: T('1776', '1776'), what: T('Xərçəngdən vəfat edir.', 'Dies of cancer.'), cite: ['sep'] },
        { when: T('1779', '1779'), what: T('*Təbii din haqqında dialoqlar* ölümündən sonra çıxır.', 'The *Dialogues concerning Natural Religion* appear posthumously.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Təəssürat və ideya', 'Impressions and ideas') },
    {
      type: 'p',
      text: T(
        'Qavrayışlar ya təəssüratdır (hiss və refleksiya), ya da daha zəif ideya. Sadə ideyalar sadə təəssüratların surətidir; ideyalar oxşarlıq, yaxınlıq və səbəbiyyətlə bir-birinə bağlanır. Bilik iki növdür: ideyalar arasındakı münasibətlər və fakt məsələləri (“Hyum çəngəli”).',
        'Perceptions are either impressions (sensations and reflections) or fainter ideas. Simple ideas copy simple impressions; ideas link through resemblance, contiguity and causation. Knowledge divides into relations of ideas and matters of fact (“Hume’s fork”).',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Səbəbiyyət və induksiya', 'Causation and induction') },
    {
      type: 'p',
      text: T(
        'Zəruri əlaqə ideyası obyektlərdə müşahidə olunmur; o, təkrar müşahidədən sonra zehnin gözləntisindən yaranır. Ağıl gələcəyin keçmişə bənzəyəcəyini əsaslandıra bilmir; induktiv nəticələrimizi vərdiş izah edir.',
        'The idea of necessary connection is not observed in objects; it arises from the mind’s expectation after repeated observation. Reason cannot justify the assumption that the future will resemble the past; custom explains our inductive inferences.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Ehtiraslar və əxlaq', 'Passions and morals') },
    {
      type: 'p',
      text: T(
        'Ağıl tək başına əməli hərəkətə gətirə bilmir və ehtirasa qarşı çıxa bilmir. Əxlaqi fərqlər ağıldan deyil, hissdən gəlir; ədalət insan razılaşmasından doğan süni fəzilətdir. Hyum adətən faydalı və ya xoş xarakter xüsusiyyətlərinə yönələn fəzilət etikası kimi oxunur.',
        'Reason alone cannot motivate action and cannot oppose passion. Moral distinctions come from sentiment, not reason; justice is an artificial virtue arising from human convention. Hume is generally read as a virtue ethicist focused on traits that are useful or agreeable.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Din', 'Religion') },
    {
      type: 'p',
      text: T(
        'Möcüzəyə inanmaq üçün şahidlik möcüzənin özündən daha az ehtimal olunan olmalıdır. *Dialoqlar*da skeptik Filon Tanrının varlığına dair dizayn arqumentlərini tənqid edir.',
        'To believe a miracle, the testimony would have to be such that its falsehood was more improbable than the miracle. In the *Dialogues* the sceptic Philo criticises design arguments for God’s existence.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'causation',
      term: 'necessary connexion',
      name: T('Səbəbiyyət — vərdişdir', 'Causation as custom'),
      short: T('Zəruri əlaqəni obyektdə görmürük; onu zehin gözləyir.', 'We do not see necessary connection in objects; the mind expects it.'),
      detail: T(
        'Bir bilyard topu digərinə dəyəndə yalnız ardıcıllıq görürük. Təkrar müşahidədən sonra zehin birincidən ikincini gözləməyə öyrəşir və “zəruri əlaqə” ideyası bu gözləntidən yaranır. Hyum səbəbin iki tərifini verir; onların necə əlaqələndiyi mübahisəlidir.',
        'When one billiard ball strikes another we see only succession. After repeated observation the mind grows used to expecting the second from the first, and the idea of “necessary connection” arises from that expectation. Hume gives two definitions of cause; how they relate is debated.',
      ),
      context: T('*Traktat* və birinci *Araşdırma*da işlənib.', 'Worked out in the *Treatise* and the first *Enquiry*.'),
      example: T(
        'Düyməni basanda zəngin çalınmasını gözləyirik, amma əlaqənin özünü heç vaxt görmürük. (Bu nümunə bu səhifə üçün yazılıb.)',
        'We expect the bell to ring when we press the button, yet we never see the connection itself. (This example was written for this page.)',
      ),
      role: T('Onun ən təsirli tezisi.', 'His most influential thesis.'),
      related: ['induction', 'bundle'],
      cite: ['sep'],
    },
    {
      id: 'induction',
      term: 'problem of induction',
      name: T('İnduksiya problemi', 'The problem of induction'),
      short: T('Gələcəyin keçmişə bənzəyəcəyini ağılla sübut etmək olmur.', 'Reason cannot prove that the future will resemble the past.'),
      detail: T(
        'Hər səhər günəşin doğacağına inanırıq, amma bunun üçün yalnız keçmiş təcrübəmiz var. Keçmişdən gələcəyə keçidi əsaslandırmaq üçün təbiətin bərabər davam edəcəyini fərz etməliyik — bunu isə yenə təcrübə ilə “sübut” etmək dairəvi olardı. İnduktiv nəticələrimizi vərdiş izah edir.',
        'We believe the sun will rise each morning, but all we have is past experience. To move from past to future we must assume nature will continue uniformly — and “proving” that by experience would be circular. Custom explains our inductive inferences.',
      ),
      context: T('Elm fəlsəfəsinin hələ də müzakirə olunan problemi.', 'A problem still discussed in philosophy of science.'),
      example: T(
        'Hər gün yem gətirən fermerə öyrəşmiş toyuq son günü də eyni şeyi gözləyir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A chicken used to the farmer bringing food each day expects the same on its last day. (This example was written for this page.)',
      ),
      role: T('Empirik biliyin sərhədlərini göstərir.', 'Shows the limits of empirical knowledge.'),
      related: ['causation'],
      cite: ['sep'],
    },
    {
      id: 'bundle',
      term: 'bundle of perceptions',
      name: T('Mən — qavrayışlar dəstəsi', 'The self as a bundle of perceptions'),
      short: T('İçimizə baxanda “mən”i yox, yalnız qavrayışları tapırıq.', 'Looking inward we find not a self but only perceptions.'),
      detail: T(
        'Hər ideya bir təəssüratdan gəlməlidir, amma dəyişməz “mən” təəssüratı yoxdur. Ona görə mən qavrayışların dəstəsi və ya ardıcıllığıdır.',
        'Every idea must come from an impression, yet there is no impression of an unchanging self. So the self is a bundle or succession of perceptions.',
      ),
      context: T('Buddist [[g:anatta|anatta]] təlimi ilə tez-tez müqayisə olunur.', 'Often compared with the Buddhist doctrine of [[g:anatta|anatta]].'),
      example: T(
        'Özünü düşünəndə ağlına gələn yalnız hisslər, xatirələr və fikirlərdir — onların arxasında ayrıca nə isə görünmür. (Bu nümunə bu səhifə üçün yazılıb.)',
        'When you think of yourself, what comes are feelings, memories and thoughts — nothing separate behind them appears. (This example was written for this page.)',
      ),
      role: T('Şəxsi [[g:identity|eynilik]] mübahisələrinin mühüm mərhələsi.', 'An important stage in debates about personal [[g:identity|identity]].'),
      related: ['causation'],
      cite: ['sep'],
    },
    {
      id: 'sentiment',
      term: 'moral sentiment',
      name: T('Əxlaq hissdən gəlir', 'Morality from sentiment'),
      short: T('Ağıl əməli hərəkətə gətirmir; əxlaqi fərqlər hissdən doğur.', 'Reason does not move us to act; moral distinctions arise from feeling.'),
      detail: T(
        'Ağıl faktları və münasibətləri göstərir, amma tək başına heç bir əməli doğurmur və ehtirasla mübarizə apara bilmir. Pisliyi ağıl yox, hiss — simpatiya — tanıyır. Ədalət isə insan razılaşmasından doğan süni fəzilətdir.',
        'Reason shows facts and relations, but alone it produces no action and cannot fight a passion. Feeling — sympathy — rather than reason recognises vice. Justice is an artificial virtue arising from human convention.',
      ),
      context: T('Hyum ikinci *Araşdırma*nı ən yaxşı əsəri sayırdı.', 'Hume considered the second *Enquiry* his best work.'),
      example: T(
        'Zülm görəndə əvvəl qəzəb hiss edirik, sonra səbəbləri düşünürük. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Seeing cruelty, we first feel indignation and only then think about reasons. (This example was written for this page.)',
      ),
      role: T('Onun etikasının əsası.', 'The foundation of his ethics.'),
      related: ['g:virtue', 'g:compatibilism'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('İnsan təbiəti haqqında traktat', 'A Treatise of Human Nature'), date: T('1739–1740', '1739–1740'), kind: 'written', subject: T('İdrak, ehtiraslar, əxlaq', 'Understanding, passions, morals'), about: T('Üç kitablıq ilk böyük əsəri.', 'His first major work, in three books.'), status: T('Hyum onu bu şəkildə nəşr etdiyinə peşman olub və oxucuları sonrakı əsərlərinə yönəldib.', 'Hume regretted publishing it as it was and urged readers to focus on his later works.'), cite: ['sep'] },
    { title: T('İnsan idrakı haqqında araşdırma', 'An Enquiry concerning Human Understanding'), date: T('1748', '1748'), kind: 'written', subject: T('Bilik, səbəbiyyət, möcüzələr', 'Knowledge, causation, miracles'), about: T('SEP-ə görə *Traktat*ın sadəcə populyar versiyası deyil.', 'According to the SEP, not simply a popularised version of the *Treatise*.'), cite: ['sep'] },
    { title: T('Əxlaq prinsipləri haqqında araşdırma', 'An Enquiry concerning the Principles of Morals'), date: T('1751', '1751'), kind: 'written', subject: T('Etika', 'Ethics'), about: T('Hyumun özünün ən yaxşı əsəri saydığı kitab.', 'The book Hume considered his best work.'), cite: ['sep'] },
    { title: T('İngiltərə tarixi', 'The History of England'), date: T('1754–1762', '1754–1762'), kind: 'written', subject: T('Tarix', 'History'), about: T('Sağlığında fəlsəfəsindən daha uğurlu olub.', 'More successful in his lifetime than his philosophy.'), cite: ['sep'] },
    { title: T('Təbii din haqqında dialoqlar', 'Dialogues concerning Natural Religion'), date: T('1779 (ölümündən sonra)', '1779 (posthumous)'), kind: 'written', subject: T('Din fəlsəfəsi', 'Philosophy of religion'), about: T('Skeptik Filon dizayn arqumentlərini tənqid edir.', 'The sceptic Philo criticises design arguments.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'predecessor', person: 'hobbes', why: T('SEP-ə görə Lokk və Hyum Hobbsun bir neçə mövzusunu inkişaf etdiriblər.', 'According to the SEP, Locke and Hume developed several Hobbesian themes.'), cite: ['hob'] },
    { kind: 'similar', person: 'ghazali', why: T('Fikir oxşarlığı: hər ikisi səbəblə nəticə arasındakı zəruri əlaqənin müşahidədə görünmədiyini vurğulayıb.', 'A likeness: both stressed that a necessary connection between cause and effect is not observed.') },
    { kind: 'similar', person: 'buddha', why: T('Fikir oxşarlığı: dəyişməz “mən”in inkarı.', 'A likeness: the denial of an unchanging self.') },
    { kind: 'similar', person: 'bentham', why: T('Fikir oxşarlığı: Hyum fəzilətləri faydalı və xoş olmaları ilə ölçür; fayda anlayışı sonrakı utilitarizmdə mərkəzə keçir.', 'A likeness: Hume measures virtues by their being useful or agreeable; utility later becomes central in utilitarianism.') },
  ],
  critiques: [
    {
      title: T('Skeptisizm və naturalizm', 'Scepticism and naturalism'),
      objection: T(
        'Hyum xarici dünyaya və tək başına işləyən ağlın etibarlılığına şübhə edir, eyni zamanda insan təbiətinin elmini qurmaq istəyir. “Kemp Smit problemi” bu iki tərəfin necə uzlaşdığını soruşur.',
        'Hume doubts the external world and the reliability of reason pursued alone, yet he wants to build a science of human nature. The “Kemp Smith problem” asks how these two sides fit together.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Göy rəngin itmiş çaları', 'The missing shade of blue'),
      objection: T(
        'Hyumun özü surət prinsipinə əks-nümunə gətirir: heç görmədiyi göy çalarını təsəvvür edə bilən adam. Bu, ideyaların hamısının təəssüratlardan gəldiyi tezisini zəiflədir.',
        'Hume himself gives a counterexample to the copy principle: someone who can imagine a shade of blue they have never seen. This weakens the thesis that all ideas come from impressions.',
      ),
      reply: T('Hyum bunu qaydanı dəyişməyə dəyməyən qeyri-adi hal sayır.', 'Hume treats it as an unusual case not worth changing the rule for.'),
      cite: ['sep'],
    },
    {
      title: T('Skeptik və ateist şöhrəti', 'A reputation as sceptic and atheist'),
      objection: T(
        'Müasirləri onu skeptik və ateist sayıblar və bu, qismən onun iki dəfə universitet vəzifəsinə qəbul edilməməsinə səbəb olub.',
        'His contemporaries regarded him as a sceptic and atheist, which was partly why he was twice denied an academic post.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Hsueh Qu, Elizabeth S. Radcliffe', title: 'David Hume', container: 'Stanford Encyclopedia of Philosophy', date: '2026', url: 'https://plato.stanford.edu/entries/hume/', accessed: ACC },
    { id: 'hob', kind: 'secondary', form: 'encyclopedia', author: 'Stewart Duncan', title: 'Thomas Hobbes', container: 'Stanford Encyclopedia of Philosophy', date: '2009, rev. 2025', url: 'https://plato.stanford.edu/entries/hobbes/', accessed: ACC },
  ],
}
