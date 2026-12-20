import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'nizami',
  intro: T(
    'Gəncədə yaşamış, farsca yazmış şair və mütəfəkkir; fars ədəbiyyatının ilk böyük dramatik şairi və ən böyük romantik epos ustası sayılır. *Xəmsə*si ədalətli hökmdar, hikmət və insan ləyaqəti haqqında düşüncələrlə doludur.',
    'A poet and thinker who lived in Ganja and wrote in Persian; he is regarded as the first great dramatic poet of Persian literature and its greatest romantic epic poet. His *Khamsa* is full of reflection on the just ruler, wisdom and human dignity.',
  ),
  tradition: T('Fars poeziyası · hikmət ədəbiyyatı', 'Persian poetry · wisdom literature'),
  overview: [
    {
      type: 'p',
      text: T(
        'İlyas Yusif Nizami Gəncəvi təxminən 1141-ci ildə Gəncədə (o zaman Səlcuq imperiyası, indi Azərbaycan) doğulub və bütün ömrünü orada keçirib. Həyatı haqqında az şey məlumdur: erkən yaşda yetim qalıb, bir neçə hökmdarın himayəsindən istifadə etsə də sadə həyatı və düz xasiyyəti ilə tanınıb.',
        'Elyas Yusof Nizami Ganjavi was born around 1141 in Ganja (then in the Seljuq empire, now in Azerbaijan) and spent his whole life there. Little is known of his life: he was orphaned young, and although several rulers were his patrons, he was known for a simple life and a straightforward character.',
      ),
      cite: ['brit'],
    },
    {
      type: 'p',
      text: T(
        'Bürgel və van Ruymbeke redaktəsindəki tədqiqat toplusu onu “təkcə şair deyil, həm də mütəfəkkir, sözün tam mənasında hakim” kimi təqdim edir; müəlliflər onu Antik dövrlə orta əsr İslam dünyası arasında bağların göstəricisi sayırlar.',
        'A volume of studies edited by Bürgel and van Ruymbeke presents him as “not only a poet, but also a thinker, a Hakīm in every sense of the word”; its contributors treat him as a reference point for links between Classical Antiquity and medieval Islam.',
      ),
      cite: ['key'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('təx. 1141 (h. 535)', 'c. 1141 (AH 535)'), what: T('Gəncədə doğulur.', 'Born in Ganja.'), uncertain: true, cite: ['brit', 'blois'] },
        { when: T('1188', '1188'), what: T('*Leyli və Məcnun*u Şirvanşaha ithafla tamamlayır.', 'Completes *Layla and Majnun*, dedicated to a Shirvanshah.'), cite: ['blois'] },
        { when: T('1194', '1194'), what: T('*İsgəndərnamə*nin hər iki hissəsini — *Şərəfnamə* və *İqbalnamə* — ehtimal ki, bu il tamamlayıb Əhər hakimi Nüsrətəddin Bişkinə ithaf edir.', 'Probably completes both parts of the *Iskandarnameh* — the *Sharafnama* and *Iqbalnama* — dedicating them to Nusrat al-Din Bishkin, ruler of Ahar.'), uncertain: true, cite: ['blois'] },
        { when: T('1197', '1197'), what: T('Son əsəri *Yeddi gözəl*i tamamlayır.', 'Completes his last work, *The Seven Beauties*.'), cite: ['blois'] },
        { when: T('1209?', '1209?'), what: T('Gəncədə vəfat edir. Britannica 1209-u verir; de Blois isə ölüm tarixinin etibarlı qeyd olunmadığını, ehtimal ki, 1197-dən çox keçmədiyini yazır.', 'Dies in Ganja. Britannica gives 1209; de Blois writes that the date of death is not reliably recorded and was probably not long after 1197.'), uncertain: true, cite: ['brit', 'blois'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Şair-hakim', 'The poet as sage') },
    {
      type: 'p',
      text: T(
        'Nizami fəlsəfi traktat yazmayıb; düşüncələri poemaların süjetləri, nəsihətləri və məsəlləri içindədir. Britannica qeyd edir ki, onun dilə, fəlsəfi və elmi biliklərə sevgisi əsərlərini adi oxucu üçün çətinləşdirir. Tədqiqatçılar onun elmi işarələrini və yunan müəlliflərinə — birbaşa və ya tərcümə yolu ilə — bələdliyini ayrıca araşdırırlar.',
        'Nizami wrote no philosophical treatises; his thought lies inside the plots, counsels and parables of his poems. Britannica notes that his love of language and of philosophical and scientific learning makes his work hard for the average reader. Scholars study his scientific allusions and his familiarity with Greek authors, read directly or in translation.',
      ),
      cite: ['brit', 'key'],
    },
    { type: 'h', title: T('Ədalət və insan ləyaqəti', 'Justice and human dignity') },
    {
      type: 'p',
      text: T(
        'Bürgel Nizamini hökmdar ədaləti, zorakılıqdan çəkinmə, qadın ləyaqəti, şəxsi inkişaf, özünüdərk və ağılın idarə etdiyi insani davranış uğrunda çıxış edən şair kimi səciyyələndirir.',
        'Bürgel characterises Nizami as a poet engaged for royal justice, non-violence, the dignity of women, personal development, self-knowledge and humane behaviour guided by reason.',
      ),
      cite: ['key'],
    },
    { type: 'h', title: T('İsgəndər — hökmdardan hakimə', 'Alexander — from ruler to sage') },
    {
      type: 'p',
      text: T(
        '*İqbalnamə*də İsgəndər artıq ilk növbədə sərkərdə deyil: o, hakimə və peyğəmbərə çevrilmiş ideal hökmdardır. Yunan və hind filosofları ilə mübahisə edir; mətnin böyük hissəsi yeddi yunan hakiminin dünyanın yaranması haqqında söhbətlərindən ibarətdir. Nizami himayədarına dəfələrlə nəsihət edir və İsgəndəri müdrik hökmdarlıq nümunəsi kimi göstərir.',
        'In the *Iqbalnama* Alexander is no longer chiefly a warrior: he is an ideal ruler who has become a sage and a prophet. He debates Greek and Indian philosophers, and much of the text consists of discourses by seven Greek sages on the creation of the world. Nizami repeatedly addresses his patron with advice, holding Alexander up as a model of wise kingship.',
      ),
      cite: ['blois'],
    },
  ],
  ideas: [
    {
      id: 'just-ruler',
      term: 'ʿadl',
      name: T('Ədalətli hökmdar', 'The just ruler'),
      short: T('Hakimiyyətin dəyəri ədalətlə ölçülür.', 'Power is measured by its justice.'),
      detail: T(
        'Nizaminin poemaları hökmdarlara nəsihət ənənəsinə qoşulur, amma Bürgelə görə onun ədalət çağırışı adi saray etiketindən kənara çıxır və zorakılıqdan çəkinməyə, insanlara hörmətə qədər uzanır. *İqbalnamə*də İsgəndər bu idealın canlı nümunəsidir.',
        'Nizami’s poems join the tradition of advice to rulers, but according to Bürgel his call for justice goes beyond court convention, extending to non-violence and respect for people. In the *Iqbalnama* Alexander is a living example of this ideal.',
      ),
      context: T('Himayədar hökmdarlara ithaf olunan poemalarda deyilib — nəsihət həm də birbaşa ünvanlıdır.', 'Said in poems dedicated to patron rulers — the advice is also directly addressed.'),
      example: T(
        'Rəhbərin uğurunu hesabatlarla yox, ən zəif işçiyə necə davranması ilə ölçmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Measuring a leader’s success not by reports but by how they treat the weakest worker. (This example was written for this page.)',
      ),
      role: T('Onun siyasi-əxlaqi düşüncəsinin mərkəzi.', 'The centre of his moral and political thought.'),
      related: ['sage-king', 'dignity'],
      cite: ['key', 'blois'],
    },
    {
      id: 'sage-king',
      term: 'Eskandar-e ḥakīm',
      name: T('Hakim hökmdar', 'The sage-king'),
      short: T('İdeal hökmdar fəthlə deyil, hikmətlə böyüyür.', 'The ideal ruler grows great through wisdom, not conquest.'),
      detail: T(
        'İsgəndərin yolu döyüşçülükdən hikmətə və peyğəmbərliyə doğru gedir. Filosoflarla mübahisələri, yeddi hakimin kainat haqqında söhbətləri onun hakimiyyətini biliyə söykənən hakimiyyətə çevirir.',
        'Alexander’s path leads from warfare to wisdom and prophecy. His debates with philosophers and the seven sages’ discourses on the cosmos turn his rule into rule grounded in knowledge.',
      ),
      context: T('İsgəndər haqqında rəvayətlərin İslam ənənəsindəki işlənməsi; Firdovsi və Sənai Nizamiyə ilham verib.', 'An Islamic reworking of the Alexander legend; Ferdowsi and Sana’i inspired Nizami.'),
      example: T(
        'Güclü şirkət rəhbərinin ən çox vaxtını mütəxəssisləri dinləməyə ayırması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A powerful company head spending most of their time listening to experts. (This example was written for this page.)',
      ),
      role: T('Fəlsəfə ilə siyasəti poeziyada birləşdirir.', 'Unites philosophy and politics in poetry.'),
      related: ['just-ruler'],
      cite: ['blois', 'brit'],
    },
    {
      id: 'dignity',
      term: 'karāmat',
      name: T('İnsan ləyaqəti və qadın', 'Human dignity and women'),
      short: T('Qadın obrazları ağıllı, iradəli və hörmətəlayiqdir.', 'His women are intelligent, strong-willed and worthy of respect.'),
      detail: T(
        'Bürgel Nizaminin qadın ləyaqətinə, şəxsi inkişafa və özünüdərkə bağlılığını vurğulayır. Bu dəyərlər romantik eposlarda — *Xosrov və Şirin*, *Leyli və Məcnun*, *Yeddi gözəl* — süjetin içində açılır.',
        'Bürgel stresses Nizami’s commitment to the dignity of women, personal development and self-knowledge. These values unfold within the plots of the romantic epics — *Khosrow and Shirin*, *Layla and Majnun*, *The Seven Beauties*.',
      ),
      context: T('Onun ağıla əsaslanan insani davranış idealının bir hissəsi.', 'Part of his ideal of humane behaviour guided by reason.'),
      example: T(
        'Hekayədə qəhrəmanın deyil, qadın obrazının qərarı hadisələrin gedişini dəyişir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'In a story, it is the heroine’s decision, not the hero’s, that changes the course of events. (This example was written for this page.)',
      ),
      role: T('Onun humanizminin ən çox diqqət çəkən cəhətlərindən biri.', 'One of the most striking aspects of his humanism.'),
      related: ['just-ruler'],
      cite: ['key', 'brit'],
    },
  ],
  works: [
    {
      title: T('Sirlər xəzinəsi', 'The Treasury of Mysteries'),
      original: 'Makhzan al-asrār',
      kind: 'written',
      subject: T('Didaktik poema', 'Didactic poem'),
      about: T('*Xəmsə*nin birinci, didaktik poeması.', 'The first, didactic poem of the *Khamsa*.'),
      cite: ['brit'],
    },
    {
      title: T('Xosrov və Şirin', 'Khosrow and Shirin'),
      original: 'Khosrow o Shīrīn',
      kind: 'written',
      subject: T('Romantik epos', 'Romantic epic'),
      about: T('*Xəmsə*nin ikinci poeması; romantik epos.', 'The second poem of the *Khamsa*; a romantic epic.'),
      cite: ['brit'],
    },
    {
      title: T('Leyli və Məcnun', 'Layla and Majnun'),
      original: 'Leyli o Majnūn',
      date: T('1188', '1188'),
      kind: 'written',
      subject: T('Romantik epos', 'Romantic epic'),
      about: T('İslam folklorunda tanınmış hekayənin yeni işlənməsi; Şirvanşaha ithaf olunub.', 'A retelling of a well-known story from Islamic folklore, dedicated to a Shirvanshah.'),
      cite: ['brit', 'blois'],
    },
    {
      title: T('İsgəndərnamə (Şərəfnamə və İqbalnamə)', 'Iskandarnameh (Sharafnama and Iqbalnama)'),
      original: 'Eskandar-nāma',
      date: T('ehtimal ki, 1194', 'probably 1194'),
      kind: 'written',
      subject: T('İsgəndərin fəlsəfi portreti', 'A philosophical portrait of Alexander'),
      about: T('*Şərəfnamə* İsgəndər rəvayətinin əsas epizodlarını, *İqbalnamə* isə onun hakim və peyğəmbər kimi obrazını işləyir.', 'The *Sharafnama* elaborates the main episodes of the Alexander legend; the *Iqbalnama* portrays him as sage and prophet.'),
      status: T('Mətnə sonradan əlavələr edilib; Nizaminin 63 yaşında ölümü haqqında parça interpolyasiyadır, de Blois-ya görə bəzi müasir alimlər onu səhvən orijinal sayıblar.', 'The text has been tampered with; the passage on Nizami’s death at sixty-three is an interpolation, which de Blois says some modern scholars have wrongly taken as authentic.'),
      cite: ['blois', 'brit'],
    },
    {
      title: T('Yeddi gözəl', 'The Seven Beauties'),
      original: 'Haft paykar',
      date: T('1197', '1197'),
      kind: 'written',
      subject: T('Romantik-alleqorik epos', 'Romantic and allegorical epic'),
      about: T('Onun şah əsəri sayılır; de Blois-ya görə son əsəridir.', 'Considered his masterwork; according to de Blois, his last work.'),
      cite: ['brit', 'blois'],
    },
  ],
  worksNote: T(
    '*Xəmsə* (“Beşlik”) təxminən 30 000 beytlik beş məsnəvidən ibarətdir. Qəsidə və qəzəllərindən yalnız bir neçəsi qalıb.',
    'The *Khamsa* (“Quintet”) consists of five masnavis of about 30,000 couplets. Only a handful of his qasidas and ghazals survive.',
  ),
  relations: [
    {
      kind: 'predecessor',
      name: T('Firdovsi və Sənai', 'Ferdowsi and Sana’i'),
      why: T('Britannica-ya görə Nizami bu epik şairlərdən ilham alıb.', 'According to Britannica, Nizami drew inspiration from these epic poets.'),
      cite: ['brit'],
    },
    {
      kind: 'similar',
      person: 'farabi',
      why: T('Fikir oxşarlığı: hər ikisi hikmətə söykənən ideal hökmdar obrazını işləyib — biri traktatda, digəri poemada.', 'A likeness: both developed the image of an ideal ruler grounded in wisdom — one in treatises, the other in poetry.'),
    },
    {
      kind: 'similar',
      person: 'plato',
      why: T('Fikir oxşarlığı: hökmdarın filosof və ya hakim olması idealı.', 'A likeness: the ideal of a ruler who is a philosopher or sage.'),
    },
  ],
  critiques: [
    {
      title: T('Filosof, yoxsa söz ustası?', 'Philosopher or master of words?'),
      objection: T(
        'Kamran Talattof Nizaminin “söz” (*səxün*) anlayışını təhlil edərək belə qənaətə gəlir ki, onu filosof və ya ilahiyyatçıdan çox filoloq — söz ustası — saymaq daha doğrudur. Bu baxışa görə onu filosoflar sırasına qoymaq mübahisəlidir.',
        'Analysing Nizami’s concept of the word (*sakhun*), Kamran Talattof concludes that he is better seen as a philologist — a master of words — than as a philosopher or theologian. On this view, ranking him among philosophers is debatable.',
      ),
      reply: T(
        'Eyni toplunun girişi onu “sözün tam mənasında hakim” adlandırır. Bu səhifə onu sistemli filosof kimi yox, şair-mütəfəkkir kimi təqdim edir.',
        'The introduction to the same volume calls him “a Hakīm in every sense of the word”. This page presents him not as a systematic philosopher but as a poet-thinker.',
      ),
      cite: ['key'],
    },
    {
      title: T('Çətin dil', 'A demanding style'),
      objection: T(
        'Britannica qeyd edir ki, dilə, fəlsəfi və elmi biliklərə sevgisi əsərlərini adi oxucu üçün çətinləşdirir. Nəsihətlərin dərin işarələr arxasında qalması onların təsirini məhdudlaşdıra bilər.',
        'Britannica notes that his love of language and of philosophical and scientific learning makes his work hard for the average reader. Counsel buried beneath dense allusion may limit its reach.',
      ),
      cite: ['brit'],
    },
    {
      title: T('Saray poeziyası', 'Court poetry'),
      objection: T(
        'Poemaları hökmdarlara ithaf olunub və himayədarlara nəsihət şəklindədir. Saray himayəsi altında yazılmış ədalət çağırışının nə qədər müstəqil olduğu sual doğurur.',
        'His poems are dedicated to rulers and framed as advice to patrons. How independent a call for justice written under court patronage can be is open to question.',
      ),
      reply: T('Britannica vurğulayır ki, himayədarları olsa da o, sadə həyatı ilə tanınıb və Gəncəni yalnız bir dəfə, hökmdarla görüşmək üçün tərk edib.', 'Britannica stresses that despite his patrons he was known for a simple life and left Ganja only once, to meet the ruling prince.'),
      cite: ['blois', 'brit'],
    },
  ],
  sources: [
    { id: 'brit', kind: 'secondary', form: 'encyclopedia', author: 'Encyclopaedia Britannica', title: 'Neẓāmī', container: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/biography/Nezami', accessed: ACC },
    { id: 'blois', kind: 'secondary', form: 'encyclopedia', author: 'François de Blois', title: 'Eskandar-nāma of Neẓāmī', container: 'Encyclopaedia Iranica', date: '1998', url: 'https://iranicaonline.org/articles/eskandar-nama-of-nezami', accessed: ACC },
    { id: 'key', kind: 'secondary', form: 'book', author: 'Johann-Christoph Bürgel, Christine van Ruymbeke (eds.)', title: 'A Key to the Treasure of the Hakīm: Artistic and Humanistic Aspects of Nizāmī Ganjavī’s Khamsa', container: 'Leiden University Press', date: '2011', url: 'https://scholarlypublications.universiteitleiden.nl/access/item%3A2723668/view', accessed: ACC },
  ],
}
