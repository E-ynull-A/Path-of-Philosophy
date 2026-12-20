import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'mill',
  intro: T(
    'İngilis filosofu və iqtisadçısı. *Azadlıq haqqında* əsərində cəmiyyətin fərdin azadlığına yalnız özünü qorumaq üçün müdaxilə edə biləcəyini müdafiə edib; *Utilitarizm*də həzzlərin keyfiyyətcə fərqləndiyini göstərib, qadınların bərabərliyi uğrunda çıxış edib.',
    'An English philosopher and economist. In *On Liberty* he argued that society may interfere with individual liberty only for self-protection; in *Utilitarianism* he held that pleasures differ in quality, and he campaigned for the equality of women.',
  ),
  tradition: T('Utilitarizm · liberalizm · empirizm', 'Utilitarianism · liberalism · empiricism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Con Stüart Mill 20 may 1806-da Londonun şimal ətrafı Pentonvildə, Bentamın yaxın müttəfiqi Ceyms Millin ailəsində doğulub. Atasının nəzarəti altında intensiv təhsil alıb, yunan dilinə üç yaşında başlayıb. Təxminən iyirmi yaşında “mənəvi böhran” keçirib və bu, onu Vordsvort, Kolric kimi romantik müəlliflərə yönəldib.',
        'John Stuart Mill was born on 20 May 1806 in Pentonville, then a northern suburb of London, to James Mill, a close ally of Bentham. He received an intensive education under his father’s supervision, beginning Greek at three. Around twenty he suffered a “mental crisis” that turned him towards Romantic writers such as Wordsworth and Coleridge.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Mill bütün biliyin müşahidə və təcrübədən gəldiyini, riyaziyyatın da induksiyaya söykəndiyini müdafiə edən naturalistdir. Etikada fayda prinsipini əsaslandırmağa çalışıb, siyasətdə isə fikir azadlığını və xarakter fərdiliyini müdafiə edib.',
        'Mill is a naturalist who held that all knowledge comes from observation and experience, mathematics included, which rests on induction. In ethics he tried to justify the principle of utility; in politics he defended freedom of thought and individuality of character.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('20 may 1806', '20 May 1806'), what: T('Pentonvildə (London) doğulur.', 'Born in Pentonville, London.'), cite: ['sep'] },
        { when: T('təx. 1826', 'c. 1826'), what: T('“Mənəvi böhran” keçirir.', 'Suffers a “mental crisis”.'), cite: ['sep'] },
        { when: T('1830', '1830'), what: T('Harriet Teylorla tanış olur.', 'Meets Harriet Taylor.'), cite: ['sep'] },
        { when: T('1843', '1843'), what: T('*Məntiq sistemi* çıxır.', 'The *System of Logic* appears.'), cite: ['sep'] },
        { when: T('1851', '1851'), what: T('Harriet Teylorla evlənir (onun əri 1849-da ölmüşdü).', 'Marries Harriet Taylor (her husband had died in 1849).'), cite: ['sep'] },
        { when: T('1858', '1858'), what: T('Təxminən 35 il işlədiyi Ost-Hind şirkətindən təqaüdə çıxır; Harriet vəfat edir.', 'Retires from the East India Company after almost 35 years; Harriet dies.'), cite: ['sep'] },
        { when: T('1859 · 1861', '1859 · 1861'), what: T('*Azadlıq haqqında* və *Utilitarizm* çıxır.', '*On Liberty* and *Utilitarianism* appear.'), cite: ['sep'] },
        { when: T('1865–1868', '1865–1868'), what: T('Vestminsterdən Liberal parlament üzvü.', 'Liberal MP for Westminster.'), cite: ['sep'] },
        { when: T('7 may 1873', '7 May 1873'), what: T('Avinyonda vəfat edir.', 'Dies in Avignon.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Təcrübə və induksiya', 'Experience and induction') },
    {
      type: 'p',
      text: T(
        'Bütün bilik müşahidə və təcrübədən gəlir. Görünməyən faktlara keçməyin yeganə əsaslı yolu sadalayıcı induksiyadır; Mill səbəbləri ayırd etmək üçün metodlar da təsvir edir. İdeyalar assosiasiya ilə bağlanan hiss təəssüratlarından yaranır.',
        'All knowledge comes from observation and experience. Enumerative induction is the only warranted way to infer unobserved facts; Mill also describes methods for isolating causes. Ideas arise from sense impressions linked by association.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Fayda və həzzin keyfiyyəti', 'Utility and the quality of pleasure') },
    {
      type: 'p',
      text: T(
        'Mill fayda prinsipini üç iddia ilə əsaslandırır: xoşbəxtlik arzu ediləndir, yeganə son arzu edilən odur və hər kəsin xoşbəxtliyi bərabər sayılır. Bəzi həzzlər keyfiyyətcə daha yüksəkdir — hər ikisini tanıyan səriştəli hakimlər onlara üstünlük verir.',
        'Mill argues for the principle of utility through three claims: happiness is desirable, it is the only thing ultimately desirable, and each person’s happiness counts equally. Some pleasures are higher in quality — competent judges who know both prefer them.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Azadlıq və bərabərlik', 'Liberty and equality') },
    {
      type: 'p',
      text: T(
        'Cəmiyyət fərdin azadlığına yalnız özünü qorumaq üçün müdaxilə edə bilər. Mill fikir və müzakirə azadlığını, xarakter fərdiliyini müdafiə edir; qadınların, o cümlədən evlilikdə tabeliyinə qarşı çıxır və onların siyasi bərabərliyini tələb edir.',
        'Society may interfere with an individual’s liberty only for self-protection. Mill defends freedom of thought and discussion and individuality of character; he argues against the subjection of women, including within marriage, and for their political equality.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'harm',
      term: 'harm principle',
      name: T('Zərər prinsipi', 'The harm principle'),
      short: T('Azadlığa müdaxilənin yeganə haqlı səbəbi başqalarını qorumaqdır.', 'The only valid reason to restrict liberty is to protect others.'),
      detail: T(
        '*Azadlıq haqqında* əsərində Mill cəmiyyətin fərdin azadlığına yalnız özünü qorumaq məqsədilə müdaxilə edə biləcəyini müdafiə edir.',
        'In *On Liberty* Mill holds that society may interfere with an individual’s liberty only for self-protection.',
      ),
      context: T('Liberal siyasi düşüncənin ən təsirli prinsiplərindən biri.', 'One of the most influential principles of liberal political thought.'),
      example: T(
        'Dövlət səni qeyri-sağlam yeməkdən çəkindirə bilər, amma qadağan edə bilməz; sərxoş sürücülüyü isə qadağan edə bilər. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The state may discourage you from unhealthy food but not ban it; it may ban drunk driving. (This example was written for this page.)',
      ),
      role: T('Onun siyasi fəlsəfəsinin özəyi.', 'The core of his political philosophy.'),
      related: ['speech', 'pleasures'],
      cite: ['sep'],
    },
    {
      id: 'speech',
      term: 'liberty of thought and discussion',
      name: T('Fikir və müzakirə azadlığı', 'Freedom of thought and discussion'),
      short: T('Fikirlər susdurulmamalı, sərbəst müzakirə olunmalıdır.', 'Opinions should not be silenced but freely discussed.'),
      detail: T(
        '*Azadlıq haqqında* fikir və müzakirə azadlığını və xarakter fərdiliyini müdafiə edir.',
        '*On Liberty* defends freedom of thought and discussion and individuality of character.',
      ),
      context: T('1859-da, Harriet Teylorun ölümündən bir il sonra çıxıb.', 'Published in 1859, a year after Harriet Taylor’s death.'),
      example: T(
        'Səhv saydığın fikri qadağan etmək yox, ona arqumentlə cavab vermək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Answering a view you think wrong with argument rather than banning it. (This example was written for this page.)',
      ),
      role: T('Söz azadlığı haqqında klassik arqument.', 'A classic argument for free speech.'),
      related: ['harm'],
      cite: ['sep'],
    },
    {
      id: 'pleasures',
      term: 'higher pleasures',
      name: T('Yüksək və aşağı həzzlər', 'Higher and lower pleasures'),
      short: T('Həzzlər yalnız miqdarca yox, keyfiyyətcə də fərqlənir.', 'Pleasures differ not only in quantity but in quality.'),
      detail: T(
        'Hər iki növ həzzi tanıyan səriştəli hakimlər bəzi həzzlərə daha çox üstünlük verir; Mill onları keyfiyyətcə yüksək sayır. Bu, Bentamın kəmiyyət hesabından fərqli addımdır.',
        'Competent judges who know both kinds prefer certain pleasures; Mill counts these as higher in quality. It is a step away from Bentham’s purely quantitative calculus.',
      ),
      context: T('*Utilitarizm* (1861). Bax: [[g:utilitarianism|utilitarizm]].', '*Utilitarianism* (1861). See [[g:utilitarianism|utilitarianism]].'),
      example: T(
        'Həm kitab oxumağı, həm də sonsuz ekran sürüşdürməyi tanıyan adamın birincisini daha dəyərli sayması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone who knows both reading and endless scrolling judging the first more valuable. (This example was written for this page.)',
      ),
      role: T('Utilitarizmi daha incə etik nəzəriyyəyə çevirmək cəhdi.', 'An attempt to make utilitarianism a more refined ethical theory.'),
      related: ['harm'],
      cite: ['sep'],
    },
    {
      id: 'equality',
      term: 'subjection of women',
      name: T('Qadınların bərabərliyi', 'The equality of women'),
      short: T('Qadınların tabeliyi, o cümlədən evlilikdə, ədalətsizdir.', 'The subjection of women, including in marriage, is unjust.'),
      detail: T(
        'Mill qadınların tabeliyinə, o cümlədən evlilik daxilində, qarşı çıxır və onların siyasi bərabərliyini müdafiə edir.',
        'Mill argues against the subjection of women, including within marriage, and for their political equality.',
      ),
      context: T('Bərabərlik tələbi ailə daxilindəki münasibətlərə də aiddir.', 'The demand for equality extends to relations within the family.'),
      example: T(
        'Bir peşəyə qəbulu cinsə görə deyil, bacarığa görə müəyyən etmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Deciding admission to a profession by ability, not by sex. (This example was written for this page.)',
      ),
      role: T('Feminist fəlsəfənin erkən kişi müdafiəçilərindən birinin töhfəsi.', 'A contribution to the early defence of women’s equality.'),
      related: ['harm'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Məntiq sistemi', 'A System of Logic'), date: T('1843', '1843'), kind: 'written', subject: T('Məntiq, induksiya, elm metodu', 'Logic, induction, scientific method'), about: T('İnduksiya və səbəbləri ayırd etmə metodları.', 'Induction and methods for isolating causes.'), cite: ['sep'] },
    { title: T('Azadlıq haqqında', 'On Liberty'), date: T('1859', '1859'), kind: 'written', subject: T('Siyasi fəlsəfə', 'Political philosophy'), about: T('Zərər prinsipi, fikir azadlığı və fərdilik.', 'The harm principle, freedom of thought and individuality.'), cite: ['sep'] },
    { title: T('Utilitarizm', 'Utilitarianism'), date: T('1861', '1861'), kind: 'written', subject: T('Etika', 'Ethics'), about: T('Fayda prinsipinin “sübutu” və yüksək həzzlər.', 'The “proof” of utility and higher pleasures.'), cite: ['sep'] },
    { title: T('Ser Uilyam Hamiltonun fəlsəfəsinin tədqiqi', 'An Examination of Sir William Hamilton’s Philosophy'), date: T('1865', '1865'), kind: 'written', subject: T('Bilik nəzəriyyəsi', 'Epistemology'), about: T('Biliyin nisbiliyi və assosiasiya psixologiyası.', 'The relativity of knowledge and associationist psychology.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'teacher', name: T('Ceyms Mill', 'James Mill'), why: T('Atası; onun intensiv təhsilinə rəhbərlik edib.', 'His father, who directed his intensive education.'), cite: ['sep'] },
    { kind: 'predecessor', person: 'bentham', why: T('Atası Bentamın yaxın müttəfiqi idi; Mill onun utilitarizmini keyfiyyət anlayışı ilə dəyişdirib.', 'His father was Bentham’s close ally; Mill reshaped Bentham’s utilitarianism with the idea of quality.'), cite: ['sep'] },
    { kind: 'influence', name: T('Harriet Teylor', 'Harriet Taylor'), why: T('1830-da tanış olub, 1851-də evləniblər.', 'They met in 1830 and married in 1851.'), cite: ['sep'] },
    { kind: 'similar', person: 'rawls', why: T('Fikir oxşarlığı və fərqi: hər ikisi liberal azadlıqları müdafiə edir, amma Rouls utilitarizmi tənqid edir.', 'A likeness and a difference: both defend liberal freedoms, but Rawls criticises utilitarianism.') },
  ],
  critiques: [
    {
      title: T('“Arzu edilən” və “arzu edilməyə layiq”', '“Desired” and “desirable”'),
      objection: T('C. E. Mur iddia edib ki, Millin fayda “sübutu” “arzu edilən” ilə “arzu edilməyə layiq” anlayışlarını qarışdırır.', 'G. E. Moore argued that Mill’s proof of utility confuses “desired” with “desirable”.'),
      cite: ['sep'],
    },
    {
      title: T('Yüksək həzzlər və hedonizm', 'Higher pleasures and hedonism'),
      objection: T('Yüksək həzzlər nəzəriyyəsi kifayət qədər dəqiq deyil və bəzi şərhçilərə görə hedonizmlə çətin uzlaşır.', 'The account of higher pleasures is underspecified, and some interpreters see it as strained against hedonism.'),
      cite: ['sep'],
    },
    {
      title: T('İnduksiyanın dairəviliyi', 'The circularity of induction'),
      objection: T('Millin induksiyanı əsaslandırması dairəvidir, amma o, bunun “özünü dəstəkləyən” olduğunu iddia edir. Naturalizmi də idealizmə meyli ilə çətin uzlaşır.', 'Mill’s justification of induction is circular, though he argues it is self-supporting. His naturalism also sits uneasily with his idealism.'),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Christopher Macleod', title: 'John Stuart Mill', container: 'Stanford Encyclopedia of Philosophy', date: '2016', url: 'https://plato.stanford.edu/entries/mill/', accessed: ACC },
  ],
}
