import { ACCESSED, T } from './text'
import type { Profile } from './types'

export const profile: Profile = {
  id: 'confucius',
  intro: T(
    'Qədim Çinin müəllimi və mütəfəkkiri. Onun adı ilə bağlı təlim — insanın əxlaqi tərbiyəsi, rituallar və ailə münasibətləri vasitəsilə yaxşı cəmiyyət qurmaq — iki min ildən artıq Şərqi Asiya düşüncəsinin əsasında dayanıb.',
    'A teacher and thinker of ancient China. The teaching linked to his name — building a good society through moral self-cultivation, ritual and family relationships — has stood at the centre of East Asian thought for more than two thousand years.',
  ),
  tradition: T('Konfutsiçilik (Ru ənənəsi) · etika və siyasi fəlsəfə', 'Confucianism (the Ru tradition) · ethics and political philosophy'),
  overview: [
    {
      type: 'p',
      text: T(
        'Konfutsi (Çincə *Kǒngzǐ*, “Ustad Kong”; şəxsi adı Kong Qiu) Çinin “Bahar və Payız” dövründə — siyasi parçalanma və müharibələr zamanı yaşayıb. Ənənəyə görə e.ə. 551-ci ildə Lu dövlətinin yaxınlığında, Zou-da doğulub. Ömrünün çoxunu müəllim kimi keçirib; onun adı ilə bağlı ən etibarlı hesab olunan mətn — *Lunyu* (“Seçilmiş söhbətlər”, Avropada *Analects*) — tələbələri və sonrakı nəsillər tərəfindən toplanıb.',
        'Confucius (Chinese *Kǒngzǐ*, “Master Kong”; personal name Kong Qiu) lived in China’s Spring and Autumn period — a time of political fragmentation and war. Tradition dates his birth to 551 BCE, in Zou near the state of Lu. He spent most of his life as a teacher; the text conventionally held most authoritative for his words — the *Lunyu* (“Selected Sayings”, known in Europe as the *Analects*) — was compiled by students and later generations.',
      ),
      cite: ['sep', 'iep'],
    },
    {
      type: 'p',
      text: T(
        'Onun əsas sualı belədir: insanlar necə yaxşı insan olur və cəmiyyət cəza ilə deyil, əxlaqi nümunə ilə necə idarə oluna bilər? Cavabı tərbiyədir: öyrənmə, rituallara (*li*) hörmət və başqasına qayğı (*ren*) insanı “nümunəvi insana” (*junzi*) çevirir; belə insanların idarəçiliyi isə cəmiyyəti qaydaya salır.',
        'His central question: how do people become good, and how can a society be governed by moral example rather than punishment? His answer is cultivation: learning, reverence for ritual (*li*) and care for others (*ren*) turn a person into an “exemplary person” (*junzi*); government by such people brings order to society.',
      ),
      cite: ['sep', 'analects'],
    },
    {
      type: 'note',
      tone: 'context',
      title: T('Tarixi əhəmiyyəti', 'Historical significance'),
      text: T(
        'Konfutsinin adı ilə bağlı ənənə (Çincə *Ru*) Han sülaləsi dövründə dövlətin dəstəklədiyi təlimə çevrildi və Çin, Koreya, Yaponiya, Vyetnamın təhsil və idarəçilik mədəniyyətinə dərindən təsir etdi. Onun özünü isə Konfutsiçiliyin “yaradıcısı”ndan çox, qədim ənənəni ötürən müəllim kimi təqdim etdiyi bilinir (*Lunyu* 7.1).',
        'The tradition linked to Confucius (Chinese *Ru*) became state-sponsored teaching under the Han dynasty and shaped the education and government of China, Korea, Japan and Vietnam. He himself, however, is remembered presenting himself less as a “founder” than as a teacher passing on an older tradition (*Analects* 7.1).',
      ),
      cite: ['iep', 'analects'],
    },
  ],
  biography: [
    {
      type: 'p',
      text: T(
        'Konfutsinin həyatı haqqında bildiklərimiz iki növ mənbədən gəlir: *Lunyu*-dakı qısa söhbət və epizodlar və təxminən e.ə. 100-cü ildə tarixçi Sima Qian-ın yazdığı ilk tərcümeyi-hal (*Shiji*, “Böyük Tarixçinin Qeydləri”). Sima Qian-ın hekayələri çox vaxt ibrətamizdir və təfərrüatları etibarlı sayılmır; ona görə də aşağıdakı tarixlərin çoxu ənənəvi tarixlərdir.',
        'What we know of Confucius’s life comes from two kinds of source: the short conversations and episodes of the *Analects*, and the first biography, written around 100 BCE by the historian Sima Qian (*Shiji*, “Records of the Grand Historian”). Sima Qian’s stories are often didactic and their details are not considered reliable; most of the dates below are therefore traditional.',
      ),
      cite: ['sep'],
    },
    {
      type: 'timeline',
      items: [
        {
          when: T('e.ə. 551', '551 BCE'),
          what: T('Lu dövlətinin cənubunda, Zou-da doğulur (ənənəvi tarix). Atası Lu-dandır.', 'Born in Zou, south of the state of Lu (traditional date). His father came from Lu.'),
          uncertain: true,
          cite: ['sep'],
        },
        {
          when: T('gəncliyi', 'youth'),
          what: T(
            'Kasıb, lakin təhsilə can atan gənc; özü sonralar 15 yaşında “könlünü öyrənməyə verdiyini” deyir.',
            'A poor young man devoted to learning; he later says he “set his heart on learning” at fifteen.',
          ),
          cite: ['analects'],
        },
        {
          when: T('e.ə. 509 və 500', '509 and 500 BCE'),
          what: T(
            '*Zuo* şərhinə görə Lu-da “İslah işləri rəhbəri” olur və Qi-dən gələn qonağın qəbulunda rituallara kömək edir.',
            'According to the *Zuo Commentary*, he serves Lu as Director of Corrections and assists with the rituals for a visiting dignitary from Qi.',
          ),
          uncertain: true,
          cite: ['sep'],
        },
        {
          when: T('sonrakı illər', 'later years'),
          what: T(
            'Lu-nu tərk edir; hekayələr onu Wei, Song, Chen, Cai və Chu dövlətlərində, ona qulaq asacaq hökmdar axtararkən göstərir.',
            'He leaves Lu; stories place him in Wei, Song, Chen, Cai and Chu, looking for a ruler who would listen.',
          ),
          uncertain: true,
          cite: ['sep'],
        },
        {
          when: T('müəllimlik', 'teaching'),
          what: T(
            'Ənənəyə görə 77 yaxın şagirdi və təxminən 3000 tələbəsi olub. *Lunyu*-da adı keçən şagirdlər arasında Yan Hui, Zilu və Zigong var.',
            'Tradition credits him with 77 close disciples and some 3,000 students. Disciples named in the *Analects* include Yan Hui, Zilu and Zigong.',
          ),
          uncertain: true,
          cite: ['sep', 'analects'],
        },
        { when: T('e.ə. 479', '479 BCE'), what: T('Vəfatı (ənənəvi tarix).', 'His death (traditional date).'), uncertain: true, cite: ['iep'] },
      ],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Nəyi dəqiq bilmirik', 'What we do not know for certain'),
      text: T(
        'Hansı vəzifələri tutduğu mənbədən mənbəyə dəyişir: Sima Qian ona daha yüksək vəzifələr (hətta müvəqqəti baş nazirlik) aid edir, daha erkən mənbələr isə daha təvazökar vəzifələr göstərir. Səyahətləri haqqındakı hekayələrin çoxu sonrakı dövrlərin ibrət hekayələridir.',
        'The offices he held vary from source to source: Sima Qian credits him with high posts (even acting chancellor), while earlier sources record more modest ones. Many of the travel stories are cautionary tales from later times.',
      ),
      cite: ['sep'],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Mərkəzi sual: yaxşı insan və yaxşı idarəçilik', 'The central question: the good person and good government') },
    {
      type: 'p',
      text: T(
        'Konfutsinin fəlsəfəsi kainatın quruluşundan çox insan münasibətləri ilə maraqlanır. O, öz dövrünün qarışıqlığını ritualların və əxlaqın unudulması ilə izah edir və çıxış yolunu keçmişin — xüsusilə Zhou sülaləsinin erkən dövrünün — ideallaşdırılmış ənənəsini yenidən canlandırmaqda görür.',
        'Confucius’s philosophy is concerned more with human relationships than with the structure of the cosmos. He explains the disorder of his time as the neglect of ritual and morality, and looks for a remedy in reviving an idealised tradition of the past — especially of the early Zhou dynasty.',
      ),
      cite: ['iep'],
    },
    { type: 'h', title: T('Metod: öyrənmə və özünütərbiyə', 'Method: learning and self-cultivation') },
    {
      type: 'p',
      text: T(
        'Konfutsi sistem qurmur; o, tələbələri ilə söhbət edir, sual verir, nümunə göstərir. Əxlaq qayda kitabı kimi deyil, ömür boyu davam edən təcrübə kimi öyrənilir: klassik mətnləri oxumaq, rituallarda iştirak etmək, öz davranışını hər gün yoxlamaq. Əsas fikir budur ki, xasiyyət vərdişlə formalaşır.',
        'Confucius builds no system; he converses with students, asks questions and sets an example. Morality is learned not as a rulebook but as a lifelong practice: studying the classical texts, taking part in ritual, examining one’s conduct each day. The underlying thought is that character is formed by habit.',
      ),
      cite: ['iep', 'analects'],
    },
    { type: 'h', title: T('İnsan və cəmiyyət', 'The person and society') },
    {
      type: 'p',
      text: T(
        'İnsan təklikdə deyil, münasibətlər içində mənəviyyat qazanır: valideyn və övlad, böyük və kiçik qardaş, hökmdar və nazir, dostlar. Ailədə öyrənilən hörmət (*xiao*) cəmiyyətə, oradan da dövlətə yayılır. Buna görə ailə əxlaqı ilə siyasi nizam arasında kəskin sərhəd yoxdur.',
        'A person becomes moral not in isolation but within relationships: parent and child, elder and younger brother, ruler and minister, friends. The respect learned in the family (*xiao*) extends to society and from there to the state. There is therefore no sharp line between family ethics and political order.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Siyasət: cəza yox, nümunə', 'Politics: example, not punishment') },
    {
      type: 'p',
      text: T(
        '*Lunyu* 2.3-də deyilir ki, xalqı qanun və cəza ilə idarə etsən, insanlar cəzadan qaçar, amma utanmazlar; fəzilət (*de*) və ritualla idarə etsən, həm utanmağı öyrənər, həm də özlərini düzəldərlər. Hökmdarın əsas vəzifəsi nümunə olmaqdır. Konfutsi “Göy”ün (*tian*) iradəsindən də danışır, lakin bunu birbaşa müdaxilədən çox, şəxsi fəzilətdə ifadə olunan bir nizam kimi başa düşür.',
        '*Analects* 2.3 says that if you lead the people by laws and punishments they will avoid punishment but feel no shame; lead them by virtue (*de*) and ritual and they will learn shame and correct themselves. The ruler’s first duty is to be an example. Confucius also speaks of the will of “Heaven” (*tian*), but understands it less as direct intervention than as an order expressed through personal virtue.',
      ),
      cite: ['analects', 'sep'],
    },
  ],
  ideas: [
    {
      id: 'ren',
      term: '仁 rén',
      name: T('İnsanlıq, xeyirxahlıq', 'Humaneness, benevolence'),
      short: T('Başqalarına qayğı göstərən, tam inkişaf etmiş insanın əsas fəziləti.', 'The central virtue of the fully developed person: care for others.'),
      detail: T(
        '*Ren* *Lunyu*-da ən çox müzakirə olunan anlayışdır, lakin Konfutsi onu bir tərifə sığdırmır — hər tələbəyə fərqli cavab verir. *Lunyu* 12.1-də *ren* “özünü cilovlayıb rituala qayıtmaq” kimi təsvir olunur; 15.24-də isə ömür boyu rəhbər tutula biləcək söz kimi “özünə istəmədiyini başqasına etmə” (*shu*, qarşılıqlılıq) göstərilir.',
        '*Ren* is the most discussed idea in the *Analects*, yet Confucius never fixes it in one definition — he answers each student differently. In *Analects* 12.1 *ren* is described as “restraining oneself and returning to ritual”; in 15.24 the word to live by is given as “do not impose on others what you do not wish for yourself” (*shu*, reciprocity).',
      ),
      context: T(
        'Konfutsidən əvvəl bu söz daha çox zadəganlara yaraşan davranışı bildirirdi; *Lunyu*-da o, hər kəsin tərbiyə yolu ilə qazana biləcəyi ümumi insanlıq fəzilətinə çevrilir.',
        'Before Confucius the word mostly meant conduct fitting for nobility; in the *Analects* it becomes a general human virtue that anyone can acquire through cultivation.',
      ),
      example: T(
        'Bir müəllim tələbəsinin səhvini hamının yanında deyil, təkbətək düzəldir: həm düzgünlüyü qoruyur, həm də tələbənin ləyaqətinə qayğı göstərir. *Ren* qaydaya əməl etməklə qayğının birləşməsidir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A teacher corrects a student’s mistake in private rather than in front of everyone: keeping to what is right while caring for the student’s dignity. *Ren* is this union of correct form and care. (This example was written for this page.)',
      ),
      role: T(
        'Bütün digər fəzilətlərin məqsədi və meyarıdır; ritual da (*li*) yalnız *ren* ilə birlikdə mənalıdır.',
        'The goal and measure of every other virtue; ritual (*li*) is meaningful only together with *ren*.',
      ),
      related: ['li', 'junzi', 'xiao'],
      cite: ['sep', 'analects'],
    },
    {
      id: 'li',
      term: '禮 lǐ',
      name: T('Ritual, ədəb', 'Ritual propriety'),
      short: T('Mərasimlərdən gündəlik ədəbə qədər, cəmiyyətdə düzgün davranış formaları.', 'The forms of proper conduct, from ceremonies to everyday manners.'),
      detail: T(
        '*Li* əvvəlcə əcdadlara və ruhlara qurban mərasimlərini bildirirdi; Konfutsidə o, insan münasibətlərini nizamlayan bütün davranış formalarını əhatə edir: salamlaşma, yas, ziyafət, böyüklərə münasibət. Konfutsi vurğulayır ki, səmimi hörmət olmadan ritual boş formadır.',
        '*Li* originally meant sacrificial rites to ancestors and spirits; with Confucius it covers every form of conduct that orders human relationships: greeting, mourning, feasting, behaviour towards elders. Confucius stresses that ritual without sincere reverence is empty form.',
      ),
      context: T('Zhou sülaləsinin ritual ənənəsi onun gözündə ideal cəmiyyətin modeli idi.', 'In his eyes the ritual tradition of the Zhou dynasty was the model of an ideal society.'),
      example: T(
        'Yaşlı qonşuya yer vermək kiçik bir “ritualdır”: həm hörməti göstərir, həm də onu təkrar edən insanda hörmət vərdişi yaradır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Offering one’s seat to an older neighbour is a small “ritual”: it shows respect and builds a habit of respect in the one who repeats it. (This example was written for this page.)',
      ),
      role: T(
        '*Ren*-in görünən forması və tərbiyə vasitəsi; siyasi sahədə cəzanın alternatividir.',
        'The visible form of *ren* and a means of cultivation; in politics, the alternative to punishment.',
      ),
      related: ['ren', 'zhengming'],
      cite: ['sep', 'analects'],
    },
    {
      id: 'junzi',
      term: '君子 jūnzǐ',
      name: T('Nümunəvi insan', 'The exemplary person'),
      short: T('Fəzilət tərbiyə etmiş və başqalarına nümunə olan insan — Konfutsinin əxlaqi idealı.', 'The person who has cultivated virtue and sets an example for others — Confucius’s moral ideal.'),
      detail: T(
        'Söz hərfi mənada “hökmdarın oğlu” deməkdir və əvvəlcə zadəgan mənşəyini göstərirdi. Konfutsi onu xarakterə görə müəyyən olunan statusa çevirir: *junzi* doğuluşla deyil, öyrənmə və davranışla olunur. *Lunyu* onu tez-tez “kiçik insan”la (*xiaoren*) müqayisə edir: biri doğru olanı, digəri mənfəəti düşünür.',
        'The word literally means “son of a lord” and first marked noble birth. Confucius turns it into a status defined by character: one becomes a *junzi* through learning and conduct, not birth. The *Analects* often contrasts the *junzi* with the “petty person” (*xiaoren*): one thinks of what is right, the other of profit.',
      ),
      context: T('Bu yenidənmənalandırma təhsilin sosial yüksəlişə yol açması fikri ilə bağlıdır.', 'This redefinition goes together with the idea that education opens a path upward in society.'),
      example: T(
        'Müqavilədə boşluq tapıb qazanc əldə etmək mümkün olsa da, bunu etməyən iş adamı — *junzi* nümunəsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A business owner who could profit from a loophole in a contract but does not — an instance of the *junzi*. (This example was written for this page.)',
      ),
      role: T('Bütün fəzilətlərin hədəfidir; yaxşı hökumət də *junzi*-lərin idarəsidir.', 'The aim of all the virtues; good government is government by *junzi*.'),
      related: ['ren', 'li'],
      cite: ['sep', 'analects'],
    },
    {
      id: 'xiao',
      term: '孝 xiào',
      name: T('Valideynə hörmət (övlad borcu)', 'Filial piety'),
      short: T('Valideynlərə və əcdadlara hörmət, qayğı və sədaqət; fəzilətin “kökü”.', 'Respect, care and devotion towards parents and ancestors; the “root” of virtue.'),
      detail: T(
        '*Lunyu* 1.2-də övlad borcu və böyük qardaşa hörmət *ren*-in kökü adlandırılır. 2.7-də Konfutsi xəbərdarlıq edir ki, valideyni sadəcə yedizdirmək yetməz — itlərə və atlara da qulluq olunur; fərq hörmətdədir. Ölümdən sonra isə yas və əcdad ritualları ilə davam edir.',
        'In *Analects* 1.2 filial devotion and respect for elder brothers are called the root of *ren*. In 2.7 Confucius warns that merely feeding one’s parents is not enough — dogs and horses are cared for too; the difference lies in reverence. After death it continues through mourning and ancestral rites.',
      ),
      context: T(
        'Ailədə öyrənilən sədaqət dövlətdə rəhbərlərə sədaqətin modeli sayılırdı — bu, sonralar tənqidçilərin ən çox hədəf aldığı məqamlardan biri oldu.',
        'Devotion learned in the family was taken as the model of loyalty to superiors in the state — later one of the points critics most often targeted.',
      ),
      example: T(
        'Valideyni ilə razılaşmayan övladın fikrini hörmətlə, onu alçaltmadan bildirməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A child who disagrees with a parent saying so respectfully, without humiliating them. (This example was written for this page.)',
      ),
      role: T('Əxlaq tərbiyəsinin başladığı yer; ailədən cəmiyyətə körpü.', 'Where moral cultivation begins; the bridge from family to society.'),
      related: ['ren', 'li'],
      cite: ['sep', 'analects'],
    },
    {
      id: 'zhengming',
      term: '正名 zhèngmíng',
      name: T('Adların düzəldilməsi', 'Rectification of names'),
      short: T('Sözlər və rollar onların həqiqi mənasına uyğun olmalıdır.', 'Words and roles should match what they truly mean.'),
      detail: T(
        '*Lunyu* 13.3-də Konfutsidən soruşurlar: idarəçiliyə başlasa, ilk nə edərdi? Cavab: adları düzəltmək. Adlar düzgün olmasa, söz işə uyğun gəlməz, iş baş tutmaz, rituallar və cəzalar yerində olmaz. Yəni “hökmdar”, “ata”, “övlad” adını daşıyan hər kəs bu rolun tələblərini yerinə yetirməlidir.',
        'In *Analects* 13.3 Confucius is asked what he would do first if he took part in government. His answer: rectify names. If names are not correct, speech does not fit reality, affairs fail, and rites and punishments go astray. Whoever bears the name “ruler”, “father” or “son” must fulfil what that role demands.',
      ),
      context: T(
        'Bu, ritual və rol əxlaqının dilə tətbiqidir: söz, onu daşıyanın davranışı ilə doğrulanmalıdır.',
        'It applies the ethics of ritual and role to language: a word must be made good by the conduct of whoever bears it.',
      ),
      example: T(
        'Adı “müəllim” olan, amma dərs hazırlamayan şəxs bu adı “boşaldır”. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone called a “teacher” who never prepares lessons empties the name. (This example was written for this page.)',
      ),
      role: T('Əxlaqi rolları siyasi nizamla birləşdirən prinsip.', 'The principle tying moral roles to political order.'),
      related: ['li', 'junzi'],
      cite: ['analects'],
    },
  ],
  works: [
    {
      title: T('Seçilmiş söhbətlər', 'The Analects'),
      original: '論語 Lúnyǔ',
      date: T('e.ə. V əsrdən başlayaraq toplanıb; e.ə. I əsrin ortalarında geniş yayılıb', 'compiled from the 5th c. BCE on; widely circulated by the mid-1st c. BCE'),
      kind: 'records',
      subject: T('Etika, tərbiyə, ritual, idarəçilik', 'Ethics, cultivation, ritual, government'),
      about: T(
        'İyirmi kitabdan ibarət qısa söhbətlər, kəlamlar və epizodlar toplusu. Konfutsinin sözləri ilə yanaşı tələbələrinin sözlərini də ehtiva edir.',
        'A collection in twenty books of short conversations, sayings and episodes. Besides Confucius’s words it also contains words of his disciples.',
      ),
      status: T(
        'Konfutsi özü yazmayıb. II əsr tarixçisi Ban Gu-ya görə birinci və ikinci nəsil şagirdlər tərəfindən toplanıb; müasir tədqiqatçılar mətnin nə vaxt indiki formasını aldığını mübahisə edir — bəziləri onun yalnız e.ə. II–I əsrlərdə ciddi maraq obyektinə çevrildiyini göstərir. Arxeoloji tapıntılar (məs. Dingzhou) mətnin e.ə. I əsrin ortalarında geniş yayıldığını göstərir.',
        'Not written by Confucius. According to the 2nd-century historian Ban Gu it was compiled by first- and second-generation disciples; modern scholars dispute when it reached its present form — some argue that it became an object of serious interest only in the 2nd–1st centuries BCE. Excavated versions (e.g. from Dingzhou) show it circulated widely by the mid-1st century BCE.',
      ),
      editions: T(
        'Çin mətni və J. Legge-nin ingilis tərcüməsi: Chinese Text Project. Müasir şərhli tərcümə: E. Slingerland (Hackett, 2003).',
        'Chinese text with J. Legge’s English translation: Chinese Text Project. A modern annotated translation: E. Slingerland (Hackett, 2003).',
      ),
      cite: ['sep', 'analects', 'slingerland'],
    },
    {
      title: T('Beş klassik kitab (Bahar və Payız salnaməsi, Nəğmələr kitabı və s.)', 'The Five Classics (Spring and Autumn Annals, Book of Songs, etc.)'),
      kind: 'attributed',
      subject: T('Tarix, şeir, ritual, kehanət', 'History, poetry, ritual, divination'),
      about: T(
        'Ənənə Konfutsini bu mətnlərin redaktoru və ya müəllifi sayırdı; onlar sonralar Konfutsiçi təhsilin əsasını təşkil etdi.',
        'Tradition treated Confucius as the editor or author of these texts; they later formed the core of Confucian education.',
      ),
      status: T(
        'Konfutsiyə aid edilməsi ənənəvidir; müasir tədqiqat bu bağlantını əsasən təsdiq etmir.',
        'The attribution to Confucius is traditional; modern scholarship largely does not confirm it.',
      ),
      cite: ['iep'],
    },
    {
      title: T('Sima Qian, “Konfutsinin irsi evi”', 'Sima Qian, “The Hereditary House of Confucius”'),
      original: '史記 · 孔子世家',
      date: T('e.ə. təx. 100', 'c. 100 BCE'),
      kind: 'about',
      subject: T('Tərcümeyi-hal', 'Biography'),
      about: T('*Shiji*-nin bir fəsli; Konfutsinin ilk ardıcıl tərcümeyi-halı.', 'A chapter of the *Shiji*; the first continuous biography of Confucius.'),
      status: T('Konfutsi haqqında sonrakı mənbədir; ibrətamiz hekayələri tarixi fakt kimi qəbul edilmir.', 'A later source about Confucius; its didactic anecdotes are not taken as historical fact.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'student',
      name: T('Yan Hui', 'Yan Hui'),
      why: T(
        '*Lunyu*-da Konfutsinin ən çox təriflədiyi şagird; erkən ölümü müəllimini dərindən sarsıdır.',
        'The disciple Confucius praises most in the *Analects*; his early death deeply grieves his teacher.',
      ),
      cite: ['analects'],
    },
    {
      kind: 'student',
      name: T('Zilu və Zigong', 'Zilu and Zigong'),
      why: T(
        '*Lunyu*-da tez-tez danışan şagirdlər: Zilu cəsur və tələskən, Zigong bacarıqlı danışan kimi təsvir olunur.',
        'Disciples who often speak in the *Analects*: Zilu bold and hasty, Zigong an able speaker.',
      ),
      cite: ['analects'],
    },
    {
      kind: 'influenced',
      name: T('Mensi (Mengzi)', 'Mencius (Mengzi)'),
      why: T(
        'E.ə. IV əsr; Konfutsinin birbaşa şagirdi deyil, onun ənənəsinin davamçısı. İnsan təbiətinin əslində yaxşı olduğunu müdafiə etdi.',
        '4th c. BCE; not a direct disciple but a follower of his tradition. He argued that human nature is originally good.',
      ),
      cite: ['iep'],
    },
    {
      kind: 'influenced',
      name: T('Xunzi', 'Xunzi'),
      why: T(
        'E.ə. III əsr Konfutsiçisi; Mensidən fərqli olaraq insan təbiətinin pis olduğunu və tərbiyə, ritualla düzəlməli olduğunu iddia etdi.',
        '3rd-c. BCE Confucian who, unlike Mencius, held that human nature is bad and must be reformed by education and ritual.',
      ),
      cite: ['iep'],
    },
    {
      kind: 'similar',
      person: 'aristotle',
      why: T(
        'Birbaşa əlaqə yoxdur. Tədqiqatçılar onları müqayisə edir, çünki hər ikisi əxlaqı vərdişlə formalaşan xasiyyət (fəzilət) kimi görür.',
        'No historical link. Scholars compare them because both see morality as character (virtue) formed by habit.',
      ),
    },
  ],
  critiques: [
    {
      title: T('Mohistlərin tənqidi', 'The Mohist critique'),
      objection: T(
        'Mozi (e.ə. V əsr) və ardıcılları Konfutsiçilərin (*Ru*) təbliğ etdiyi təmtəraqlı dəfn və uzun yas adətlərinə qarşı çıxdılar: bu resurslar xalqı yedizdirməyə, geyindirməyə xərclənməlidir. Onlar “hamını əhatə edən qayğı” (*jian ai*) idealını irəli sürdülər.',
        'Mozi (5th c. BCE) and his followers opposed the rich burials and prolonged mourning promoted by the Confucians (*Ru*): those resources should feed and clothe the people. They proposed the ideal of “inclusive care” (*jian ai*).',
      ),
      reply: T(
        'Konfutsiçi Mensi isə “hamını əhatə edən qayğı”nı insanın öz atasına xüsusi borcunu inkar etmək kimi qiymətləndirdi.',
        'The Confucian Mencius, in turn, is reported to have equated inclusive care with renouncing one’s own father.',
      ),
      cite: ['mohism'],
    },
    {
      title: T('Daosist tənqid', 'The Daoist critique'),
      objection: T(
        'Erkən Daosist mətnlər cəmiyyətin qurduğu normaların təbii yönəlişi təhrif etdiyini, süni istəklər (status, sərvət) yaratdığını və bunun mübahisə və müharibəyə gətirdiyini iddia edir. *Zhuangzi* əxlaqi intuisiyanı son hakim sayan Konfutsiçi yanaşmanı sorğulayır; lakin adi qaydalara əməl etməyi tamamilə rədd etmir.',
        'Early Daoist texts hold that socially constructed norms distort natural guidance, create artificial desires (for status, wealth) and so lead to disputes and war. The *Zhuangzi* questions the Confucian reliance on moral intuition as the final judge — though it does not reject following ordinary norms altogether.',
      ),
      cite: ['daoism'],
    },
    {
      title: T('XX əsr: “feodal keçmişin” rəmzi', 'The 20th century: a symbol of the “feudal past”'),
      objection: T(
        'XX əsrdə Çində Konfutsi köhnə sosial iyerarxiyanın rəmzi kimi kəskin tənqid olundu; Mao Zedong onu Çini feodal keçmişə həbs etməkdə günahlandırdı, Mədəni İnqilab dövründə isə Konfutsi açıq şəkildə pislənildi.',
        'In 20th-century China Confucius was attacked as the symbol of the old social hierarchy; Mao Zedong blamed him for keeping China caged in a feudal past, and during the Cultural Revolution Confucius was openly vilified.',
      ),
      reply: T(
        'Sonrakı onilliklərdə Çində Konfutsiyə maraq yenidən artdı; onun irsinin necə qiymətləndirilməli olduğu bu gün də mübahisəlidir.',
        'In later decades interest in Confucius revived in China; how his legacy should be judged is still debated.',
      ),
      cite: ['iep'],
    },
  ],
  sources: [
    {
      id: 'analects',
      kind: 'primary',
      form: 'text',
      author: 'Kongzi (Confucius), disciples',
      title: 'Lunyu (Analects)',
      container: 'Chinese Text Project, with the translation of James Legge',
      url: 'https://ctext.org/analects',
      locator: T('kitab.fəsil nömrələri ilə (məs. 12.1)', 'cited by book.chapter (e.g. 12.1)'),
      accessed: ACCESSED,
    },
    {
      id: 'slingerland',
      kind: 'primary',
      form: 'translation',
      author: 'Edward Slingerland (trans.)',
      title: 'Confucius: Analects, with Selections from Traditional Commentaries',
      container: 'Hackett Publishing',
      date: '2003',
    },
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Mark Csikszentmihalyi',
      title: 'Confucius',
      container: 'Stanford Encyclopedia of Philosophy',
      date: '2020, rev. 2024',
      url: 'https://plato.stanford.edu/entries/confucius/',
      accessed: ACCESSED,
    },
    {
      id: 'iep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Jeff Richey',
      title: 'Confucius (551–479 B.C.E.)',
      container: 'Internet Encyclopedia of Philosophy',
      url: 'https://iep.utm.edu/confucius/',
      accessed: ACCESSED,
    },
    {
      id: 'mohism',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Chris Fraser',
      title: 'Mohism',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/mohism/',
      accessed: ACCESSED,
    },
    {
      id: 'daoism',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Chad Hansen',
      title: 'Daoism',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/daoism/',
      accessed: ACCESSED,
    },
  ],
}
