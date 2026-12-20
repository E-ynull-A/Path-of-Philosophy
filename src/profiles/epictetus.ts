import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'epictetus',
  intro: T(
    'Keçmiş kölə, sonra Nikopolda məktəb açmış stoik müəllim. Bütün təlimi bir ayrımın üzərində qurulub: bəzi şeylər bizdən asılıdır, bəziləri yox. Azadlığı və xoşbəxtliyi xarici şərtlərdə deyil, insanın öz seçim qabiliyyətində (*prohairesis*) axtarır.',
    'A former slave who became a Stoic teacher with his own school at Nicopolis. His whole teaching rests on one distinction: some things are up to us and some are not. He looks for freedom and happiness not in outward conditions but in a person’s own faculty of choice (*prohairesis*).',
  ),
  tradition: T('Roma stoisizmi · etika', 'Roman Stoicism · ethics'),
  overview: [
    {
      type: 'p',
      text: T(
        'Epiktet eramızın 50-ci illərində Kiçik Asiyanın yunan şəhəri Hierapolisdə doğulub, Neronun sarayında məmur olan Epafroditin köləsi olub. Azadlığa çıxdıqdan sonra Romada dərs deyib, Domisianın filosofları İtaliyadan qovmasından sonra isə Yunanıstanın şimal-qərbində, Epirdəki Nikopolda öz məktəbini açıb.',
        'Epictetus was born sometime in the 50s CE in Hierapolis, a Greek city of Asia Minor, and was the slave of Epaphroditus, an administrator at Nero’s court. After gaining his freedom he lectured in Rome, and after Domitian banished philosophers from Italy he founded his own school at Nicopolis in Epirus, north-western Greece.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun fəlsəfəsi praktikdir: məqsəd xarici şeylərə — bədənə, mülkə, şöhrətə, başqalarının fikrinə — bağlılıqdan qurtulmaq və yalnız öz mühakimə və seçimlərimizə diqqət yetirməkdir. *Kitabça*nın ilk cümləsi bunu belə deyir: “Bəzi şeylər bizdən asılıdır, bəziləri isə yox.”',
        'His philosophy is practical: the aim is to free ourselves from attachment to externals — body, property, reputation, other people’s opinions — and attend only to our own judgements and choices. The first sentence of the *Handbook* puts it thus: “Some things are up to us and some things are not up to us.”',
      ),
      cite: ['iep', 'sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('50-ci illər', '50s CE'), what: T('Kiçik Asiyada, Hierapolisdə doğulur.', 'Born at Hierapolis in Asia Minor.'), uncertain: true, cite: ['sep'] },
        { when: T('gəncliyi', 'youth'), what: T('Neronun sarayında məmur olan Epafroditin köləsidir; Romaya nə vaxt gəldiyi məlum deyil.', 'He is the slave of Epaphroditus, an administrator at Nero’s court; when he came to Rome is unknown.'), cite: ['sep'] },
        { when: T('Romada', 'in Rome'), what: T('Roma senatoru və stoik müəllim Musoni Rufun yanında oxuyur.', 'Studies under Musonius Rufus, a Roman senator and Stoic teacher.'), cite: ['sep'] },
        { when: T('azad olandan sonra', 'after his freedom'), what: T('Azadlığa çıxır və Romada dərs deməyə başlayır.', 'Gains his freedom and begins lecturing in Rome.'), cite: ['sep'] },
        { when: T('89', '89 CE'), what: T('Ehtimal ki, Domisianın filosofları İtaliya yarımadasından qovan fərmanı ilə Romanı tərk etməli olur.', 'Forced to leave Rome, presumably under Domitian’s edict of 89 banning philosophers from the Italian peninsula.'), uncertain: true, cite: ['sep'] },
        { when: T('sonrakı illər', 'later years'), what: T('Epirdəki Nikopolda öz məktəbini açır; tələbəsi Arrian dərslərini qeydə alır.', 'Founds his school at Nicopolis in Epirus; his student Arrian records his lectures.'), cite: ['sep'] },
        { when: T('təx. 135', 'c. 135'), what: T('Vəfat edir.', 'Dies.'), uncertain: true, cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Bizdən asılı olan və olmayan', 'What is up to us and what is not') },
    {
      type: 'p',
      text: T(
        'Bizdən asılı olanlar: fikirlərimiz, təkanlarımız, istək və nifrətlərimiz — bir sözlə, “bizim öz işimiz olan hər şey”. Bizdən asılı olmayanlar: bədən, mülk, şöhrət, vəzifə. Bədbəxtlik bizdən asılı olmayan şeylərə öz xoşbəxtliyimizi bağlayanda başlayır.',
        'Up to us: our opinions, impulses, desires and aversions — in short, “whatever is our own doing”. Not up to us: the body, possessions, reputation, public office. Unhappiness begins when we tie our happiness to what is not up to us.',
      ),
      cite: ['iep'],
    },
    { type: 'h', title: T('Seçim qabiliyyəti — əsl “mən”', 'The faculty of choice — the true self') },
    {
      type: 'p',
      text: T(
        '*Prohairesis* onun əsas termindir və çox vaxt ayrı-ayrı seçimləri deyil, seçmək qabiliyyətinin özünü bildirir. Epiktetə görə bu qabiliyyət “təbiətcə maneəsizdir” və insanın həqiqi “mən”idir; bədən, mülk və münasibətlər isə onun sərhədindən kənardadır.',
        '*Prohairesis* is his central term, more often meaning the capacity for choice than particular choices. For Epictetus this faculty is “by nature unimpeded” and is a person’s true self; body, possessions and relationships lie outside it.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Üç sahə', 'The three fields of training') },
    {
      type: 'p',
      text: T(
        'Epiktet məşqi üç sahəyə ayırır: istək və nifrət; hərəkət etmək və etməmək təkanı; razılıq (mühakimə). SEP qeyd edir ki, Pierre Hadotun bu sahələri stoik fizika, etika və məntiq bölgüsü ilə eyniləşdirməsi rədd edilir.',
        'Epictetus divides training into three fields: desire and aversion; the impulse to act and not to act; and assent. The SEP notes that Pierre Hadot’s identification of these with the Stoic division into physics, ethics and logic is rejected.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Rollar və vəzifələr', 'Roles and duties') },
    {
      type: 'p',
      text: T(
        'Vəzifələr münasibətlərdən (*scheseis*) çıxır: ata, oğul, qardaş, vətəndaş olmaq hər biri öz borclarını gətirir. Epiktet həmçinin həya (*aidōs*) və insansevərliyi (*philanthrōpia*) tövsiyə edir; insan ağlını Zevsin ağlının “hissələri və budaqları” sayır.',
        'Duties follow from relationships (*scheseis*): being a father, a son, a brother or a citizen each brings its own obligations. Epictetus also commends modesty (*aidōs*) and love of humanity (*philanthrōpia*), and calls human minds “parts and offshoots” of the mind of Zeus.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'up-to-us',
      term: 'ἐφ᾽ ἡμῖν / eph’ hēmin',
      name: T('Bizdən asılı olan', 'What is up to us'),
      short: T('Yalnız öz mühakimə, istək və seçimlərimiz tam bizdən asılıdır.', 'Only our own judgements, desires and choices are fully up to us.'),
      detail: T(
        '*Kitabça* bu ayrımla açılır (1.1). Bizdən asılı olanlara diqqət yetirən insan nə maneə, nə də zərər görür; asılı olmayanları özününkü sayan isə daim məyus olur və başqalarını günahlandırır.',
        'The *Handbook* opens with this distinction (1.1). Someone who attends to what is up to them meets neither hindrance nor harm; someone who treats what is not up to them as their own is constantly frustrated and blames others.',
      ),
      context: T('Stoik etikanın ümumi təliminin Epiktetdəki ən aydın, gündəlik ifadəsi.', 'The clearest everyday expression, in Epictetus, of general Stoic ethics.'),
      example: T(
        'İmtahan nəticəsi gecikir: nəticə səndən asılı deyil, hazırlaşmağın və gözləməyə münasibətin isə asılıdır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Exam results are late: the result is not up to you; how you prepared and how you wait are. (This example was written for this page.)',
      ),
      role: T('Bütün təliminin başlanğıc nöqtəsi.', 'The starting point of his whole teaching.'),
      related: ['prohairesis', 'judgements', 'g:stoicism'],
      cite: ['iep'],
    },
    {
      id: 'prohairesis',
      term: 'προαίρεσις / prohairesis',
      name: T('Seçim qabiliyyəti', 'The faculty of choice'),
      short: T('İnsanın əsl “mən”i — heç kimin məcbur edə bilmədiyi seçim qabiliyyəti.', 'A person’s true self — a faculty of choice that nobody can compel.'),
      detail: T(
        'Bu qabiliyyət “təbiətcə maneəsizdir”: başqaları bədənimizi zəncirləyə bilər, amma razılığımızı məcbur edə bilməz. Epiktet üçün azadlıq insanın ayrılmaz xüsusiyyətidir və muxtariyyət ağıl qabiliyyətinin özündə dayanır.',
        'This faculty is “by nature unimpeded”: others can chain our bodies but cannot force our assent. For Epictetus freedom is an inalienable feature of a human being, and autonomy rests on the reasoning faculty itself.',
      ),
      context: T('Keçmiş kölənin ağzından deyilən azadlıq təlimi kimi xüsusi çəki daşıyır.', 'As a teaching of freedom from a former slave, it carries particular weight.'),
      example: T(
        'Kimsə səni ədalətsizcə tənqid edir: sözlərini dayandıra bilməzsən, amma onlara nə cavab verəcəyini sən seçirsən. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone criticises you unfairly: you cannot stop their words, but you choose how to respond. (This example was written for this page.)',
      ),
      role: T('Onun azadlıq anlayışının özəyi.', 'The core of his idea of freedom.'),
      related: ['up-to-us'],
      cite: ['sep'],
    },
    {
      id: 'judgements',
      term: 'χρῆσις τῶν φαντασιῶν',
      name: T('Təəssüratlardan düzgün istifadə', 'The correct use of impressions'),
      short: T('Bizi şeylər deyil, şeylər haqqında mühakimələrimiz narahat edir.', 'It is not things but our judgements about things that disturb us.'),
      detail: T(
        '*Kitabça* 5: “İnsanların ağlını narahat edən hadisələr deyil, hadisələr haqqında mühakimələridir.” *Kitabça* 20: söyüş və zərbə özlüyündə təhqir deyil, onları təhqir saymağımızdır. Ona görə təəssürata dərhal razılıq verməmək, onu yoxlamaq lazımdır.',
        '*Handbook* 5: “What disturbs men’s minds is not events but their judgements on events.” *Handbook* 20: insults or blows are in themselves no outrage — our judgement that they are is. So one should not assent to an impression at once, but test it.',
      ),
      context: T('Razılıq qabiliyyəti ilə bağlıdır; Epiktetin üç məşq sahəsindən biridir.', 'It is tied to the faculty of assent, one of his three fields of training.'),
      example: T(
        'Dostun mesajına cavab vermir: “məni saymır” mühakiməsini qəbul etməzdən əvvəl başqa izahları yoxlamaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A friend doesn’t answer your message: before accepting “they don’t care about me”, test other explanations. (This example was written for this page.)',
      ),
      role: T('Gündəlik praktikanın əsas aləti.', 'The main tool of daily practice.'),
      related: ['up-to-us'],
      cite: ['iep', 'sep'],
    },
    {
      id: 'roles',
      term: 'σχέσεις / scheseis',
      name: T('Rollardan çıxan vəzifələr', 'Duties from roles'),
      short: T('Nə etməli olduğunu münasibətlərin — ata, qardaş, vətəndaş olmağın — müəyyən edir.', 'Our relationships — as parent, sibling, citizen — tell us what to do.'),
      detail: T(
        'Epiktet daxili sakitliyi başqalarına laqeydlik kimi başa düşmür: münasibətlər vəzifə yaradır, insan həya və insansevərliklə davranmalıdır.',
        'Epictetus does not take inner calm to mean indifference to others: relationships create duties, and one should act with modesty and love of humanity.',
      ),
      context: T('Stoik “uyğun əməllər” anlayışının konkret, gündəlik tətbiqi.', 'A concrete, everyday application of the Stoic idea of appropriate actions.'),
      example: T(
        'Mübahisəli qardaşla belə qardaş kimi davranmaq: rol onun davranışından deyil, münasibətin özündən gəlir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Treating even a quarrelsome brother as a brother: the role comes from the relationship, not from his behaviour. (This example was written for this page.)',
      ),
      role: T('Daxili azadlığı ictimai məsuliyyətlə birləşdirir.', 'It joins inner freedom with social responsibility.'),
      related: ['prohairesis'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Söhbətlər', 'Discourses'),
      original: 'Διατριβαί',
      kind: 'records',
      subject: T('Etika, azadlıq, təəssüratlar, tanrı ilə qohumluq', 'Ethics, freedom, impressions, kinship with god'),
      about: T('Tələbəsi Nikomediyalı Arrianın tərtib etdiyi dərs qeydləri; dörd kitabı qalıb, əslində “səkkiz və ya daha çox” olub.', 'Lecture notes compiled by his student Arrian of Nicomedia; four books survive of an original “eight or more”.'),
      status: T(
        'Epiktet özü yazmayıb, Arrian qeydə alıb. Bəzi alimlər (məs. Dobbin, 1998) isə mətnin əslində Epiktetin özünə məxsus olduğunu, Arrianın yalnız “yumşaq bir şifahilik bədiiliyini” qoruduğunu düşünür.',
        'Epictetus did not write it; Arrian recorded it. Some scholars (e.g. Dobbin, 1998), however, argue that Epictetus wrote the *Discourses* himself, with Arrian preserving only “a mild fiction of orality”.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Kitabça (Encheiridion)', 'Handbook (Encheiridion)'),
      original: 'Ἐγχειρίδιον',
      kind: 'compiled',
      subject: T('Stoik praktik etikanın qısa xülasəsi', 'A short summary of Stoic practical ethics'),
      about: T('*Söhbətlər*in qısa xülasəsi. 1497-ci ildə Poliziano latıncaya çevirib və Avropada geniş yayılıb; VI əsrdə Simplikius ona uzun şərh yazıb.', 'A brief abridgment of the *Discourses*. Translated into Latin by Poliziano in 1497, it became popular in Europe; in the sixth century Simplicius wrote a long commentary on it.'),
      status: T('SEP-ə görə Epiktetin düşüncəsini anlamaq üçün dəyəri məhduddur.', 'According to the SEP it is of limited value for understanding his thought.'),
      cite: ['sep', 'iep'],
    },
  ],
  worksNote: T('Epiktet özü heç nə yazmayıb (ən azı ənənəvi baxışa görə); əsərləri tələbəsi Arrianın qeydləridir.', 'Epictetus wrote nothing himself (at least on the traditional view); his works are his student Arrian’s records.'),
  relations: [
    {
      kind: 'teacher',
      name: T('Musoni Ruf', 'Musonius Rufus'),
      why: T('Romada bir müddət onun yanında oxuyub.', 'He studied under him for a time in Rome.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      person: 'marcus',
      why: T('Mark Avreli heç vaxt onun tələbəsi olmayıb, amma əsərlərindən dərin təsirlənib və özünü onun ardıcılı sayıb.', 'Marcus Aurelius was never his pupil, but he was deeply impressed by his writings and considered himself a follower.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      person: 'descartes',
      why: T('SEP-ə görə Dekart şəxsi etikasında Epiktetə xas dəyərlər sistemini mənimsəyib.', 'According to the SEP, Descartes adopted a recognisably Epictetan value system in his personal ethics.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      person: 'pascal',
      why: T('Paskal ona əxlaqçı kimi heyran olub, amma insan ruhunun ilahi olduğu fikrini təkəbbür sayıb.', 'Pascal admired him as a moralist but thought it arrogant to hold that the human psyche is divine.'),
      cite: ['sep'],
    },
    {
      kind: 'similar',
      person: 'seneca',
      why: T('Fikir oxşarlığı: hər ikisi Roma dövrü stoikidir və praktik etikaya önəm verir; aralarında müəllim–tələbə əlaqəsi yoxdur.', 'A likeness of ideas: both are Roman-era Stoics focused on practical ethics; there is no teacher–student link.'),
    },
  ],
  critiques: [
    {
      title: T('Təkəbbür ittihamı (Paskal)', 'The charge of arrogance (Pascal)'),
      objection: T(
        'Paskal Epiktetə əxlaqçı kimi heyran idi, lakin insan ruhunun ilahi olduğuna və insanın öz səyi ilə kamilləşə biləcəyinə inamı təkəbbür sayırdı.',
        'Pascal admired Epictetus as a moralist but considered it arrogance to believe that the human psyche is divine and can be perfected by one’s own efforts.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Cəmiyyətdən uzaqlaşmanın bədəli', 'The price of standing apart'),
      objection: T(
        'Stoik yolunda irəliləyən insan oyunlarda alqışlamamalı, gülməməlidir (*Kitabça* 33.10), başqaları isə onu məsxərəyə qoyacaq (*Kitabça* 22); hər istəkdən əl çəkmək (*Kitabça* 48) gündəlik insan həyatından çox uzaq görünə bilər. IEP bunu xoşbəxtlik üçün “ödənilən bədəl” adlandırır.',
        'The progressing Stoic must not cheer or laugh at the games (*Handbook* 33.10), and others will ridicule them (*Handbook* 22); putting away every desire (*Handbook* 48) may seem far removed from ordinary human life. The IEP calls this “the price she pays for well-being”.',
      ),
      cite: ['iep'],
    },
  ],
  sources: [
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Margaret Graver',
      title: 'Epictetus',
      container: 'Stanford Encyclopedia of Philosophy',
      date: '2008, rev. 2025',
      url: 'https://plato.stanford.edu/entries/epictetus/',
      accessed: ACC,
    },
    {
      id: 'iep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Keith H. Seddon',
      title: 'Epictetus',
      container: 'Internet Encyclopedia of Philosophy',
      url: 'https://iep.utm.edu/epictetu/',
      accessed: ACC,
    },
  ],
}
