import { ACCESSED, T } from './text'
import type { Profile } from './types'

export const profile: Profile = {
  id: 'seneca',
  intro: T(
    'Roma stoiki, yazıçı və dövlət adamı. Lusiliyə məktubları və əxlaqi esseləri ilə stoik etikanı gündəlik həyatın dilinə çevirdi; eyni zamanda imperator Neronun müşaviri kimi fəlsəfə ilə siyasi hakimiyyət arasındakı gərginliyin canlı nümunəsi oldu.',
    'Roman Stoic, writer and statesman. In his letters to Lucilius and his moral essays he turned Stoic ethics into the language of everyday life; as adviser to the emperor Nero he also became a living example of the tension between philosophy and political power.',
  ),
  tradition: T('Roma stoisizmi · etika', 'Roman Stoicism · ethics'),
  overview: [
    {
      type: 'p',
      text: T(
        'Lusius Anney Seneka (təx. e.ə. 1 – b.e. 65) İspaniyanın Korduba (Kordova) şəhərində doğulub, Romada ritorika və fəlsəfə təhsili alıb. O, həm Romanın ən məhsuldar yazıçılarından biri, həm də imperator sarayında nüfuzlu siyasətçi idi.',
        'Lucius Annaeus Seneca (c. 1 BCE – 65 CE) was born in Corduba (Córdoba) in Spain and educated in rhetoric and philosophy in Rome. He was one of Rome’s most prolific writers and an influential politician at the imperial court.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Seneka özünü stoik ənənənin içində görür, amma heç kimin “şagirdi” saymır: Platon və digər məktəblərdən də sərbəst fikir götürür, texniki məntiqə az maraq göstərir. Onu ən çox maraqlandıran mükəmməl müdrik deyil, ona doğru irəliləyən adi insandır (*proficiens*) — gündəlik özünü yoxlama, qəzəb və qorxu ilə mübarizə, zamanı dəyərləndirmək.',
        'Seneca sees himself within the Stoic tradition but as nobody’s disciple: he freely draws on Plato and other schools and has little interest in technical logic. His focus is not the perfect sage but the ordinary person making progress towards wisdom (*proficiens*) — daily self-examination, the struggle with anger and fear, and the right use of time.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        {
          when: T('təx. e.ə. 1', 'c. 1 BCE'),
          what: T('Kordubada doğulur (doğum ili təxminidir; bəzi mənbələr e.ə. 4-ü göstərir).', 'Born in Corduba (the year is an estimate; some sources give 4 BCE).'),
          uncertain: true,
          cite: ['sep', 'iep'],
        },
        { when: T('gəncliyi', 'youth'), what: T('Romada ritorika və fəlsəfə təhsili alır.', 'Educated in rhetoric and philosophy in Rome.'), cite: ['sep'] },
        { when: T('41', '41 CE'), what: T('Kaliqulanın bacısı ilə zina ittihamı ilə Korsikaya sürgün edilir.', 'Exiled to Corsica, accused of adultery with Caligula’s sister.'), cite: ['sep'] },
        { when: T('49', '49 CE'), what: T('Romaya qayıdır; yeniyetmə Neronun müəllimi olur.', 'Returns to Rome and becomes the teacher of the adolescent Nero.'), cite: ['sep'] },
        {
          when: T('54', '54 CE'),
          what: T(
            'Neron imperator olur; Seneka onun müşaviri kimi böyük nüfuz qazanır. Neron üçün *Mərhəmət haqqında*nı yazır.',
            'Nero becomes emperor; Seneca, as his adviser, gains great influence. He writes *On Mercy* for Nero.',
          ),
          cite: ['sep'],
        },
        {
          when: T('62–65', '62–65 CE'),
          what: T('Saraydan uzaqlaşaraq qısa təqaüd dövrü; *Lusiliyə məktublar* bu illərdə yazılır.', 'A brief retirement away from court; the *Letters to Lucilius* are written in these years.'),
          cite: ['sep'],
        },
        {
          when: T('65', '65 CE'),
          what: T('Pizon sui-qəsdində iştirakda ittiham olunur və intihara məcbur edilir.', 'Charged with complicity in the Pisonian conspiracy and forced to commit suicide.'),
          cite: ['sep'],
        },
      ],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Sürgün və sui-qəsd: nə qədər dəqiqdir?', 'Exile and conspiracy: how certain?'),
      text: T(
        'Zina ittihamında günahı mənbələrdə aydın təsdiqlənmir. Pizon sui-qəsdində isə iştirak etmiş ola bilər; Tacit onun planı bildiyi barədə şayiəni qeyd edir.',
        'His guilt in the adultery case is not clearly attested. In the Pisonian conspiracy he may well have been involved; Tacitus reports a rumour that he knew of the plan.',
      ),
      cite: ['iep'],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Stoik çərçivə', 'The Stoic framework') },
    {
      type: 'p',
      text: T(
        'Stoiklərə görə yalnız fəzilət həqiqi xeyirdir; sərvət, sağlamlıq, şöhrət “fərqsiz” şeylərdir. Seneka bunu yumşaldır: sərvət və sağlamlığın dəyəri var, amma xoşbəxtliyə heç nə əlavə etmir. Bu, onun öz zəngin həyatı ilə fəlsəfəsi arasında körpü idi.',
        'For the Stoics only virtue is truly good; wealth, health and fame are “indifferent”. Seneca nuances this: wealth and health have value but add nothing to happiness. This was his bridge between his own wealthy life and his philosophy.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Hisslər və mühakimə', 'Emotions and judgement') },
    {
      type: 'p',
      text: T(
        'Stoik təlimə uyğun olaraq Seneka tam hissləri (qəzəb, qorxu, kədər) mühakimələr kimi görür: onlar bizim razılığımızla yaranır. Lakin iradəmizdən asılı olmayan ilkin hərəkətlər də var — diksinmək, rəngi qaçmaq. Bunlar hələ hiss deyil. Seneka iddia edir ki, hissləri “mötədil” etmək olmaz; “mötədil hiss” “mötədil dəlilik” qədər absurddur (*Məktub* 85.9).',
        'In line with Stoic teaching Seneca treats full emotions (anger, fear, grief) as judgements: they arise with our assent. But there are also involuntary first movements — a start, turning pale — which are not yet emotions. He argues that emotions cannot be moderated; a “moderate emotion” is as absurd as “moderate madness” (*Letter* 85.9).',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Zaman və ölüm', 'Time and death') },
    {
      type: 'p',
      text: T(
        'Həyatın qısalığı Senekanın ən çox qayıtdığı mövzulardandır: zamanın çox hissəsini boşuna xərcləyirik və yalnız indini yaxşı istifadə etmək bizim əlimizdədir (*Məktub* 12; *Təbiət sualları* III kitabının girişi).',
        'The shortness of life is one of the themes he returns to most: we waste much of our time, and only using the present well is in our power (*Letter* 12; the opening of *Natural Questions* Book III).',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Siyasət: hökmdara güzgü', 'Politics: a mirror for the ruler') },
    {
      type: 'p',
      text: T(
        '*Mərhəmət haqqında* gənc Nerona ünvanlanıb və hökmdara öz gücünü mərhəmətlə idarə etməyi öyrədir; bu, “hökmdar güzgüsü” janrının erkən nümunəsi sayılır.',
        '*On Mercy* is addressed to the young Nero and teaches the ruler to govern his power with clemency; it is counted an early example of the “mirror for princes” genre.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'passions',
      term: 'affectus / πάθος',
      name: T('Hisslər mühakimədir', 'Emotions as judgements'),
      short: T('Qəzəb, qorxu, kədər bizim razılıq verdiyimiz yanlış mühakimələrdir.', 'Anger, fear and grief are mistaken judgements to which we give assent.'),
      detail: T(
        'Nə isə bizə xəsarət yetirdiyini düşünəndə ilk təəssürat iradəmizdən asılı deyil; qəzəb isə “bu, ədalətsizlikdir və cavab verməliyəm” fikrinə razılıq verəndə başlayır. *Qəzəb haqqında* əsərində Seneka qəzəbi bir növ istək — intiqam istəyi — kimi təsvir edir.',
        'When something seems to have wronged us, the first impression is not up to us; anger begins only when we assent to the thought “this is unjust and I must respond”. In *On Anger* Seneca describes anger as a kind of desire — a desire for revenge.',
      ),
      context: T(
        'Erkən stoiklərdən (Xrisipp) gələn təlimdir; Seneka ona “ilkin hərəkətlər” ayrımını aydın şəkildə əlavə edir.',
        'A doctrine from the early Stoics (Chrysippus); Seneca makes the distinction of “first movements” explicit.',
      ),
      example: T(
        'Kimsə sıraya girir: ürəyin döyüntüsü sürətlənir (ilkin hərəkət); “bu adam məni təhqir etdi, cavab verməliyəm” düşüncəsinə razılıq versən, qəzəb başlayır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone jumps the queue: your heart races (first movement); if you assent to “he insulted me and I must respond”, anger begins. (This example was written for this page.)',
      ),
      role: T('Onun praktik etikasının əsası: hissi dəyişmək üçün mühakiməni dəyişmək lazımdır.', 'The basis of his practical ethics: to change an emotion, change the judgement.'),
      related: ['first-movements', 'self-exam'],
      cite: ['sep'],
    },
    {
      id: 'first-movements',
      term: 'primi motus / propatheiai',
      name: T('İlkin hərəkətlər', 'First movements'),
      short: T('Razılıqdan əvvəl gələn, iradədən asılı olmayan reaksiyalar.', 'Involuntary reactions that come before assent.'),
      detail: T(
        'Diksinmək, qızarmaq, gözlənilməz xəbərə ürəyin sıxılması — bunlar müdrikdə də olur və hiss sayılmır. Hiss ancaq ağıl bu təəssürata “bəli” deyəndə yaranır.',
        'Starting, blushing, a sinking heart at sudden news — these happen even to the sage and are not emotions. An emotion arises only when reason says “yes” to the impression.',
      ),
      context: T('Bu ayrım stoik idealın insanı hissiz bir daşa çevirdiyi tənqidinə cavabdır.', 'The distinction answers the criticism that the Stoic ideal turns people into unfeeling stones.'),
      example: T(
        'Səhnəyə çıxmazdan əvvəl əllərin titrəməsi — ilkin hərəkət; “mütləq biabır olacağam” düşüncəsini qəbul etmək — qorxu. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Hands shaking before going on stage — a first movement; accepting the thought “I am sure to disgrace myself” — fear. (This example was written for this page.)',
      ),
      role: T('Hisslər təliminin incə nöqtəsi; insan təbiətinə daha real baxış.', 'The fine point of his theory of emotions; a more realistic view of human nature.'),
      related: ['passions'],
      cite: ['sep'],
    },
    {
      id: 'self-exam',
      term: 'cotidiana inquisitio',
      name: T('Axşam özünü yoxlama', 'Evening self-examination'),
      short: T('Hər axşam günün əməllərini nəzərdən keçirmək.', 'Reviewing the day’s actions every evening.'),
      detail: T(
        '*Qəzəb haqqında* III.36-da Seneka təsvir edir ki, hər gecə yatmazdan əvvəl özünə suallar verir: bu gün hansı pis vərdişimi düzəltdim? Harada səhv etdim? Məqsəd özünü cəzalandırmaq deyil, sabah daha yaxşı etmək üçün özünü tanımaqdır.',
        'In *On Anger* III.36 Seneca describes questioning himself every night before sleep: which bad habit did I cure today? Where did I go wrong? The aim is not self-punishment but self-knowledge, to do better tomorrow.',
      ),
      context: T(
        'Bu praktika, SEP-ə görə, stoik ruh nəzəriyyəsini dəyişmir, lakin özünü təkmilləşdirməyə yönəlmiş Seneka fəlsəfəsinin tipik nümunəsidir.',
        'According to the SEP the practice does not revise Stoic assumptions about the soul, but it is typical of Seneca’s philosophy of self-improvement.',
      ),
      example: T(
        'Gün sonunda “bu gün kimə səbirsiz yanaşdım və niyə?” sualını qeyd dəftərinə yazmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Writing in a notebook at the end of the day: “who was I impatient with today, and why?” (This example was written for this page.)',
      ),
      role: T('Müdrikliyə irəliləyənin (*proficiens*) gündəlik aləti.', 'The daily tool of someone progressing towards wisdom (*proficiens*).'),
      related: ['passions', 'g:stoicism'],
      cite: ['sep'],
    },
    {
      id: 'time',
      term: 'de brevitate vitae',
      name: T('Zamanın dəyəri', 'The value of time'),
      short: T('Həyat qısa deyil — biz onu boşuna xərcləyirik.', 'Life is not short — we waste it.'),
      detail: T(
        'Seneka göstərir ki, insanlar pullarını qoruyur, amma zamanlarını başqalarına asanlıqla verir. Zaman isə qaytarıla bilməyən yeganə sərvətdir; yaxşı yaşamaq indiki anı fəlsəfə və fəzilətlə doldurmaqdır.',
        'Seneca points out that people guard their money but hand out their time easily. Yet time is the one possession that cannot be returned; living well means filling the present with philosophy and virtue.',
      ),
      context: T('Roma elitasının siyasi karyera və ictimai vəzifələrlə dolu həyatına tənqiddir.', 'A critique of the Roman elite’s life, crowded with career and public duties.'),
      example: T(
        'Bir həftə ərzində telefonda keçirilən saatları saymaq və onları nəyə dəyişmək istədiyini düşünmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Counting the hours spent on a phone in a week and thinking what you would rather exchange them for. (This example was written for this page.)',
      ),
      role: T('Etikasının ən populyar mövzusu; ölümə hazırlıqla bağlıdır.', 'His most popular ethical theme; tied to preparation for death.'),
      related: ['self-exam'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Lusiliyə əxlaqi məktublar', 'Moral Letters to Lucilius'),
      original: 'Epistulae morales ad Lucilium',
      date: T('62–65', '62–65 CE'),
      kind: 'letters',
      subject: T('Praktik etika, ölüm, dostluq, fəlsəfə', 'Practical ethics, death, friendship, philosophy'),
      about: T('Gec dövrün əsəri; dosta yazılmış məktublar formasında stoik etikanın geniş təqdimatı.', 'A late work; an extended presentation of Stoic ethics in the form of letters to a friend.'),
      status: T('Senekanın özünə məxsusdur.', 'By Seneca himself.'),
      cite: ['sep', 'letters'],
    },
    {
      title: T('Dialoqlar (əxlaqi esselər)', 'Dialogues (Moral Essays)'),
      original: 'Dialogi',
      kind: 'written',
      subject: T('Qəzəb, həyatın qısalığı, ruh rahatlığı, xoşbəxt həyat, ilahi ədalət', 'Anger, the shortness of life, peace of mind, the happy life, providence'),
      about: T(
        'On əsərdə on iki kitab; *Qəzəb haqqında*, *Həyatın qısalığı haqqında*, *Ruhun rahatlığı haqqında*, *Xoşbəxt həyat haqqında* və üç təsəlli məktubu daxildir.',
        'Twelve books in ten works, including *On Anger*, *On the Shortness of Life*, *On Tranquillity of Mind*, *On the Happy Life* and three consolations.',
      ),
      status: T('“Dialoq” adı ənənəvidir; əksəriyyəti esse formasındadır.', 'The title “dialogues” is traditional; most are essays.'),
      cite: ['sep'],
    },
    {
      title: T('Mərhəmət haqqında', 'On Mercy'),
      original: 'De clementia',
      date: T('50-ci illərin ortası', 'mid-50s CE'),
      kind: 'written',
      subject: T('Siyasi etika', 'Political ethics'),
      about: T('Nerona ünvanlanıb; hökmdarın mərhəməti haqqında.', 'Addressed to Nero; on the ruler’s clemency.'),
      cite: ['sep'],
    },
    {
      title: T('Təbiət sualları', 'Natural Questions'),
      original: 'Naturales quaestiones',
      kind: 'written',
      subject: T('Meteorologiya və təbiət hadisələri', 'Meteorology and natural phenomena'),
      about: T('Təbiət araşdırması ilə əxlaqi düşüncəni birləşdirir.', 'Combines inquiry into nature with moral reflection.'),
      cite: ['sep'],
    },
    {
      title: T('Tragediyalar', 'Tragedies'),
      kind: 'written',
      subject: T('Ədəbiyyat', 'Literature'),
      about: T('*Medeya*, *Fedra*, *Fiyest* və başqaları; ehtirasların dağıdıcı gücünü göstərir.', '*Medea*, *Phaedra*, *Thyestes* and others; they show the destructive power of passion.'),
      status: T('Fəlsəfi əsərlərlə əlaqəsi ayrıca müzakirə mövzusudur.', 'How they relate to the philosophical works is a separate debate.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'predecessor',
      name: T('Xrisipp və erkən stoiklər', 'Chrysippus and the early Stoics'),
      why: T('Seneka onların sistemini qəbul edir, lakin özünü heç kimin şagirdi saymır.', 'Seneca accepts their system but regards himself as nobody’s disciple.'),
      cite: ['sep'],
    },
    {
      kind: 'similar',
      person: 'epictetus',
      why: T(
        'Hər ikisi Roma dövrü stoikidir və praktik etikaya önəm verir; aralarında birbaşa müəllim–tələbə əlaqəsi yoxdur.',
        'Both are Roman-era Stoics focused on practical ethics; there is no direct teacher–student link.',
      ),
      cite: ['stoicism-sep'],
    },
    {
      kind: 'similar',
      person: 'marcus',
      why: T('Daha sonrakı stoik imperator; hakimiyyət və fəlsəfəni uzlaşdırmağa çalışan başqa bir nümunə.', 'A later Stoic emperor; another case of trying to reconcile power and philosophy.'),
      cite: ['stoicism-sep'],
    },
  ],
  critiques: [
    {
      title: T('İkiüzlülük ittihamı', 'The charge of hypocrisy'),
      objection: T(
        'Seneka sərvətə laqeyd olmağı təbliğ edirdi, amma özü Romanın ən varlı adamlarından idi və Neron kimi zalım bir hökmdara xidmət edirdi. Tacit *Annallar*da (13.42) siyasi rəqibi Publi Suilliusun onun böyük sərvətinə açıq hücumunu qeyd edir; bu iddiaları təsdiqləyən müstəqil dəlil azdır, amma ittiham əsrlər boyu yaşayıb.',
        'Seneca preached indifference to wealth while being one of the richest men in Rome and serving a tyrant like Nero. Tacitus (*Annals* 13.42) records the public attack of his political enemy Publius Suillius on his enormous wealth; little independent evidence confirms the claims, but the charge has lasted.',
      ),
      reply: T(
        'Senekanın özü sərvətə “dəyəri var, amma xoşbəxtliyə heç nə əlavə etmir” deyə yanaşır; *Xoşbəxt həyat haqqında* əsərində filosofun da sərvətə sahib ola biləcəyini, əsas olanın ona bağlanmamaq olduğunu müdafiə edir.',
        'Seneca’s own position is that wealth has value but adds nothing to happiness; in *On the Happy Life* he defends the view that a philosopher may own wealth as long as he is not attached to it.',
      ),
      cite: ['tacitus', 'iep', 'vita', 'sep'],
    },
    {
      title: T('Hissləri tamamilə yox etmək', 'Eliminating emotions altogether'),
      objection: T(
        'Hissləri “mötədil” etməyi rədd edib onları tamamilə aradan qaldırmaq tələbi insan təbiətinə zidd görünür. Hətta Senekanın təsəlli məktublarının mötədil kədərə icazə verib-vermədiyi tədqiqatçılar arasında mübahisəlidir.',
        'Rejecting moderation of emotions in favour of their removal looks contrary to human nature. Scholars even debate whether Seneca’s consolations permit moderate grief.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Kosmopolitizmin hüdudları', 'The limits of his cosmopolitanism'),
      objection: T(
        'SEP qeyd edir ki, Senekanın bütün insanların qohumluğu ideyası hüquqsuz qruplar haqqında alçaldıcı qeydlərlə və qadınların fəzilətinə məhdud baxışla kölgələnir.',
        'The SEP notes that Seneca’s cosmopolitanism is marred by derogatory remarks about disenfranchised groups and a limited view of women’s virtue.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    {
      id: 'letters',
      kind: 'primary',
      form: 'translation',
      author: 'Seneca; trans. Richard M. Gummere',
      title: 'Moral letters to Lucilius',
      container: 'Wikisource (Loeb translation, 1917–1925)',
      url: 'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius',
      locator: T('məktub nömrəsi və paraqraf ilə (məs. 85.9)', 'cited by letter and section (e.g. 85.9)'),
      accessed: ACCESSED,
    },
    { id: 'vita', kind: 'primary', form: 'text', author: 'Seneca', title: 'De vita beata (On the Happy Life)', locator: T('21–23-cü fəsillər', 'chapters 21–23') },
    { id: 'tacitus', kind: 'primary', form: 'text', author: 'Tacitus', title: 'Annals', locator: T('13.42', '13.42') },
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Katja Vogt',
      title: 'Seneca',
      container: 'Stanford Encyclopedia of Philosophy',
      date: '2007, rev. 2024',
      url: 'https://plato.stanford.edu/entries/seneca/',
      accessed: ACCESSED,
    },
    {
      id: 'iep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Robert Wagoner',
      title: 'Lucius Annaeus Seneca',
      container: 'Internet Encyclopedia of Philosophy',
      url: 'https://iep.utm.edu/seneca/',
      accessed: ACCESSED,
    },
    {
      id: 'stoicism-sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Dirk Baltzly',
      title: 'Stoicism',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/stoicism/',
      accessed: ACCESSED,
    },
  ],
}
