import { ACCESSED, T } from './text'
import type { Profile } from './types'

export const profile: Profile = {
  id: 'nietzsche',
  intro: T(
    'Alman filosofu və klassik filoloq. Ənənəvi əxlaqın psixoloji və tarixi köklərini araşdıraraq onun dəyərlərini sorğuladı; “Tanrı öldü” diaqnozu, hakimiyyət iradəsi, əbədi qayıdış və perspektivizm ideyaları XX əsr fəlsəfəsinə dərin təsir etdi.',
    'German philosopher and classical philologist. By investigating the psychological and historical roots of traditional morality he called its values into question; his diagnosis that “God is dead” and his ideas of will to power, eternal recurrence and perspectivism deeply shaped 20th-century philosophy.',
  ),
  tradition: T('XIX əsr Alman fəlsəfəsi · əxlaq tənqidi, mədəniyyət fəlsəfəsi', '19th-century German philosophy · critique of morality, philosophy of culture'),
  overview: [
    {
      type: 'p',
      text: T(
        'Fridrix Nitsşe (1844–1900) Prussiyada, lüteran keşişi ailəsində doğulub. 24 yaşında Bazel universitetində klassik filologiya professoru olub, amma səhhəti səbəbindən 1879-da istefa verib və sonrakı on ili İsveçrə, İtaliya və Fransanın müxtəlif şəhərlərində yazaraq keçirib. 1889-un yanvarında Turində ruhi böhran keçirib və bir daha yazmayıb.',
        'Friedrich Nietzsche (1844–1900) was born in Prussia into the family of a Lutheran minister. At 24 he became professor of classical philology at Basel, but resigned in 1879 because of ill health and spent the next decade writing in various towns of Switzerland, Italy and France. In January 1889 he collapsed in Turin and never wrote again.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun əsas sualı belədir: əgər xristian Tanrısına inam artıq inandırıcı deyilsə, ona söykənən əxlaq necə olacaq? Nitsşe altruizm, günah, mərhəmət və əxlaqi məsuliyyət kimi anlayışların hansı psixoloji ehtiyaclardan doğduğunu soruşur və həyatı inkar edən dəyərlərin yerinə onu təsdiqləyən dəyərlər axtarır.',
        'His central question: if belief in the Christian God has become unbelievable, what happens to the morality built on it? Nietzsche asks what psychological needs gave rise to ideas like altruism, guilt, compassion and moral responsibility, and seeks values that affirm life in place of values that deny it.',
      ),
      cite: ['sep'],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Oxumaq niyə çətindir', 'Why he is hard to read'),
      text: T(
        'Nitsşe sistem qurmur; aforizmlər, poetik mətnlər və polemik esselər yazır. Onun dəyərlərinin sistemli olub-olmadığı, hakimiyyət iradəsinin psixoloji, yoxsa dəyər iddiası olduğu kimi suallar bu gün də mübahisəlidir.',
        'Nietzsche builds no system; he writes aphorisms, poetic texts and polemical essays. Whether his values form a system, or whether the will to power is a psychological claim or a claim about value, remain debated today.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        {
          when: T('15 oktyabr 1844', '15 October 1844'),
          what: T('Röken (Prussiya) kəndində lüteran keşişinin ailəsində doğulur.', 'Born in Röcken (Prussia) into the family of a Lutheran minister.'),
          cite: ['sep'],
        },
        {
          when: T('1869', '1869'),
          what: T('24 yaşında Bazel universitetində klassik filologiya kafedrasına təyin olunur.', 'At 24 he is appointed to a chair of classical philology at Basel.'),
          cite: ['sep'],
        },
        { when: T('1872', '1872'), what: T('İlk kitabı *Tragediyanın doğuluşu* çıxır.', 'His first book, *The Birth of Tragedy*, appears.'), cite: ['sep'] },
        { when: T('1879', '1879'), what: T('Zəif səhhəti səbəbindən professorluqdan istefa verir.', 'Resigns his professorship because of fragile health.'), cite: ['sep'] },
        {
          when: T('1883–1888', '1883–1888'),
          what: T(
            '*Zərdüşt belə deyirdi*, *Xeyir və şərdən o tərəfdə*, *Əxlaqın genealogiyası* və 1888-in sıx yazı ili.',
            '*Thus Spoke Zarathustra*, *Beyond Good and Evil*, *On the Genealogy of Morality*, and the intense writing year of 1888.',
          ),
          cite: ['sep'],
        },
        {
          when: T('yanvar 1889', 'January 1889'),
          what: T('Turində ruhi böhran; ömrünün qalanını psixi tənəzzüldə keçirir.', 'Collapse in Turin; spends the rest of his life in mental decline.'),
          cite: ['sep'],
        },
        { when: T('1900', '1900'), what: T('Vəfat edir.', 'Dies.'), cite: ['sep'] },
      ],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Bacısı və “Hakimiyyət iradəsi” kitabı', 'His sister and “The Will to Power”'),
      text: T(
        'Nitsşenin xəstəliyindən sonra onun ədəbi irsini bacısı Elizabet idarə etdi. O, *Antixrist*, *Ecce Homo* və qeyd dəftərlərindən seçmə olan *Hakimiyyət iradəsi*ni nəşr etdi. SEP qeyd edir ki, bu sonuncu toplu Nitsşenin planlarını pis əks etdirir və Elizabetin antisemit baxışları ilə təhrif olunub — Nitsşenin sonradan nasist ideologiyası ilə əlaqələndirilməsinin bir səbəbi də budur.',
        'After Nietzsche’s collapse his sister Elisabeth controlled his literary estate. She published *The Antichrist*, *Ecce Homo* and *The Will to Power*, a selection from his notebooks. The SEP notes that this compilation poorly reflects his plans and was distorted by her anti-Semitic commitments — one reason Nietzsche was later linked with Nazi ideology.',
      ),
      cite: ['sep'],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Tanrının ölümü və nihilizm', 'The death of God and nihilism') },
    {
      type: 'p',
      text: T(
        '“Tanrı öldü” bir metafizik iddia deyil, mədəni diaqnozdur: xristian Tanrısına inam inandırıcılığını itirib, ona söykənən əxlaq isə çökmək təhlükəsindədir. Nitsşe bu boşluğun nihilizmə — heç bir dəyərin qalmadığı hissinə — gətirə biləcəyindən narahatdır.',
        '“God is dead” is a cultural diagnosis rather than a metaphysical claim: belief in the Christian God has lost its credibility, and the morality built on it is in danger of collapse. Nietzsche is concerned that this void may lead to nihilism — the sense that no values remain.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Əxlaqın tənqidi və genealogiya', 'The critique of morality and genealogy') },
    {
      type: 'p',
      text: T(
        '*Əxlaqın genealogiyası*nda Nitsşe əxlaqi anlayışların tarixi və psixoloji mənşəyini izləyir. Onun hekayəsinə görə əvvəlcə üstünlük və gücü “yaxşı”, zəifliyi “pis” sayan “ağa əxlaqı” vardı; sonra güclülərə nifrət və kin (*ressentiment*) ilə “qul üsyanı” baş verdi və “xeyir–şər” əxlaqı yarandı.',
        'In *On the Genealogy of Morality* Nietzsche traces the historical and psychological origins of moral concepts. In his story there was first a “master morality” calling excellence and strength “good” and weakness “bad”; then, driven by resentful hatred of the powerful (*ressentiment*), a “slave revolt in morality” produced the morality of “good and evil”.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Həyatı təsdiqləmək', 'Affirming life') },
    {
      type: 'p',
      text: T(
        'Nitsşe əzabı özünücəzaya çevirən asketizmi psixoloji cəhətdən zərərli sayır və onun əvəzinə həyatı olduğu kimi qəbul etməyi (*amor fati*) dəyərləndirir. Dəyərlər tapılmır, yaradılır; mən də hazır verilmir, “üslub” vasitəsilə qazanılan bir şeydir.',
        'Nietzsche regards asceticism, which turns suffering into self-punishment, as psychologically harmful, and values instead accepting life as it is (*amor fati*). Values are created, not discovered; the self too is not given but achieved, often through “style”.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'death-of-god',
      term: 'Gott ist tot',
      name: T('Tanrının ölümü', 'The death of God'),
      short: T('Xristian Tanrısına inamın inandırıcılığını itirməsi və bunun əxlaq üçün nəticələri.', 'The loss of credibility of belief in the Christian God, and what follows for morality.'),
      detail: T(
        'İfadə *Şən elm* əsərindədir (§125, “dəli adam” hissəsi). Nitsşenin iddiası budur ki, bu hadisənin nəticələri hələ dərk olunmayıb: əgər Tanrı yoxdursa, Ona söykənən dəyərlər də əsassız qalır.',
        'The phrase is in *The Gay Science* (§125, “the madman”). Nietzsche’s claim is that the consequences of this event have not yet been grasped: if there is no God, the values resting on Him lose their ground.',
      ),
      context: T('XIX əsrdə elm və tənqidi düşüncənin dinə təsiri fonunda.', 'Against the background of the impact of science and critical thought on religion in the 19th century.'),
      example: T(
        'İnsanların artıq dinə inanmadığı halda dini mənşəli əxlaq qaydalarını “özlüyündə aydın” saymaları — Nitsşe məhz bu ziddiyyəti göstərir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'People who no longer believe in religion yet treat morals of religious origin as self-evident — exactly the tension Nietzsche points to. (This example was written for this page.)',
      ),
      role: T('Onun bütün dəyər tənqidinin başlanğıc nöqtəsi.', 'The starting point of his whole critique of values.'),
      related: ['genealogy'],
      cite: ['sep', 'eKGWB'],
    },
    {
      id: 'genealogy',
      term: 'Genealogie',
      name: T('Genealogiya və ressentiment', 'Genealogy and ressentiment'),
      short: T('Əxlaqi anlayışların tarixi-psixoloji mənşəyini araşdırmaq.', 'Investigating the historical and psychological origins of moral concepts.'),
      detail: T(
        'Genealogiya bir dəyərin haradan gəldiyini soruşur ki, onun bizə necə xidmət etdiyini görək. “Qul əxlaqı” güclülərə qarşı kinin (*ressentiment*) yaratdığı dəyərlərdir: təvazökarlıq, itaət, mərhəmət.',
        'Genealogy asks where a value came from in order to see how it serves us. “Slave morality” consists of values created by resentment (*ressentiment*) against the powerful: humility, obedience, pity.',
      ),
      context: T(
        'Nitsşe bu tarixi bir sənəd kimi deyil, provokativ hipotez kimi təqdim edir; onun tarixi dəqiqliyi ayrıca müzakirə mövzusudur.',
        'Nietzsche offers this not as documented history but as a provocative hypothesis; its historical accuracy is a separate question.',
      ),
      example: T(
        'Uğur qazana bilməyən birinin uğurlu insanları “təkəbbürlü” adlandırıb öz zəifliyini “təvazökarlıq” kimi təqdim etməsi — Nitsşenin ressentiment təsvirinə uyğun psixoloji model. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone who cannot succeed calling successful people “arrogant” and presenting his own weakness as “modesty” — a psychological pattern fitting Nietzsche’s description of ressentiment. (This example was written for this page.)',
      ),
      role: T('Əxlaq tənqidinin əsas metodu.', 'The main method of his critique of morality.'),
      related: ['death-of-god', 'will-to-power'],
      cite: ['sep'],
    },
    {
      id: 'will-to-power',
      term: 'Wille zur Macht',
      name: T('Hakimiyyət iradəsi', 'Will to power'),
      short: T('Güc, böyümə və müqaviməti aşma — həyatla bağlı mərkəzi dəyərlər.', 'Power, growth and overcoming resistance — central values tied to life.'),
      detail: T(
        'Nitsşe həyatı özünü qorumaqdan çox, böyümək və müqaviməti aşmaq kimi görür. İfadənin dəqiq mənası mübahisəlidir: bəziləri onu psixoloji iddia (insanlar əslində nə istəyir), bəziləri isə dəyər iddiası (nə dəyərlidir) kimi oxuyur.',
        'Nietzsche sees life less as self-preservation than as growth and the overcoming of resistance. The exact meaning is disputed: some read it as a psychological claim (what people really want), others as a claim about value (what is worth having).',
      ),
      context: T(
        'Eyni adlı kitab Nitsşenin özünün deyil, ölümündən sonra bacısının qeyd dəftərlərindən tərtib etdiyi topludur.',
        'The book of the same name is not Nietzsche’s own but a posthumous selection from his notebooks made by his sister.',
      ),
      example: T(
        'İdmançının rekord üçün deyil, öz həddini aşmaq üçün məşq etməsi — müqaviməti aşmaq kimi oxunuşa uyğun nümunə. (Bu nümunə bu səhifə üçün yazılıb.)',
        'An athlete training not for a record but to surpass their own limit — an example fitting the reading as overcoming resistance. (This example was written for this page.)',
      ),
      role: T('Dəyər tənqidini müsbət dəyərlərlə əvəz etmək cəhdinin mərkəzi.', 'Central to his attempt to replace criticism of values with positive values.'),
      related: ['genealogy', 'recurrence'],
      cite: ['sep'],
    },
    {
      id: 'recurrence',
      term: 'ewige Wiederkunft',
      name: T('Əbədi qayıdış', 'Eternal recurrence'),
      short: T('Həyatının olduğu kimi sonsuz dəfə təkrarlanmasını istəyə bilərsənmi?', 'Could you will your life to recur, exactly as it is, endlessly?'),
      detail: T(
        '*Şən elm*də (§341) bir “cin” soruşur: bu həyatı təkrar-təkrar yaşamalı olsaydın, buna lənət oxuyardın, yoxsa sevinərdin? SEP bunu həyatı təsdiqləmənin sınağı kimi təqdim edir.',
        'In *The Gay Science* (§341) a “demon” asks: if you had to live this life again and again, would you curse it or rejoice? The SEP presents it as a test of life-affirmation.',
      ),
      context: T(
        'Nitsşe onu *Zərdüşt*də əsas ideya kimi təqdim edir; kosmoloji iddia olub-olmadığı mübahisəlidir.',
        'Nietzsche presents it as a central idea in *Zarathustra*; whether it is a cosmological claim is debated.',
      ),
      example: T(
        'Peşman olduğun bir günün yenidən olduğu kimi təkrarlanmasını düşünmək və bundan nə dəyişmək istədiyini soruşmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Imagining a day you regret recurring exactly as it was, and asking what you would want to change. (This example was written for this page.)',
      ),
      role: T('*Amor fati* — taleyi sevmək — idealının sınağı.', 'The test of the ideal of *amor fati* — loving one’s fate.'),
      related: ['will-to-power'],
      cite: ['sep', 'eKGWB'],
    },
    {
      id: 'perspectivism',
      term: 'Perspektivismus',
      name: T('Perspektivizm', 'Perspectivism'),
      short: T('Bilik həmişə bir perspektivdən gəlir; daha çox perspektiv daha tam anlayış verir.', 'Knowledge always comes from a perspective; more perspectives give fuller understanding.'),
      detail: T(
        'Nitsşeyə görə “neytral” bir baxış nöqtəsi yoxdur: bilik maraqlar və hisslərlə formalaşan perspektivlərdən doğur. Lakin bu, “hər şey eyni dərəcədə doğrudur” demək deyil: bir mövzuya nə qədər çox gözlə baxsaq, onu bir o qədər yaxşı anlayarıq.',
        'For Nietzsche there is no “neutral” standpoint: knowledge comes from perspectives shaped by interests and affects. But this is not “everything is equally true”: the more eyes we bring to a matter, the more completely we understand it.',
      ),
      context: T('*Əxlaqın genealogiyası* III, §12-də ən aydın ifadəsini tapır.', 'Finds its clearest statement in *On the Genealogy of Morality* III, §12.'),
      example: T(
        'Eyni hadisəni həkim, hüquqşünas və ailə üzvünün gözü ilə təsvir etmək — hər biri nəyisə göstərir, birlikdə daha tam mənzərə yaradır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Describing one event through the eyes of a doctor, a lawyer and a family member — each shows something, together they give a fuller picture. (This example was written for this page.)',
      ),
      role: T('Bilik nəzəriyyəsi; həm də dəyərlərin yaradılması ideyası ilə bağlıdır.', 'His theory of knowledge; also tied to the idea that values are created.'),
      related: ['genealogy'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Tragediyanın doğuluşu', 'The Birth of Tragedy'),
      original: 'Die Geburt der Tragödie',
      date: T('1872', '1872'),
      kind: 'written',
      subject: T('Yunan tragediyası, Apollon və Dionis', 'Greek tragedy, the Apollonian and Dionysian'),
      about: T('İlk kitabı; Vaqnerin musiqisi ilə yunan tragediyasını birləşdirir.', 'His first book; links Wagner’s music with Greek tragedy.'),
      cite: ['sep'],
    },
    {
      title: T('İnsani, həddən artıq insani', 'Human, All Too Human'),
      original: 'Menschliches, Allzumenschliches',
      date: T('1878', '1878'),
      kind: 'written',
      subject: T('Psixologiya, mədəniyyət', 'Psychology, culture'),
      about: T('Aforistik üsluba keçid.', 'His turn to the aphoristic style.'),
      cite: ['sep'],
    },
    {
      title: T('Şən elm', 'The Gay Science'),
      original: 'Die fröhliche Wissenschaft',
      date: T('1882; genişləndirilmiş 1887', '1882; expanded 1887'),
      kind: 'written',
      subject: T('Tanrının ölümü, əbədi qayıdış', 'The death of God, eternal recurrence'),
      about: T('§125 “dəli adam”, §341 “ən ağır yük”.', '§125 “the madman”, §341 “the greatest weight”.'),
      cite: ['sep', 'eKGWB'],
    },
    {
      title: T('Zərdüşt belə deyirdi', 'Thus Spoke Zarathustra'),
      original: 'Also sprach Zarathustra',
      date: T('1883–1885', '1883–1885'),
      kind: 'written',
      subject: T('Fəlsəfi-poetik mətn', 'Philosophical-poetic work'),
      about: T('Fövqəlinsan və əbədi qayıdış ideyalarının poetik təqdimatı.', 'A poetic presentation of the overman and eternal recurrence.'),
      cite: ['sep'],
    },
    {
      title: T('Xeyir və şərdən o tərəfdə', 'Beyond Good and Evil'),
      original: 'Jenseits von Gut und Böse',
      date: T('1886', '1886'),
      kind: 'written',
      subject: T('Fəlsəfə və əxlaq tənqidi', 'Critique of philosophy and morality'),
      about: T('Fəlsəfəçilərin “həqiqət iradəsi”ni sorğulayır.', 'Questions philosophers’ “will to truth”.'),
      cite: ['sep'],
    },
    {
      title: T('Əxlaqın genealogiyası', 'On the Genealogy of Morality'),
      original: 'Zur Genealogie der Moral',
      date: T('1887', '1887'),
      kind: 'written',
      subject: T('Əxlaqın mənşəyi', 'The origins of morality'),
      about: T('Üç esse: ağa və qul əxlaqı, günah və vicdan, asketik ideallar.', 'Three essays: master and slave morality, guilt and conscience, ascetic ideals.'),
      cite: ['sep'],
    },
    {
      title: T('Bütlərin qürubu', 'Twilight of the Idols'),
      original: 'Götzen-Dämmerung',
      date: T('1888-də yazılıb', 'written 1888'),
      kind: 'written',
      subject: T('Mədəniyyət tənqidi; “Sokrat problemi”', 'Cultural critique; “The Problem of Socrates”'),
      about: T('Qısa, polemik əsər.', 'A short polemical work.'),
      cite: ['sep'],
    },
    {
      title: T('Antixrist və Ecce Homo', 'The Antichrist and Ecce Homo'),
      date: T('1888-də yazılıb; ölümündən sonra nəşr', 'written 1888; published posthumously'),
      kind: 'written',
      subject: T('Xristianlığın tənqidi; avtobioqrafiya', 'Critique of Christianity; autobiography'),
      about: T('Bacısı tərəfindən nəşr edilib.', 'Published by his sister.'),
      cite: ['sep'],
    },
    {
      title: T('Hakimiyyət iradəsi', 'The Will to Power'),
      original: 'Der Wille zur Macht',
      kind: 'compiled',
      subject: T('Qeyd dəftərlərindən seçmə', 'A selection from the notebooks'),
      about: T('Nitsşenin kitabı deyil: bacısı Elizabetin onun qeydlərindən tərtib etdiyi toplu.', 'Not a book by Nietzsche: a compilation from his notes made by his sister Elisabeth.'),
      status: T(
        'SEP-ə görə Nitsşenin planlarını pis əks etdirir və bacısının antisemit baxışları ilə təhrif olunub. Akademik tədqiqat üçün Colli–Montinari tənqidi nəşri (eKGWB) istifadə olunur.',
        'According to the SEP it poorly reflects his plans and was distorted by his sister’s anti-Semitic views. Scholars use the Colli–Montinari critical edition (eKGWB) instead.',
      ),
      cite: ['sep', 'eKGWB'],
    },
  ],
  relations: [
    {
      kind: 'influence',
      name: T('Artur Şopenhauer', 'Arthur Schopenhauer'),
      why: T(
        'Gəncliyində Şopenhauerin iradə fəlsəfəsindən dərin təsirləndi; sonralar onun həyatı inkar edən pessimizmindən ayrıldı.',
        'In youth he was deeply influenced by Schopenhauer’s philosophy of will; later he broke with its life-denying pessimism.',
      ),
      cite: ['sep'],
    },
    {
      kind: 'influence',
      name: T('Rixard Vaqner', 'Richard Wagner'),
      why: T(
        'Nitsşe Vaqnerlərin evində tez-tez qonaq olurdu; dostluq 1876-dan sonra soyudu və 1878-in əvvəlində *İnsani, həddən artıq insani*ni göndərəndə faktiki olaraq bitdi. 1888-də *Vaqner hadisəsi*ni yazdı.',
        'Nietzsche was a frequent guest in the Wagner household; the friendship soured after 1876 and effectively ended in early 1878, when he sent *Human, All-too-human*. In 1888 he wrote *The Wagner Case*.',
      ),
      cite: ['sep'],
    },
    {
      kind: 'predecessor',
      person: 'socrates',
      why: T(
        'Nitsşe Sokratı ağlı instinktə qarşı qoyan “tənəzzül” simvolu kimi tənqid edir (“Sokrat problemi”).',
        'Nietzsche criticises Socrates as a symbol of decline who set reason against instinct (“The Problem of Socrates”).',
      ),
      cite: ['eKGWB'],
    },
    {
      kind: 'influenced',
      name: T('Ekzistensializm', 'Existentialism'),
      why: T(
        'SEP-ə görə hərəkatın konseptual əsası XIX əsrdə Kyerkeqor və Nitsşe tərəfindən qoyulub; Nitsşe “Tanrının ölümü”ndən sonrakı nihilizm böhranı haqqında ən təsirli mütəfəkkirdir.',
        'According to the SEP the movement’s conceptual groundwork was laid in the 19th century by Kierkegaard and Nietzsche; Nietzsche is the most influential thinker on the crisis of nihilism after the “death of God”.',
      ),
      cite: ['existentialism-sep'],
    },
    {
      kind: 'influenced',
      person: 'camus',
      why: T(
        'Kamyu *Toylar*da Nitsşenin “Pandoranın qutusu” oxunuşundan istifadə edir; hər ikisi “Tanrı öldü” nöqtəsindən başlayır, Kamyunun xoşbəxtlik anlayışı isə həyatı ağrıları ilə birlikdə təsdiqləmə çağırışına yaxındır.',
        'In *Nuptials* Camus draws on Nietzsche’s reading of Pandora’s box; both start from the death of God, and Camus’s idea of happiness is close to Nietzsche’s call to affirm life, pain included.',
      ),
      cite: ['camus-sep'],
    },
    {
      kind: 'similar',
      person: 'kierkegaard',
      why: T(
        'Birbaşa təsir yoxdur. Hər ikisi sistem fəlsəfəsini rədd edir və fərdin dəyərlər qarşısındakı vəziyyətini mərkəzə qoyur; sonralar hər ikisi ekzistensializmin sələfi sayıldı.',
        'No direct influence. Both reject system-building and centre on the individual’s situation before values; both were later counted as forerunners of existentialism.',
      ),
      cite: ['existentialism-sep'],
    },
  ],
  critiques: [
    {
      title: T('Nasist mənimsəməsi və təhrif', 'Nazi appropriation and distortion'),
      objection: T(
        'XX əsrin əvvəllərində Nitsşenin adı millətçi və nasist təbliğatında istifadə olundu; bunun bir səbəbi bacısının antisemit baxışlarla təhrif etdiyi nəşrlər idi.',
        'In the early 20th century Nietzsche’s name was used in nationalist and Nazi propaganda; one reason was editions distorted by his sister’s anti-Semitic views.',
      ),
      reply: T(
        'Sonrakı tənqidi nəşr (KGA/KSA, Colli–Montinari) onun mətnlərini bacısının müdaxiləsindən ayırdı; SEP qeyd edir ki, bacısının antisemit baxışları Nitsşenin özünü çox narahat edirdi.',
        'The later critical edition (KGA/KSA, Colli–Montinari) separated his texts from his sister’s interventions; the SEP notes that her anti-Semitic commitments were extremely distressing to Nietzsche himself.',
      ),
      cite: ['sep', 'eKGWB'],
    },
    {
      title: T('Perspektivizmin özünü təkzib etməsi', 'Does perspectivism refute itself?'),
      objection: T(
        'Əgər hər bilik yalnız bir perspektivdirsə, “hər bilik perspektivdir” iddiası da yalnız bir perspektivdir — onda niyə onu qəbul edək?',
        'If all knowledge is only a perspective, then “all knowledge is perspectival” is only a perspective too — so why accept it?',
      ),
      reply: T(
        'SEP-in təqdim etdiyi oxunuşa görə Nitsşe həqiqəti inkar etmir: daha çox perspektiv daha tam anlayış verir, bu da perspektivlər arasında yaxşı və pis olanı ayırmağa imkan verir.',
        'On the reading presented by the SEP Nietzsche does not deny truth: more perspectives yield fuller understanding, which allows better and worse perspectives to be told apart.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Hakimiyyət iradəsi nədir?', 'What is the will to power?'),
      objection: T(
        'Tənqidçilər və şərhçilər bu ideyanın psixoloji iddia, dəyər iddiası, yoxsa metafizika olduğunu soruşur; ifadənin qeyri-müəyyənliyi onun elitar və ya zorakı oxunuşlarına da yol açıb.',
        'Critics and interpreters ask whether the idea is a psychological claim, a claim about value, or metaphysics; its vagueness has also invited elitist or violent readings.',
      ),
      reply: T(
        'SEP-də təqdim olunan müasir şərhlər onu əsasən müqaviməti aşmaq və böyümə dəyəri kimi oxuyur.',
        'Recent interpretations presented in the SEP mostly read it as the value of overcoming resistance and growth.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    {
      id: 'eKGWB',
      kind: 'primary',
      form: 'text',
      author: 'Friedrich Nietzsche; ed. Giorgio Colli, Mazzino Montinari',
      title: 'Digital Critical Edition of the Complete Works and Letters (eKGWB)',
      container: 'Nietzsche Source',
      url: 'https://www.nietzschesource.org/',
      locator: T('əsər və paraqraf (§) ilə', 'cited by work and section (§)'),
      accessed: ACCESSED,
    },
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'R. Lanier Anderson',
      title: 'Friedrich Nietzsche',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/nietzsche/',
      accessed: ACCESSED,
    },
    {
      id: 'existentialism-sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Kevin Aho',
      title: 'Existentialism',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/existentialism/',
      accessed: ACCESSED,
    },
    {
      id: 'camus-sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Ronald Aronson',
      title: 'Albert Camus',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/camus/',
      accessed: ACCESSED,
    },
  ],
}
