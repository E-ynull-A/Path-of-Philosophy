import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'kant',
  intro: T(
    'Königsberqli alman filosofu. *Xalis ağlın tənqidi*ndə biliyimizin yalnız hadisələrə — şeylərin bizə göründüyü kimi — aid olduğunu göstərib; etikada isə əxlaq qanununu ağlın özünə verdiyi qanun, yəni muxtariyyət kimi əsaslandırıb.',
    'A German philosopher from Königsberg. In the *Critique of Pure Reason* he argued that our knowledge reaches only appearances — things as they appear to us; in ethics he grounded the moral law as a law reason gives itself, that is, as autonomy.',
  ),
  tradition: T('Maarifçilik · transsendental idealizm', 'Enlightenment · transcendental idealism'),
  overview: [
    {
      type: 'p',
      text: T(
        'İmmanuel Kant 22 aprel 1724-cü ildə Şərqi Prussiyada, Königsberqdə sənətkar ailəsində doğulub; valideynləri pietist idi. Königsberq universitetində oxuyub, altı il ev müəllimi işləyib, 1755–1770-ci illərdə maaşsız müəllim olub, sonra məntiq və metafizika kafedrasına təyin edilib. 1796-da dərsdən çəkilib və 12 fevral 1804-də, səksən yaşına az qalmış vəfat edib.',
        'Immanuel Kant was born on 22 April 1724 in Königsberg, East Prussia, into a family of artisans; his parents were Pietists. He studied at the University of Königsberg, worked six years as a private tutor, taught as an unsalaried lecturer from 1755 to 1770, and was then appointed to the chair of logic and metaphysics. He retired from teaching in 1796 and died on 12 February 1804, just short of his eightieth birthday.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'SEP insan muxtariyyətini Kantın tənqidi fəlsəfəsinin “əsas ideyası” adlandırır. Təfəkkür təbiətin ümumi qanunlarının mənbəyidir; ağıl özünə əxlaq qanununu verir və azadlıq əxlaqi məsuliyyətin şərtidir.',
        'The SEP calls human autonomy the “fundamental idea” of Kant’s critical philosophy. The understanding is the source of the general laws of nature; reason gives itself the moral law, and freedom is a presupposition of moral responsibility.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('22 aprel 1724', '22 April 1724'), what: T('Königsberqdə doğulur.', 'Born in Königsberg.'), cite: ['sep'] },
        { when: T('gəncliyi', 'youth'), what: T('Pietist Collegium Fridericianum məktəbində, sonra Königsberq universitetində oxuyur.', 'Attends the Pietist Collegium Fridericianum, then the University of Königsberg.'), cite: ['sep'] },
        { when: T('1754-ə qədər', 'to 1754'), what: T('Altı il ev müəllimi işləyir, sonra Königsberqə qayıdır.', 'Works six years as a private tutor, then returns to Königsberg.'), cite: ['sep'] },
        { when: T('1755–1770', '1755–1770'), what: T('Maaşsız müəllim kimi dərs deyir.', 'Teaches as an unsalaried lecturer.'), cite: ['sep'] },
        { when: T('1770', '1770'), what: T('Məntiq və metafizika kafedrasına təyin edilir.', 'Appointed to the chair of logic and metaphysics.'), cite: ['sep'] },
        { when: T('1781 · 1787', '1781 · 1787'), what: T('*Xalis ağlın tənqidi* və onun ikinci nəşri.', 'The *Critique of Pure Reason* and its second edition.'), cite: ['sep'] },
        { when: T('1785 · 1788 · 1790', '1785 · 1788 · 1790'), what: T('*Əxlaq metafizikasının əsaslandırılması*, *Praktik ağlın tənqidi*, *Mühakimə qabiliyyətinin tənqidi*.', '*Groundwork of the Metaphysics of Morals*, *Critique of Practical Reason*, *Critique of the Power of Judgment*.'), cite: ['sep'] },
        { when: T('1793', '1793'), what: T('*Yalnız ağıl hüdudlarında din* Prussiya kralının qınağına səbəb olur.', '*Religion within the Boundaries of Mere Reason* draws censure from the Prussian king.'), cite: ['sep'] },
        { when: T('1796', '1796'), what: T('Dərs deməkdən çəkilir.', 'Retires from teaching.'), cite: ['sep'] },
        { when: T('12 fevral 1804', '12 February 1804'), what: T('Vəfat edir.', 'Dies.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Kopernik çevrilişi', 'The Copernican revolution') },
    {
      type: 'p',
      text: T(
        'Kantın “Kopernik çevrilişi”ndə təcrübə zehnin a priori strukturlarına uyğunlaşır, əksinə yox. Ona görə təfəkkür təbiətin ümumi qanunlarının mənbəyidir.',
        'In Kant’s “Copernican revolution” experience conforms to the mind’s a priori structures, not the other way round. So the understanding is the source of the general laws of nature.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Hadisələr və özlüyündə şeylər', 'Appearances and things in themselves') },
    {
      type: 'p',
      text: T(
        'Biz yalnız hadisələri bilirik, özlüyündə şeyləri yox. Məkan və zaman insan seyrinin subyektiv formalarıdır. Bilik hadisələrlə məhdud olduğu üçün Tanrı, azadlıq və ölümsüzlüyə əxlaqi inam üçün yer qalır.',
        'We know only appearances, not things in themselves. Space and time are subjective forms of human intuition. Because knowledge is restricted to appearances, there is room for moral belief in God, freedom and immortality.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Kateqorik imperativ', 'The categorical imperative') },
    {
      type: 'p',
      text: T(
        'Ali əxlaq prinsipi kateqorik imperativdir — arzularımızdan asılı olmayaraq bütün rasional varlıqları bağlayan şərtsiz prinsip. Hipotetik imperativlər isə yalnız istədiyimiz məqsədlərə görə tətbiq olunur. Yalnız xoş niyyətli iradə qeyd-şərtsiz yaxşıdır.',
        'The supreme moral principle is the categorical imperative — an unconditional principle binding all rational agents regardless of their desires. Hypothetical imperatives apply only given ends we will. Only a good will is good without qualification.',
      ),
      cite: ['moral'],
    },
  ],
  ideas: [
    {
      id: 'ci',
      term: 'kategorischer Imperativ',
      name: T('Kateqorik imperativ', 'The categorical imperative'),
      short: T('Elə hərəkət et ki, maksimin ümumi qanun ola bilsin.', 'Act so that your maxim could be a universal law.'),
      detail: T(
        'İmperativin bir neçə forması var: ümumi qanun, insaniyyət (insanı yalnız vasitə yox, həm də məqsəd kimi görmək), muxtariyyət və məqsədlər səltənəti. Yalançı vəd mərkəzi nümunədir: ümumiləşdiriləndə ziddiyyət yaranır.',
        'The imperative has several formulas: universal law, humanity (treat humanity as an end, not merely as a means), autonomy, and the kingdom of ends. The lying promise is the central case: universalised, it produces a contradiction.',
      ),
      context: T('*Əsaslandırma*da (1785) işlənib. Bax: [[g:categorical|kateqorik imperativ]], [[g:deontology|deontologiya]].', 'Worked out in the *Groundwork* (1785). See [[g:categorical|categorical imperative]], [[g:deontology|deontology]].'),
      example: T(
        'Pul borc alıb qaytarmayacağını bilə-bilə “qaytaracağam” demək: hamı belə etsə, vəd anlayışı yox olar. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Borrowing money while promising to repay, knowing you will not: if everyone did this, promising itself would vanish. (This example was written for this page.)',
      ),
      role: T('Onun etikasının mərkəzi.', 'The centre of his ethics.'),
      related: ['good-will', 'autonomy'],
      cite: ['moral'],
    },
    {
      id: 'good-will',
      term: 'guter Wille',
      name: T('Xoş niyyətli iradə və borc', 'Good will and duty'),
      short: T('Əməlin dəyəri nəticəsində yox, borcdan edilməsindədir.', 'An act’s worth lies not in its results but in being done from duty.'),
      detail: T(
        'Yalnız xoş niyyətli iradə qeyd-şərtsiz yaxşıdır. Mənfəətdən, rəğbətdən və ya xoşbəxtlik istəyindən edilən, sadəcə borca uyğun gələn əməlin əxlaqi dəyəri yoxdur; borcdan hərəkət əxlaq qanununa hörmətdən hərəkət etməkdir.',
        'Only a good will is good without qualification. An act that merely conforms to duty out of self-interest, sympathy or desire for happiness has no moral worth; acting from duty means acting from respect for the moral law.',
      ),
      context: T('Borcdan hərəkət etmək əxlaq qanununa hörmətdən hərəkət etməkdir.', 'Acting from duty means acting from respect for the moral law.'),
      example: T(
        'Satıcı uşağa düzgün qalıq qaytarır — reputasiyası üçün, yoxsa düz olduğu üçün? (Bu nümunə bu səhifə üçün yazılıb.)',
        'A shopkeeper gives a child the right change — for his reputation, or because it is right? (This example was written for this page.)',
      ),
      role: T('Motivi əxlaqın mərkəzinə qoyur.', 'Puts motive at the centre of morality.'),
      related: ['ci'],
      cite: ['moral'],
    },
    {
      id: 'autonomy',
      term: 'Autonomie',
      name: T('Muxtariyyət', 'Autonomy'),
      short: T('Azadlıq özünə verdiyin qanunla bağlı olmaqdır.', 'Freedom is being bound by laws you give yourself.'),
      detail: T(
        'Ağıl əxlaq qanununu xaricdən almır, özü verir. Azadlıq bu mənada qanunsuzluq deyil, öz qanunu ilə yaşamaqdır. SEP muxtariyyəti Kantın tənqidi fəlsəfəsinin “əsas ideyası” adlandırır.',
        'Reason does not receive the moral law from outside but gives it to itself. Freedom in this sense is not lawlessness but living by one’s own law. The SEP calls autonomy the “fundamental idea” of Kant’s critical philosophy.',
      ),
      context: T('İkinci *Tənqid*də “ağlın faktı” ilə əsaslandırılmağa çalışılır.', 'The second *Critique* tries to ground it through the “fact of reason”.'),
      example: T(
        'Heç kim görməsə də, verdiyin sözü özünə qoyduğun qayda olduğu üçün tutmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Keeping your word though no one is watching, because it is a rule you set yourself. (This example was written for this page.)',
      ),
      role: T('Onun nəzəri və praktik fəlsəfəsini birləşdirir.', 'Unites his theoretical and practical philosophy.'),
      related: ['ci', 'idealism'],
      cite: ['sep', 'moral'],
    },
    {
      id: 'idealism',
      term: 'transzendentaler Idealismus',
      name: T('Transsendental idealizm', 'Transcendental idealism'),
      short: T('Şeyləri özlüyündə yox, bizə göründüyü kimi bilirik.', 'We know things as they appear to us, not as they are in themselves.'),
      detail: T(
        'Məkan və zaman şeylərin özünə yox, insan seyrinin formalarına aiddir. Biliyimiz hadisələrlə məhdud olduğu üçün metafizik suallar — Tanrı, azadlıq, ölümsüzlük — bilik yox, əxlaqi inam məsələsinə çevrilir.',
        'Space and time belong not to things themselves but to the forms of human intuition. Since our knowledge is limited to appearances, metaphysical questions — God, freedom, immortality — become matters of moral belief rather than knowledge.',
      ),
      context: T('*Xalis ağlın tənqidi*nin mərkəzi tezisi.', 'The central thesis of the *Critique of Pure Reason*.'),
      example: T(
        'Rəngli eynəklə baxan dünyanı həmişə o rəngdə görür; eynəksiz dünyanı isə görə bilmir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone wearing tinted glasses always sees the world in that tint and cannot see it without them. (This example was written for this page.)',
      ),
      role: T('Onun bilik nəzəriyyəsinin özəyi.', 'The core of his theory of knowledge.'),
      related: ['autonomy'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Xalis ağlın tənqidi', 'Critique of Pure Reason'), original: 'Kritik der reinen Vernunft', date: T('1781; 2-ci nəşr 1787', '1781; 2nd ed. 1787'), kind: 'written', subject: T('Bilik nəzəriyyəsi, metafizika', 'Epistemology, metaphysics'), about: T('Transsendental idealizmin əsas əsəri.', 'The main work of transcendental idealism.'), cite: ['sep'] },
    { title: T('Prolegomena', 'Prolegomena'), date: T('1783', '1783'), kind: 'written', subject: T('Metafizika', 'Metaphysics'), about: T('Birinci *Tənqid*in qısa təqdimatı.', 'A shorter presentation of the first *Critique*.'), cite: ['sep'] },
    { title: T('Əxlaq metafizikasının əsaslandırılması', 'Groundwork of the Metaphysics of Morals'), original: 'Grundlegung zur Metaphysik der Sitten', date: T('1785', '1785'), kind: 'written', subject: T('Etika', 'Ethics'), about: T('Xoş niyyətli iradə, borc və kateqorik imperativ.', 'The good will, duty and the categorical imperative.'), cite: ['sep', 'moral'] },
    { title: T('Praktik ağlın tənqidi', 'Critique of Practical Reason'), date: T('1788', '1788'), kind: 'written', subject: T('Etika, azadlıq', 'Ethics, freedom'), about: T('Muxtariyyəti “ağlın faktı” ilə əsaslandırmaq cəhdi.', 'An attempt to ground autonomy in the “fact of reason”.'), cite: ['sep', 'moral'] },
    { title: T('Mühakimə qabiliyyətinin tənqidi', 'Critique of the Power of Judgment'), date: T('1790', '1790'), kind: 'written', subject: T('Estetika, teleologiya', 'Aesthetics, teleology'), about: T('Üçüncü *Tənqid*.', 'The third *Critique*.'), cite: ['sep'] },
    { title: T('Yalnız ağıl hüdudlarında din', 'Religion within the Boundaries of Mere Reason'), date: T('1793', '1793'), kind: 'written', subject: T('Din fəlsəfəsi', 'Philosophy of religion'), about: T('Prussiya kralının qınağına səbəb olub.', 'Drew censure from the Prussian king.'), cite: ['sep'] },
    { title: T('Əxlaq metafizikası', 'The Metaphysics of Morals'), kind: 'written', subject: T('Hüquq və fəzilət', 'Right and virtue'), about: T('Hüququn ümumi prinsipini və fəzilət təliminin ali prinsipini işləyir.', 'Develops the Universal Principle of Right and the Supreme Principle of the Doctrine of Virtue.'), cite: ['moral'] },
  ],
  relations: [
    { kind: 'predecessor', person: 'anselm', why: T('Kantın məşhur etirazı ontoloji arqumentlərə yönəlib: onlar varlığın real predikat olduğunu fərz edir.', 'Kant’s famous objection targets ontological arguments: they assume existence is a real predicate.'), cite: ['oa'] },
    { kind: 'similar', person: 'aristotle', why: T('Fikir fərqi: Kant fəziləti borcu yerinə yetirmək üçün iradə gücü sayır; bu, Aristotelin orta yol kimi fəzilət anlayışından fərqlənir.', 'A contrast: Kant sees virtue as strength of will to do one’s duty, unlike Aristotle’s virtue as a mean.') },
    { kind: 'similar', person: 'hume', why: T('Fikir oxşarlığı və fərqi: hər ikisi biliyin hüdudlarını araşdırıb, amma Kant əxlaqı hissdə yox, ağılda əsaslandırır.', 'A likeness and a difference: both probed the limits of knowledge, but Kant grounds morality in reason, not sentiment.') },
    { kind: 'similar', person: 'rawls', why: T('Fikir oxşarlığı: muxtariyyət və insanı məqsəd kimi görmək ideyası sonrakı liberal ədalət nəzəriyyələrinə təsir göstərib.', 'A likeness: the ideas of autonomy and of persons as ends shaped later liberal theories of justice.') },
  ],
  critiques: [
    {
      title: T('Ağıl qabiliyyəti olmayanlar', 'Those without rational capacities'),
      objection: T(
        'Kantın çərçivəsi əxlaqi statusu rasional varlıqlığa bağlayır. Bu, ağır idrak əlilliyi olan insanların əxlaqi statusu haqqında suallar doğurur.',
        'Kant’s framework ties moral status to rational agency. This raises questions about the moral status of people with severe cognitive disabilities.',
      ),
      reply: T('SEP bu problemə verilmiş müxtəlif cavabları nəzərdən keçirir.', 'The SEP surveys various responses to this problem.'),
      cite: ['moral'],
    },
    {
      title: T('Muxtariyyətin əsaslandırılması', 'Justifying autonomy'),
      objection: T(
        'Kantın muxtariyyəti necə əsaslandırdığı mübahisəlidir; ikinci *Tənqid*dəki “ağlın faktı” bu boşluğu doldurmaq üçün yeni cəhd kimi görünür.',
        'How Kant justifies autonomy is contested; the “fact of reason” in the second *Critique* looks like a further attempt to fill the gap.',
      ),
      cite: ['moral'],
    },
    {
      title: T('Deontologiya, yoxsa teleologiya?', 'Deontology or teleology?'),
      objection: T(
        'Standart oxunuş Kantı deontoloq sayır, amma bəzi tədqiqatçılar onun etikasının teleoloji oxunuşunu müdafiə edir — bu, sistemin necə anlaşılmalı olduğu barədə dərin fikir ayrılığını göstərir.',
        'The standard reading treats Kant as a deontologist, but some scholars argue for a teleological reading — a sign of deep disagreement about how the system should be understood.',
      ),
      cite: ['moral'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Michael Rohlf', title: 'Immanuel Kant', container: 'Stanford Encyclopedia of Philosophy', date: '2010, rev. 2024', url: 'https://plato.stanford.edu/entries/kant/', accessed: ACC },
    { id: 'moral', kind: 'secondary', form: 'encyclopedia', author: 'Adam Cureton', title: 'Kant’s Moral Philosophy', container: 'Stanford Encyclopedia of Philosophy', date: '2004, rev. 2025', url: 'https://plato.stanford.edu/entries/kant-moral/', accessed: ACC },
    { id: 'oa', kind: 'secondary', form: 'encyclopedia', author: 'Graham Oppy', title: 'Ontological Arguments', container: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/ontological-arguments/', accessed: ACC },
  ],
}
