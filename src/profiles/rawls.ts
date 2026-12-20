import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'rawls',
  intro: T(
    'Amerikalı siyasi filosof, liberal ənənənin XX əsrdəki ən təsirli nümayəndələrindən biri. *Ədalət nəzəriyyəsi*ndə “ədalət — hakkaniyyət kimi” konsepsiyasını, “ilkin vəziyyət” və “cəhalət pərdəsi” düşüncə təcrübəsini işləyib; sonralar *Siyasi liberalizm*də müxtəlif dünyagörüşlü cəmiyyətdə legitimlik sualını araşdırıb.',
    'An American political philosopher in the liberal tradition. In *A Theory of Justice* he developed “justice as fairness” and the thought experiment of the “original position” behind a “veil of ignorance”; later, in *Political Liberalism*, he examined legitimacy in a society of diverse worldviews.',
  ),
  tradition: T('Siyasi fəlsəfə · liberalizm', 'Political philosophy · liberalism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Con Rouls 1921-də Baltimorda doğulub, 2002-də vəfat edib. Prinston, Kornell və Oksfordda oxuyub, Kornell və MIT-də dərs deyib, 1962-də Harvarda keçib və orada otuz ildən çox çalışıb. İkinci Dünya müharibəsində xidmət edərkən xristian imanını itirib; sonralar Vyetnam çağırışına qara və yoxsul amerikalılara qarşı ayrı-seçkilik etdiyi üçün etiraz edib.',
        'John Rawls was born in Baltimore in 1921 and died in 2002. He studied at Princeton, Cornell and Oxford, taught at Cornell and MIT, and joined Harvard in 1962, where he taught for over thirty years. He lost his Christian faith during his Second World War service and later opposed the Vietnam draft because it discriminated against Black and poor Americans.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Roulsa görə cəmiyyət azad və bərabər vətəndaşlar arasında ədalətli əməkdaşlıq sistemi olmalıdır. O, ədaləti hakkaniyyət kimi anlayışının utilitarizmdən üstün olduğunu müdafiə edib, həm laissez-faire kapitalizmini, həm də rifah dövlətini rədd edərək mülkiyyət sahibləri demokratiyasına və ya liberal sosializmə üstünlük verib.',
        'For Rawls society should be a fair system of cooperation among free and equal citizens. He argued that justice as fairness beats utilitarianism, and rejected both laissez-faire capitalism and the welfare state in favour of a property-owning democracy or liberal socialism.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1921', '1921'), what: T('Baltimorda doğulur.', 'Born in Baltimore.'), cite: ['sep'] },
        { when: T('İkinci Dünya müharibəsi', 'Second World War'), what: T('Hərbi xidmət zamanı xristian imanını itirir.', 'Loses his Christian faith during military service.'), cite: ['sep'] },
        { when: T('1962', '1962'), what: T('Kornell və MIT-dən sonra Harvarda keçir.', 'Joins Harvard after Cornell and MIT.'), cite: ['sep'] },
        { when: T('1971', '1971'), what: T('*Ədalət nəzəriyyəsi* çıxır.', '*A Theory of Justice* appears.'), cite: ['sep'] },
        { when: T('1993', '1993'), what: T('*Siyasi liberalizm* çıxır.', '*Political Liberalism* appears.'), cite: ['sep'] },
        { when: T('1999', '1999'), what: T('*Xalqların hüququ* çıxır.', '*The Law of Peoples* appears.'), cite: ['sep'] },
        { when: T('2001', '2001'), what: T('*Ədalət — hakkaniyyət kimi: yenidən ifadə* çıxır.', '*Justice as Fairness: A Restatement* appears.'), cite: ['sep'] },
        { when: T('2002', '2002'), what: T('Vəfat edir.', 'Dies.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Ədalətin iki prinsipi', 'The two principles of justice') },
    {
      type: 'p',
      text: T(
        'Birinci prinsip hamı üçün bərabər əsas azadlıqlara zəmanət verir. İkinci prinsip sosial və iqtisadi bərabərsizliklərə yalnız iki şərtlə yol verir: vəzifələr imkan bərabərliyi şəraitində hamıya açıq olmalı və bərabərsizlik ən az imkanlılara fayda verməlidir (“fərq prinsipi”).',
        'The first principle guarantees equal basic liberties for all. The second allows social and economic inequalities only if positions are open to all under fair equality of opportunity and the inequalities benefit the least advantaged (the “difference principle”).',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Siyasi liberalizm', 'Political liberalism') },
    {
      type: 'p',
      text: T(
        'Siyasi hakimiyyət yalnız vətəndaşların onun əsas qanunlarını ağlabatan şəkildə qəbul edə biləcəyi halda legitimdir. Vətəndaşların dünyagörüşləri fərqli olduğundan sabitlik “üst-üstə düşən konsensus”la təmin edilir: hər kəs ortaq siyasi konsepsiyanı öz səbəbləri ilə dəstəkləyir. Əsas qərarlar ictimai dəyər və meyarlarla — “ictimai ağılla” — əsaslandırılmalıdır.',
        'Political power is legitimate only when citizens can reasonably endorse its basic laws. Because citizens hold diverse worldviews, stability comes through an “overlapping consensus”: each supports a shared political conception for her own reasons. Fundamental decisions should be justified by public values and standards — “public reason”.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Xalqların hüququ', 'The law of peoples') },
    {
      type: 'p',
      text: T(
        'Beynəlxalq səviyyədə Rouls səkkiz prinsipdən ibarət çərçivə təklif edir: liberal və “layiqli” xalqları fərqləndirir, müdaxiləni yalnız ağır insan hüquqları pozuntuları ilə məhdudlaşdırır və çətin vəziyyətdəki cəmiyyətlərə yardımı tələb edir.',
        'Internationally Rawls proposes a framework of eight principles: it distinguishes liberal and “decent” peoples, limits intervention to grave human rights violations and requires assistance to burdened societies.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'veil',
      term: 'veil of ignorance',
      name: T('İlkin vəziyyət və cəhalət pərdəsi', 'The original position and the veil of ignorance'),
      short: T('Kim olacağını bilmədən cəmiyyətin qaydalarını seçmək.', 'Choosing society’s rules without knowing who you will be.'),
      detail: T(
        'Nümayəndələr ədalət prinsiplərini “cəhalət pərdəsi” arxasında seçirlər: təmsil etdikləri vətəndaşın sinfini, istedadını və digər xüsusiyyətlərini bilmirlər. Belə şəraitdə seçilən prinsiplər hakkaniyyətli sayılır.',
        'Representatives choose principles of justice behind a “veil of ignorance”: they do not know their citizen’s class, talents or other particulars. Principles chosen under such conditions count as fair.',
      ),
      context: T('*Ədalət nəzəriyyəsi* (1971). Bax: [[g:thought-experiment|düşüncə təcrübəsi]].', '*A Theory of Justice* (1971). See [[g:thought-experiment|thought experiment]].'),
      example: T(
        'Tortu kəsən adam sonuncu payı götürəcəksə, payları bərabər kəsməyə çalışır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'If the person cutting the cake gets the last slice, they try to cut it evenly. (This example was written for this page.)',
      ),
      role: T('Onun ən məşhur töhfəsi.', 'His best-known contribution.'),
      related: ['difference', 'g:thought-experiment'],
      cite: ['sep'],
    },
    {
      id: 'difference',
      term: 'difference principle',
      name: T('Fərq prinsipi', 'The difference principle'),
      short: T('Bərabərsizlik yalnız ən az imkanlılara fayda verirsə ədalətlidir.', 'Inequality is just only if it benefits the least advantaged.'),
      detail: T(
        'İkinci prinsipin bir hissəsi olaraq, sosial və iqtisadi bərabərsizliklər yalnız ən az imkanlı vətəndaşların vəziyyətini yaxşılaşdırdıqda qəbul edilir; bundan əlavə, vəzifələr imkan bərabərliyi şəraitində hamıya açıq olmalıdır.',
        'As part of the second principle, social and economic inequalities are acceptable only if they improve the position of the least advantaged; in addition, positions must be open to all under fair equality of opportunity.',
      ),
      context: T('Birinci prinsip — bərabər əsas azadlıqlar — ondan əvvəl gəlir.', 'The first principle — equal basic liberties — comes before it.'),
      example: T(
        'Həkimlərə daha yüksək maaş verilir, çünki bu, hamının, o cümlədən ən yoxsulların səhiyyəyə çıxışını yaxşılaşdırır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Doctors are paid more because it improves health care for everyone, the poorest included. (This example was written for this page.)',
      ),
      role: T('Onun bölüşdürücü ədalət nəzəriyyəsinin özəyi.', 'The core of his theory of distributive justice.'),
      related: ['veil'],
      cite: ['sep'],
    },
    {
      id: 'equilibrium',
      term: 'reflective equilibrium',
      name: T('Refleksiv tarazlıq', 'Reflective equilibrium'),
      short: T('Prinsipləri və konkret mühakimələri qarşılıqlı uyğunlaşdırmaq.', 'Adjusting principles and particular judgments to each other.'),
      detail: T(
        'Rouls inamları dəyişməz əsaslar üzərində qurmaq əvəzinə prinsiplərlə düşünülmüş mühakimələri ardıcıllığa çatana qədər qarşılıqlı düzəltməyi təklif edir.',
        'Instead of grounding beliefs in unrevisable foundations, Rawls proposes adjusting principles and considered judgments to each other until they cohere.',
      ),
      context: T('Etikada geniş yayılmış metod.', 'A widely used method in ethics.'),
      example: T(
        'Bir qaydanın aydın ədalətsiz nəticə verdiyini görüb qaydanı düzəltmək, yaxud qaydanın gücünü görüb ilk hissini yenidən düşünmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Seeing a rule yield a clearly unjust result and fixing the rule — or seeing the rule’s strength and rethinking your first feeling. (This example was written for this page.)',
      ),
      role: T('Onun fəlsəfi metodu.', 'His philosophical method.'),
      related: ['veil'],
      cite: ['sep'],
    },
    {
      id: 'consensus',
      term: 'overlapping consensus',
      name: T('Üst-üstə düşən konsensus', 'Overlapping consensus'),
      short: T('Fərqli dünyagörüşlü vətəndaşlar eyni siyasi prinsipləri öz səbəbləri ilə qəbul edir.', 'Citizens of different worldviews endorse the same political principles for their own reasons.'),
      detail: T(
        'Plüralist cəmiyyətdə hamının eyni dini və ya fəlsəfi baxışı bölüşməsi gözlənilə bilməz. Sabitlik ondan gəlir ki, hər kəs ortaq siyasi konsepsiyanı öz dünyagörüşünün içindən dəstəkləyir.',
        'In a pluralist society everyone cannot be expected to share one religious or philosophical view. Stability comes from each person supporting the shared political conception from within their own worldview.',
      ),
      context: T('*Siyasi liberalizm* (1993). Bax: [[g:pluralism|plüralizm]].', '*Political Liberalism* (1993). See [[g:pluralism|pluralism]].'),
      example: T(
        'Dindar da, ateist də söz azadlığını müdafiə edir — biri vicdan azadlığına, digəri ağılın müstəqilliyinə görə. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A believer and an atheist both defend free speech — one for freedom of conscience, the other for reason’s independence. (This example was written for this page.)',
      ),
      role: T('Onun gec dövr fəlsəfəsinin mərkəzi.', 'The centre of his later philosophy.'),
      related: ['equilibrium'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Ədalət nəzəriyyəsi', 'A Theory of Justice'), date: T('1971', '1971'), kind: 'written', subject: T('Ədalət', 'Justice'), about: T('Ədalət — hakkaniyyət kimi, ilkin vəziyyət və iki prinsip.', 'Justice as fairness, the original position and the two principles.'), cite: ['sep'] },
    { title: T('Siyasi liberalizm', 'Political Liberalism'), date: T('1993', '1993'), kind: 'written', subject: T('Legitimlik, plüralizm', 'Legitimacy, pluralism'), about: T('Üst-üstə düşən konsensus və ictimai ağıl.', 'Overlapping consensus and public reason.'), cite: ['sep'] },
    { title: T('Xalqların hüququ', 'The Law of Peoples'), date: T('1999', '1999'), kind: 'written', subject: T('Beynəlxalq ədalət', 'International justice'), about: T('Səkkiz prinsiplik beynəlxalq çərçivə.', 'An international framework of eight principles.'), cite: ['sep'] },
    { title: T('Ədalət — hakkaniyyət kimi: yenidən ifadə', 'Justice as Fairness: A Restatement'), date: T('2001', '2001'), kind: 'written', subject: T('Ədalət', 'Justice'), about: T('Nəzəriyyənin son təqdimatı.', 'A late restatement of the theory.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'similar', person: 'kant', why: T('Fikir oxşarlığı: muxtariyyət və insanları məqsəd kimi görmək ideyası.', 'A likeness: the ideas of autonomy and of persons as ends.') },
    { kind: 'similar', person: 'hobbes', why: T('Fikir oxşarlığı və fərqi: hər ikisi siyasi hakimiyyəti rasional razılaşma ilə əsaslandırır, amma fərqli nəticələrə gəlir.', 'A likeness and a difference: both ground political authority in rational agreement but reach different conclusions.') },
    { kind: 'predecessor', person: 'bentham', why: T('Rouls utilitarizmi əsas rəqib ənənə sayır və ümumi faydanın toplanması ideyasına etiraz edir.', 'Rawls treats utilitarianism as the main rival tradition and challenges the aggregation of total utility.'), cite: ['sep', 'bent'] },
    { kind: 'similar', person: 'mill', why: T('Fikir oxşarlığı: liberal azadlıqların müdafiəsi.', 'A likeness: the defence of liberal freedoms.') },
  ],
  critiques: [
    {
      title: T('Libertar etiraz', 'The libertarian objection'),
      objection: T(
        'Robert Nozikin libertar konsepsiyası bölüşdürücü ədalət əvəzinə fərdi azadlığı və mülkiyyəti önə çəkir; SEP Roulsun “ortaq tale” idealını Nozikin libertar azadlıq idealı ilə qarşılaşdırır.',
        'Robert Nozick’s libertarian conception puts individual liberty and property ahead of distributive justice; the SEP contrasts Rawls’s ideal of shared fate with Nozick’s ideal of libertarian freedom.',
      ),
      reply: T('Rouls cavab verir ki, Nozikin konsepsiyası vətəndaşlara azadlıqlarından istifadə üçün kifayət qədər vasitə təmin etmir və həddən artıq bərabərsizliyə yol verir — ona görə liberal siyasi konsepsiya sayılmır.', 'Rawls replies that Nozick’s conception does not ensure citizens sufficient means to use their liberties and permits excessive inequality — so it does not qualify as a liberal political conception.'),
      cite: ['sep'],
    },
    {
      title: T('Feminist və irq tənqidləri', 'Feminist and race critiques'),
      objection: T(
        'Roulsun nəzəriyyəsi feminist və irq perspektivlərindən də tənqid olunub; SEP əlavə ədəbiyyatda feminist tənqid toplularına (məs. Abbey, 2013) və Mills–Şelbi mübahisəsinə istinad edir.',
        'Rawls’s theory has also been criticised from feminist and race perspectives; the SEP’s further reading points to collections of feminist critiques (e.g. Abbey, 2013) and to the Mills–Shelby debate.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Leif Wenar', title: 'John Rawls', container: 'Stanford Encyclopedia of Philosophy', date: '2008, rev. 2025', url: 'https://plato.stanford.edu/entries/rawls/', accessed: ACC },
    { id: 'bent', kind: 'secondary', form: 'encyclopedia', author: 'James E. Crimmins', title: 'Jeremy Bentham', container: 'Stanford Encyclopedia of Philosophy', date: '2015, rev. 2026', url: 'https://plato.stanford.edu/entries/bentham/', accessed: ACC },
  ],
}
