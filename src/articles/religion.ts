import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'religion',
  lead: {
    az: 'Dini inanc və təcrübəni ağılla araşdıran fəlsəfə sahəsi: Tanrı varmı, iman və ağıl necə münasibətdədir, dünyada şər niyə var? Bir məktəb deyil — bu suallara əks cavablar verən mütəfəkkirlərin görüş yeri.',
    en: 'The field of philosophy that examines religious belief and practice by reason: does God exist, how do faith and reason relate, why is there evil? Not a school — a meeting place for thinkers who give opposing answers.',
  },
  tags: ['theism', 'theodicy', 'fideism'],
  sections: [
    {
      id: 'what',
      title: { az: 'Din fəlsəfəsi nədir?', en: 'What is philosophy of religion?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'SEP-ə görə din fəlsəfəsi dini ənənələrdəki mövzu və anlayışları, eləcə də dinin təbiəti, Tanrı və ya son gerçəkliyin alternativ təsəvvürləri kimi daha geniş sualları araşdırır. O, dünyəvi naturalizm kimi qeyri-dini dünyagörüşlərini də qiymətləndirir və fəlsəfənin bütün əsas sahələrinə söykənir.',
            en: 'According to the SEP, philosophy of religion examines the themes and concepts of religious traditions together with wider questions such as the nature of religion and alternative concepts of God or ultimate reality. It also assesses non-religious worldviews such as secular naturalism, and draws on every major area of philosophy.',
          },
          cite: ['sep-por'],
        },
        {
          type: 'p',
          text: {
            az: 'Sahə yalnız monoteist dinlərlə məhdudlaşmır: SEP hinduizm, buddizm, daoizm və konfutsiçiliyi də əhatə edir, Naqarcuna və Adi Şankaranı müzakirə edir. Bu tətbiqdə isə əsasən monoteist ənənələrin mütəfəkkirləri təmsil olunur.',
            en: 'The field is not limited to monotheistic religions: the SEP covers Hinduism, Buddhism, Daoism and Confucianism and discusses Nāgārjuna and Adi Shankara. In this app, though, the thinkers represented come mainly from monotheistic traditions.',
          },
          cite: ['sep-por'],
        },
        { type: 'diagram', name: 'god-arguments', caption: { az: 'Bu səhifədəki əsas mübahisələrin xəritəsi.', en: 'A map of the main debates on this page.' }, cite: ['sep-por'] },
      ],
    },
    {
      id: 'arguments',
      title: { az: 'Tanrının varlığı haqqında arqumentlər', en: 'Arguments about God’s existence' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'SEP qeyd edir ki, bu gün arqumentlər getdikcə tək-tək “sübut” kimi yox, kumulyativ şəkildə — bir-birini tamamlayan dəlillər kimi — istifadə olunur.',
            en: 'The SEP notes that arguments are increasingly used cumulatively — as mutually supporting evidence — rather than as single “proofs”.',
          },
          cite: ['sep-por'],
        },
        { type: 'h3', id: 'ontological', title: { az: 'Ontoloji arqument', en: 'The ontological argument' } },
        {
          type: 'p',
          text: {
            az: 'Ontoloji arqumentlər dünyanın müşahidəsindən deyil, yalnız ağıldan gələn — analitik, *a priori* və zəruri — müqəddimələrə söykənir. Anselm *Proslogion*da (1078) “ondan böyüyü təsəvvür edilə bilməyən varlıq” anlayışından çıxış edir: belə varlıq yalnız ağılda olsaydı, ondan böyüyü — həm də reallıqda mövcud olanı — təsəvvür etmək olardı; bu isə absurddur. Dekart Beşinci Düşüncədə ən mükəmməl varlıq ideyasından, Leybnis isə bu ideyanın ziddiyyətsiz olduğunu göstərməyə çalışaraq oxşar arqument qurur.',
            en: 'Ontological arguments rest on premises from reason alone — analytic, *a priori* and necessary — not from observing the world. In the *Proslogion* (1078) Anselm starts from “that than which no greater can be conceived”: if it existed only in the mind, a greater one — existing in reality too — could be conceived, which is absurd. Descartes argues from the idea of a supremely perfect being in the Fifth Meditation; Leibniz tries to show that this idea is coherent.',
          },
          cite: ['sep-onto'],
        },
        { type: 'h3', id: 'cosmological', title: { az: 'Kosmoloji arqument', en: 'The cosmological argument' } },
        {
          type: 'p',
          text: {
            az: 'Kosmoloji arqument tək bir arqument deyil, bir *növdür*: kainat haqqında fərz olunan faktlardan (mümkünlük, asılılıq) birinci və ya zəruri varlığa nəticə çıxarır. İbn Sina mümkünlükdən arqumenti inkişaf etdirdi, Akvinalı Foma onu *Summa Theologica*da qəbul etdi; Qəzali dünyanın zaman baxımından başlanğıcı olması xəttini (sonralar *kəlam*); Leybnis isə kafi əsas prinsipini müdafiə etdi.',
            en: 'The cosmological argument is not one argument but a *type*: it infers from alleged facts about the universe (contingency, dependence) to a first or necessary being. Ibn Sina developed the argument from contingency, which Aquinas adopted in the *Summa Theologica*; al-Ghazali argued that the world has a temporal beginning (later the *kalām* line); Leibniz appealed to the principle of sufficient reason.',
          },
          cite: ['sep-cosmo'],
        },
        { type: 'h3', id: 'design', title: { az: 'Teleoloji arqument', en: 'The teleological argument' } },
        {
          type: 'p',
          text: {
            az: 'Teleoloji (dizayn) arqumenti kainatdakı nizam, sabitlik, həyatın və şüurun yaranmasından çıxış edir. Əsas etirazlardan biri “unikallıq”dır: bizim kainatımızı başqa kainatlarla müqayisə edə bilmirik.',
            en: 'The teleological (design) argument starts from the order and stability of the cosmos and the emergence of life and consciousness. One main objection is “uniqueness”: we cannot compare our cosmos with others.',
          },
          cite: ['sep-por'],
        },
      ],
    },
    {
      id: 'evil',
      title: { az: 'Şər problemi', en: 'The problem of evil' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Şər problemi iki formada qoyulur. *Uyğunsuzluq* (deduktiv) versiyası bəzi şərlərin hər şeyə qadir, hər şeyi bilən və tam xeyirxah Tanrının varlığı ilə məntiqən bir araya sığmadığını iddia edir (Con Makinin 1955-ci il essesi). *Sübut əsaslı* (induktiv) versiya isə məntiqi ziddiyyət deyil, dünyadakı şərlərin Tanrının varlığını çox az ehtimallı etdiyini deyir (Uilyam Rou).',
            en: 'The problem of evil comes in two forms. The *incompatibility* (deductive) version claims that some evils are logically incompatible with an omnipotent, omniscient, wholly good God (John Mackie’s 1955 essay). The *evidential* (inductive) version claims not a contradiction but that the world’s evils make God’s existence unlikely (William Rowe).',
          },
          cite: ['sep-evil'],
        },
        {
          type: 'p',
          text: {
            az: 'Cavablar iki tipdədir: *teodiseya* hər şər üçün Tanrının ona yol verməsinə mənəvi baxımdan kafi səbəb ola biləcək, inanılması ağlabatan vəziyyəti göstərir; *müdafiə* isə belə səbəblərin ehtimalla mövcud olduğunu göstərir, onları müəyyən etmədən. Azad iradə xəttinə görə libertar azad iradə o qədər dəyərli ola bilər ki, hətta hər şeyə qadir varlıq da heç kimin pis seçim etməyəcəyinə zəmanət verə bilməz.',
            en: 'Replies are of two kinds: a *theodicy* describes, for each evil, a state of affairs it is reasonable to believe in that would give God a morally sufficient reason to allow it; a *defence* shows that such reasons probably exist without saying what they are. On the free-will line, libertarian free will may be valuable enough that even an omnipotent being could not ensure that no one chooses wrongly.',
          },
          cite: ['sep-evil'],
        },
      ],
    },
    {
      id: 'faith',
      title: { az: 'İman və ağıl', en: 'Faith and reason' },
      blocks: [
        {
          type: 'table',
          caption: { az: 'Dini inancın əsaslandırılmasına dörd yanaşma', en: 'Four approaches to justifying religious belief' },
          head: [
            { az: 'Yanaşma', en: 'Approach' },
            { az: 'Əsas iddia', en: 'Main claim' },
          ],
          rows: [
            [{ az: 'Evidensializm', en: 'Evidentialism' }, { az: 'İnanc mövcud dəlillərlə əsaslandırılmalıdır (teist evidensialist: Riçard Svinbern).', en: 'Belief must be justified by the available evidence (theist evidentialist: Richard Swinburne).' }],
            [{ az: '“İslah olunmuş” epistemologiya', en: 'Reformed epistemology' }, { az: 'Tanrı varsa və bizi müvafiq qabiliyyətlə yaradıbsa, Tanrıya inanc arqumentsiz də əsaslı ola bilər (Plantinqa, Volterstorf).', en: 'If God exists and made us with the right capacity, belief in God can be warranted without argument (Plantinga, Wolterstorff).' }],
            [{ az: 'Fideizm', en: 'Fideism' }, { az: 'İman dəlil və ya ağıl dəstəyi olmadan qəbul edilir.', en: 'Faith is accepted without support from evidence or reason.' }],
            [{ az: 'İradi epistemologiya', en: 'Volitional epistemology' }, { az: 'Tanrı soyuq müşahidəçiyə yox, mənəvi və ruhani dəyişiklik vasitəsilə aşkar olur (Pol Mozer).', en: 'God becomes evident through moral and spiritual transformation, not to detached inquirers (Paul Moser).' }],
          ],
          cite: ['sep-por'],
        },
        {
          type: 'p',
          text: {
            az: 'Paskalın mərcı (*Düşüncələr*, “Sonsuzluq — heçlik” fraqmenti) Tanrının varlığını sübut etmir, inanmağın ağlabatan *qərar* olduğunu göstərməyə çalışır: Tanrının mövcud olma ehtimalı sıfır deyilsə və mükafat sonsuzdursa, gözlənilən fayda Tanrının lehinə mərc etməyi tələb edir. Əsas etirazlar: “çox tanrı” (eyni mühakimə başqa tanrılar üçün də işləyər), qarışıq strategiyalar, insanın iradə ilə inanmağa başlaya bilib-bilməməsi və sonsuz fayda anlayışının özü.',
            en: 'Pascal’s wager (*Pensées*, the fragment “Infinite—nothing”) does not prove God exists; it tries to show that believing is a rational *decision*: if God’s existence has non-zero probability and the reward is infinite, expected utility requires wagering for God. Main objections: “many gods” (the same reasoning would favour other gods), mixed strategies, whether one can decide to believe, and the very idea of infinite utility.',
          },
          cite: ['sep-pascal', 'pensees'],
        },
        {
          type: 'p',
          text: {
            az: 'Kyerkeqor üçün həqiqi dini iman “daxililik”, subyektivlik tələb edir: yalnız düşünmək seçim yarada bilməz — insan düşünməyi dayandırıb bir imkana bağlanmalıdır. *Qorxu və titrəmə*dəki “iman cəngavəri” kənardan baxana “absurd” görünür.',
            en: 'For Kierkegaard genuine religious faith requires “inwardness”, subjectivity: reflection alone cannot produce a choice — one must stop reflecting and commit to a possibility. The “knight of faith” of *Fear and Trembling* appears “absurd” to outsiders.',
          },
          cite: ['sep-kierk'],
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
              term: 'theism',
              name: { az: 'Teizm', en: 'Theism' },
              definition: { az: 'Şəxsi, hər şeyə qadir, hər şeyi bilən və xeyirxah Tanrıya inanc (bax: lüğət).', en: 'Belief in a personal, omnipotent, omniscient, good God (see the glossary).' },
              plain: { az: 'Dünyanı yaradan və onunla maraqlanan Tanrı var.', en: 'There is a God who made the world and cares about it.' },
              example: { az: 'Yəhudilik, xristianlıq və İslamın klassik Tanrı təsəvvürü.', en: 'The classical idea of God in Judaism, Christianity and Islam.' },
              role: { az: 'Arqumentlərin və şər probleminin müzakirə etdiyi əsas mövqe.', en: 'The main position that the arguments and the problem of evil discuss.' },
              glossary: 'theism',
            },
            {
              term: 'theodicy',
              name: { az: 'Teodiseya', en: 'Theodicy' },
              definition: { az: 'Hər şər üçün Tanrının ona yol verməsinin mənəvi baxımdan kafi səbəbini göstərmək cəhdi.', en: 'An attempt to show, for each evil, a morally sufficient reason for God to allow it.' },
              plain: { az: '“Tanrı varsa, niyə pislik var?” sualına konkret cavab.', en: 'A concrete answer to “if God exists, why is there evil?”.' },
              example: { az: 'Azad iradəyə əsaslanan izah: pis seçim imkanı olmadan həqiqi yaxşı seçim də olmazdı.', en: 'The free-will explanation: without the possibility of choosing badly there would be no real choosing well.' },
              role: { az: '“Müdafiə”dən fərqlidir: müdafiə səbəbləri göstərmədən onların ehtimalını iddia edir.', en: 'Differs from a “defence”, which claims such reasons probably exist without naming them.' },
              glossary: 'theodicy',
              cite: ['sep-evil'],
            },
            {
              term: 'fideism',
              name: { az: 'Fideizm', en: 'Fideism' },
              definition: { az: 'İmanın dəlil və ağıl dəstəyi olmadan qəbul edilməsi; SEP onu “islah olunmuş” epistemologiyadan fərqləndirir.', en: 'Accepting faith without support from evidence or reason; the SEP distinguishes it from reformed epistemology.' },
              plain: { az: 'İman sübutdan asılı deyil.', en: 'Faith does not depend on proof.' },
              example: { az: 'Dəlil axtarmadan, şəxsi iman qərarı ilə inanmaq.', en: 'Believing by a personal decision of faith, without looking for evidence.' },
              role: { az: 'İman və ağıl spektrinin bir ucu.', en: 'One end of the faith–reason spectrum.' },
              glossary: 'fideism',
              cite: ['sep-por'],
            },
          ],
        },
      ],
    },
    {
      id: 'people',
      title: { az: 'Bu sahənin filosofları', en: 'Philosophers of this field' },
      blocks: [
        {
          type: 'people',
          items: [
            { id: 'anselm', note: { az: '*Proslogion* (1078): “ondan böyüyü təsəvvür edilə bilməyən” varlıq; müasiri Qaunilo “mükəmməl ada” parodiyası ilə etiraz etdi.', en: '*Proslogion* (1078): “that than which no greater can be conceived”; his contemporary Gaunilo objected with the “perfect island” parody.' }, cite: ['sep-onto'] },
            { id: 'ghazali', note: { az: 'Tus (1055/56 — 1111). *Filosofların təhafütü*; səbəbiyyətin zəruriliyini rədd etdi; Sufi yoluna keçidini *Zəlalətdən xilas* əsərində təsvir etdi.', en: 'Tus (1055/56 — 1111). *The Incoherence of the Philosophers*; rejected the necessity of causation; described his turn to the Sufi path in *Deliverance from Error*.' }, cite: ['sep-ghazali'] },
            { id: 'aquinas', note: { az: '*Summa Theologica* (I, q.2, a.3): mümkünlükdən arqumenti qəbul etdi və mahiyyətcə nizamlanmış səbəb sırası arqumentini inkişaf etdirdi. Ontoloji arqumenti qəbul etmirdi.', en: '*Summa Theologica* (I, q.2, a.3): adopted the contingency argument and developed the argument from an essentially ordered causal series. Did not accept the ontological argument.' }, cite: ['sep-cosmo', 'sep-por'] },
            { id: 'spinoza', note: { az: 'SEP ontoloji arqumenti Anselm və Dekartla yanaşı Spinoza ilə də əlaqələndirir.', en: 'The SEP links the ontological argument to Spinoza as well as Anselm and Descartes.' }, cite: ['sep-por'] },
            { id: 'pascal', note: { az: '*Düşüncələr*: mərc arqumenti — sübut deyil, qərar arqumenti.', en: '*Pensées*: the wager — a decision argument, not a proof.' }, cite: ['sep-pascal'] },
            { id: 'kierkegaard', note: { az: 'İman, daxililik və “absurd”; *Qorxu və titrəmə* (1843), *Elmi olmayan yekun qeyd* (1846).', en: 'Faith, inwardness and “the absurd”; *Fear and Trembling* (1843), *Concluding Unscientific Postscript* (1846).' }, cite: ['sep-kierk'] },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: { az: 'Əsas etirazlar', en: 'Main objections' },
      blocks: [
        {
          type: 'debate',
          items: [
            {
              title: { az: 'Kant: varlıq predikat deyil', en: 'Kant: existence is not a predicate' },
              objection: { az: 'Ontoloji arqument varlığın “real predikat” olduğunu fərz edir; Kantın bu etirazı ən məşhur tənqiddir. SEP isə arqumentlərdə dəqiq nəyin səhv olduğunu müəyyənləşdirməyin çətin olduğunu da qeyd edir.', en: 'The ontological argument assumes existence is a “real predicate”; Kant’s objection is the most famous criticism. The SEP also notes that it is hard to say exactly what is wrong with these arguments.' },
              cite: ['sep-onto'],
            },
            {
              title: { az: 'Yum və Kant kosmoloji arqumentə qarşı', en: 'Hume and Kant against the cosmological argument' },
              objection: { az: 'Yum arqumentin fərz etdiyi səbəbiyyət prinsipinin dəlillə əsaslandırılmadığını deyirdi; Kant isə kosmoloji arqumentin zəruri varlığı müəyyən etmək üçün ontoloji arqumentə söykəndiyini və onun qüsurlarını miras aldığını.', en: 'Hume argued that the causal principle the argument assumes is not grounded in evidence; Kant that the cosmological argument depends on the ontological one to identify the necessary being and inherits its defects.' },
              cite: ['sep-cosmo'],
            },
            {
              title: { az: 'İlahi gizlilik', en: 'Divine hiddenness' },
              objection: { az: 'Şellenberqin arqumenti: sevən Tanrının varlığı aşkar olmalı idi; onun aydın görünməməsi Tanrının əleyhinə dəlildir.', en: 'Schellenberg’s argument: a loving God’s presence should be evident; its absence is evidence against such a God.' },
              cite: ['sep-por'],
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
            az: 'Din fəlsəfəsi tərəf tutmaq üçün yox, arqumentləri ciddi qiymətləndirmək üçündür. Bu sahədə Anselm və Qəzali, Akvinalı Foma və Kyerkeqor fərqli, bəzən əks cavablar verir; tənqidçilər isə hər arqumentin zəif nöqtəsini axtarır. Bu tətbiqin “Tanrı sualı” bölməsində mövqeləri və arqumentləri ayrı-ayrı araşdırmaq olar.',
            en: 'Philosophy of religion is not for taking sides but for weighing arguments seriously. Anselm and al-Ghazali, Aquinas and Kierkegaard give different and sometimes opposite answers; critics look for each argument’s weak point. The app’s “Question of God” section lets you explore the positions and arguments one by one.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* İnanc üçün dəlil lazımdırmı — yoxsa bəzi inanclar dəlilsiz də ağlabatan ola bilər?', en: '*A question to think about:* Does belief need evidence — or can some beliefs be reasonable without it?' } },
      ],
    },
  ],
  sources: [
    { id: 'pensees', kind: 'primary', author: 'Blaise Pascal', title: 'Pensées', container: 'Project Gutenberg, eBook #18269', url: 'https://www.gutenberg.org/ebooks/18269', note: { az: 'Giriş: T. S. Eliot; mərc §233-dədir (SEP-ə görə).', en: 'Introduction by T. S. Eliot; the wager is §233 (per the SEP).' }, accessed: A },
    { id: 'sep-por', kind: 'secondary', author: 'Charles Taliaferro', title: 'Philosophy of Religion', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 12 March 2007; substantive revision 28 March 2023', url: 'https://plato.stanford.edu/entries/philosophy-religion/', accessed: A },
    { id: 'sep-onto', kind: 'secondary', author: 'Joseph Schmid', title: 'Ontological Arguments', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 8 February 1996; substantive revision 3 June 2024', url: 'https://plato.stanford.edu/entries/ontological-arguments/', accessed: A },
    { id: 'sep-cosmo', kind: 'secondary', author: 'Bruce Reichenbach', title: 'Cosmological Argument', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 13 July 2004; substantive revision 1 July 2026', url: 'https://plato.stanford.edu/entries/cosmological-argument/', accessed: A },
    { id: 'sep-evil', kind: 'secondary', author: 'Michael Tooley', title: 'The Problem of Evil', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 16 September 2002; substantive revision 3 March 2015', url: 'https://plato.stanford.edu/entries/evil/', accessed: A },
    { id: 'sep-pascal', kind: 'secondary', author: 'Alan Hájek', title: 'Pascal’s Wager', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 2 May 1998; substantive revision 11 September 2022', url: 'https://plato.stanford.edu/entries/pascal-wager/', accessed: A },
    { id: 'sep-ghazali', kind: 'secondary', author: 'Frank Griffel', title: 'al-Ghazali', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 14 August 2007; substantive revision 15 January 2026', url: 'https://plato.stanford.edu/entries/al-ghazali/', accessed: A },
    { id: 'sep-kierk', kind: 'secondary', author: 'C. Stephen Evans', title: 'Søren Kierkegaard', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 22 May 2023', url: 'https://plato.stanford.edu/entries/kierkegaard/', accessed: A },
  ],
  gaps: {
    az: 'Teizm, fideizm kimi lüğət kartlarının bəzi sahələri bu tətbiqin öz lüğətinə əsaslanır. Spinozanın din fəlsəfəsi (panteizm) üzrə ayrıca mənbə bu versiyada istifadə olunmayıb.',
    en: 'Some fields of the theism and fideism concept cards rely on this app’s own glossary. No separate source on Spinoza’s philosophy of religion (pantheism) was used in this version.',
  },
}
