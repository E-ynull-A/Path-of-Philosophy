import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'tusi',
  intro: T(
    'Fars alimi: astronom, riyaziyyatçı, filosof, etika və ilahiyyat müəllifi. İbn Sinanın peripatetik fəlsəfəsini dirçəldib, *Əxlaqi-Nasiri* ilə etika ənənəsinə təsir göstərib və Marağa rəsədxanasını qurub.',
    'A Persian scholar: astronomer, mathematician, philosopher and writer on ethics and theology. He revived Avicenna’s Peripatetic philosophy, shaped the ethical tradition with the *Nasirean Ethics* and founded the observatory at Maragha.',
  ),
  tradition: T('İslam fəlsəfəsi · İbn Sina ənənəsi · şiə kəlamı', 'Islamic philosophy · the Avicennan tradition · Shi‘i kalam'),
  overview: [
    {
      type: 'p',
      text: T(
        'Nəsirəddin Tusi 1201-ci ildə Tusda doğulub. İlk təhsilini atası on iki imam şiə məktəbinin hüquqşünası olduğu Tusda, sonra Nişapurda alıb; müəllimləri İbn Sina məktəbi ilə bağlı idi. Uzun illər İsmaili hökmdarlarının qalalarında yaşayıb, 1256-da monqollar Ələmutu aldıqdan sonra Hülakünün elmi məsləhətçisi olub və Marağa rəsədxanasına rəhbərlik edib. 1274-cü ildə Bağdad yaxınlığında vəfat edib.',
        'Nasir al-Din al-Tusi was born in Tus in 1201. He was educated first in Tus, where his father was a jurist of the Twelver Shi‘i school, then in Nishapur; his teachers were linked to the school of Avicenna. For many years he lived in the fortresses of the Isma‘ili rulers, and after the Mongols took Alamut in 1256 he became scientific adviser to Hülegü and directed the observatory at Maragha. He died near Baghdad in 1274.',
      ),
      cite: ['brit', 'dsb'],
    },
    {
      type: 'p',
      text: T(
        'Fəlsəfədə o, İbn Sinanın peripatetik ənənəsini dirçəldib və *İşarat*ın şərhində İbn Sinanı Fəxrəddin Razinin tənqidlərinə qarşı müdafiə edib. Sührəverdinin təsiri də onda görünür. Ərəb və fars dillərində təxminən 150 kitab yazıb.',
        'In philosophy he revived Avicenna’s Peripatetic tradition and, in his commentary on the *Isharat*, defended Avicenna against Fakhr al-Din al-Razi’s criticisms. The influence of Suhrawardi can also be seen in him. He wrote about 150 books in Arabic and Persian.',
      ),
      cite: ['dsb', 'brit'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('18 fevral 1201', '18 February 1201'), what: T('Xorasanda, Tusda doğulur.', 'Born in Tus, Khorasan.'), cite: ['brit', 'dsb'] },
        { when: T('gəncliyi', 'youth'), what: T('Tusda, sonra Nişapurda təhsil alır.', 'Educated in Tus, then in Nishapur.'), cite: ['brit'] },
        { when: T('təx. 1227', 'c. 1227'), what: T('İsmaili hakimi Nasirəddin Əbdürrəhim ona Xorasan dağ qalalarında sığınacaq verir; sonra Ələmuta gedir.', 'The Isma‘ili governor Nasir al-Din ‘Abd al-Rahim offers him refuge in the mountain fortresses of Khorasan; he later goes to Alamut.'), cite: ['brit'] },
        { when: T('1232-dən əvvəl', 'before 1232'), what: T('*Əxlaqi-Nasiri*ni yazır və hakimə ithaf edir.', 'Writes the *Nasirean Ethics* and dedicates it to the governor.'), cite: ['brit', 'dsb'] },
        { when: T('1256', '1256'), what: T('Hülakü Ələmutu alır; Tusi monqolların elmi məsləhətçisi olur.', 'Hülegü takes Alamut; al-Tusi becomes scientific adviser to the Mongols.'), cite: ['brit', 'dsb'] },
        { when: T('1258', '1258'), what: T('Bağdadı fəth edən yürüşdə Hülakünü müşayiət edir; Britannica onun bu hadisədəki rolunun mübahisəli olduğunu qeyd edir.', 'Accompanies Hülegü on the expedition that conquers Baghdad; Britannica notes that his role in the event is disputed.'), cite: ['dsb', 'brit'] },
        { when: T('1259', '1259'), what: T('Marağa rəsədxanası üçün dəstək qazanır (1262-də tamamlanır).', 'Wins support for an observatory at Maragha (completed 1262).'), cite: ['brit'] },
        { when: T('1271/72', '1271/72'), what: T('*Zici-İlxani* astronomik cədvəlləri tamamlanır.', 'The *Zij-i Ilkhani* astronomical tables are completed.'), uncertain: true, cite: ['brit', 'dsb'] },
        { when: T('26 iyun 1274', '26 June 1274'), what: T('Bağdad yaxınlığında, Kazimeyndə vəfat edir; yeddinci imam Musa Kazımın türbəsi yanında dəfn olunur.', 'Dies at Kadhimain near Baghdad; buried near the shrine of the seventh imam, Musa al-Kazim.'), cite: ['dsb', 'brit'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('İbn Sinanın müdafiəsi', 'Defending Avicenna') },
    {
      type: 'p',
      text: T(
        'Fəxrəddin Razi İbn Sinanın *İşarat və tənbihat* əsərini ciddi tənqid etmişdi. Tusi öz şərhində bu etirazlara cavab verib və İbn Sinanın peripatetik fəlsəfəsini yenidən canlandırıb.',
        'Fakhr al-Din al-Razi had sharply criticised Avicenna’s *Pointers and Reminders* (*Isharat*). In his own commentary al-Tusi answered these objections and revived Avicenna’s Peripatetic philosophy.',
      ),
      cite: ['dsb'],
    },
    { type: 'h', title: T('Əxlaq', 'Ethics') },
    {
      type: 'p',
      text: T(
        '*Əxlaqi-Nasiri* İslam, Aristotel və Platon etikasını birləşdirir və Miskəveyhin əsərinə söykənir. Britannica onu Tusinin etikaya dair ən məşhur əsəri sayır və onu nümunəvi hakim (*ḥakīm*) kimi təqdim edir.',
        'The *Nasirean Ethics* combines Islamic, Aristotelian and Platonic ethics and draws on Miskawayh’s work. Britannica calls it his best-known work on ethics and presents him as a model sage (*ḥakīm*).',
      ),
      cite: ['dsb', 'brit'],
    },
    { type: 'h', title: T('Şiə kəlamının sistemi', 'A system of Shi‘i theology') },
    {
      type: 'p',
      text: T(
        '*Təcrid* on iki imam şiə kəlamının ilk sistemli şərhi sayılır və bu gün də şiə dini təhsilinin mərkəzindədir. Tusi həmçinin İsmaili təlimi (*Təsəvvürat*) və mistik etika (*Övsaf əl-əşraf*) haqqında yazıb.',
        'The *Tajrid* is regarded as the first systematic treatment of Twelver Shi‘i kalam and remains central to Shi‘i religious education. Al-Tusi also wrote on Isma‘ili doctrine (*Tasawwurat*) and mystical ethics (*Awsaf al-ashraf*).',
      ),
      cite: ['dsb', 'brit'],
    },
    { type: 'h', title: T('Elm: Tusi cütü', 'Science: the Tusi couple') },
    {
      type: 'p',
      text: T(
        '“Tusi cütü” — bir dairənin digərinin içində yuvarlanmasından düz xətt üzrə hərəkət yaradan həndəsi qurğu — Ptolemey modellərini bütün orbitlərin bərabər dairəvi hərəkətə tabe olacağı şəkildə islah etmək üçün işlənib. Tarixçilər Marağa planet modellərinin Avropaya çatdığını və ehtimal ki, Kopernikə ilham verdiyini düşünürlər.',
        'The “Tusi couple” — a geometric device producing straight-line motion from a circle rolling inside another — was used to reform Ptolemaic models so that all orbits follow uniform circular motion. Historians believe the Maragha planetary models reached Europe and may have inspired Copernicus.',
      ),
      cite: ['brit', 'dsb'],
    },
  ],
  ideas: [
    {
      id: 'revival',
      term: 'sharḥ al-ishārāt',
      name: T('İbn Sina fəlsəfəsinin dirçəlişi', 'The revival of Avicennan philosophy'),
      short: T('Tənqidlərə cavab verərək peripatetik fəlsəfəni yenidən canlandırmaq.', 'Reviving Peripatetic philosophy by answering its critics.'),
      detail: T(
        'Fəxrəddin Razinin tənqidlərindən sonra Tusi İbn Sinanın *İşarat*ını şərh edərək onun fəlsəfəsini müdafiə edib. DSB-yə görə bu, İslam fəlsəfə və elminin dirçəlişində böyük rol oynayıb.',
        'After Fakhr al-Din al-Razi’s criticisms, al-Tusi defended Avicenna’s philosophy in his commentary on the *Isharat*. According to the DSB this played a major role in the revival of Islamic philosophy and science.',
      ),
      context: T('Razinin eyni adlı tənqidi şərhinə cavab.', 'A response to Razi’s critical commentary on the same work.'),
      example: T(
        'Tənqid olunan elmi nəzəriyyəni bəndbənd cavablarla yenidən müdafiə edən alim. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A scientist defending a criticised theory again with point-by-point replies. (This example was written for this page.)',
      ),
      role: T('Sonrakı İslam fəlsəfəsində İbn Sina ənənəsinin davamını təmin edib.', 'Secured the continuation of the Avicennan tradition in later Islamic philosophy.'),
      related: ['ethics'],
      cite: ['dsb'],
    },
    {
      id: 'ethics',
      term: 'akhlāq',
      name: T('Nasiri əxlaqı', 'Nasirean ethics'),
      short: T('İslam, Aristotel və Platon etikasının fars dilində sintezi.', 'A Persian-language synthesis of Islamic, Aristotelian and Platonic ethics.'),
      detail: T(
        'Tusi Miskəveyhin etikasına söykənir, amma onu Aristotel və Platon fikirləri ilə genişləndirərək müstəqil bir əsər yaradır. Kitab İsmaili hakimi Nasirəddin Əbdürrəhimə ithaf olunub.',
        'Al-Tusi draws on Miskawayh’s ethics but broadens it with Aristotelian and Platonic ideas into an independent work. The book is dedicated to the Isma‘ili governor Nasir al-Din ‘Abd al-Rahim.',
      ),
      context: T('İsmaili qalalarında, 1232-dən əvvəl yazılıb.', 'Written in the Isma‘ili fortresses before 1232.'),
      example: T(
        'Fəzilət haqqında qədim kitabları öz dilində, öz cəmiyyətinə uyğun yenidən yazmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Rewriting ancient books on virtue in one’s own language, for one’s own society. (This example was written for this page.)',
      ),
      role: T('Onun etikaya dair ən məşhur əsəri.', 'His best-known work on ethics.'),
      related: ['revival', 'g:virtue', 'g:golden-mean'],
      cite: ['brit', 'dsb'],
    },
    {
      id: 'kalam',
      term: 'tajrīd',
      name: T('Sistemli şiə kəlamı', 'Systematic Shi‘i theology'),
      short: T('Şiə inanc təlimini fəlsəfi dəqiqliklə qurmaq.', 'Building Shi‘i doctrine with philosophical precision.'),
      detail: T(
        '*Təcrid* on iki imam şiə kəlamının ilk sistemli şərhidir. Onun şagirdi Əllamə Hilli bu ənənəni davam etdirib.',
        'The *Tajrid* is the first systematic treatment of Twelver Shi‘i kalam. His pupil al-‘Allama al-Hilli carried this tradition on.',
      ),
      context: T('Bu gün də şiə dini təhsilinin mərkəzi mətnlərindəndir.', 'Still among the central texts of Shi‘i religious education.'),
      example: T(
        'Dağınıq inanc müddəalarını aksiom və nəticələr sırası kimi düzmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Arranging scattered articles of belief as a sequence of axioms and conclusions. (This example was written for this page.)',
      ),
      role: T('Onun ilahiyyatda ən davamlı təsiri.', 'His most lasting influence in theology.'),
      related: ['revival', 'g:kalam'],
      cite: ['dsb', 'brit'],
    },
    {
      id: 'couple',
      term: 'Ṭūsī couple',
      name: T('Tusi cütü', 'The Tusi couple'),
      short: T('İki dairənin hərəkətindən düz xətt yaratmaq.', 'Producing a straight line from the motion of two circles.'),
      detail: T(
        'Bir dairə digərinin içində yuvarlananda onun üzərindəki nöqtə düz xətt üzrə hərəkət edir. Tusi bu qurğu ilə Ptolemey modellərini bərabər dairəvi hərəkət prinsipinə uyğunlaşdırıb.',
        'When a circle rolls inside another, a point on it moves in a straight line. With this device al-Tusi brought Ptolemaic models into line with the principle of uniform circular motion.',
      ),
      context: T('*Təzkirə fi elm əl-hey’ə* (astronomiya) əsərində təsvir olunub.', 'Described in the *Tadhkira fi ‘ilm al-hay’a* (astronomy).'),
      example: T(
        'Fırlanan təkərlərdən düz hərəkət edən porşen almaq — bənzər mexaniki fikir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Getting a piston moving in a straight line from turning wheels — a similar mechanical idea. (This example was written for this page.)',
      ),
      role: T('Fəlsəfi prinsipi (bərabər dairəvi hərəkət) riyazi modelə çevirir.', 'Turns a philosophical principle (uniform circular motion) into a mathematical model.'),
      related: ['revival'],
      cite: ['brit', 'dsb'],
    },
  ],
  works: [
    {
      title: T('Əxlaqi-Nasiri', 'The Nasirean Ethics'),
      original: 'Akhlāq-i Nāṣirī',
      date: T('1232-dən əvvəl', 'before 1232'),
      kind: 'written',
      subject: T('Etika', 'Ethics'),
      about: T('İslam, Aristotel və Platon etikasının Miskəveyhə söykənən farsca sintezi.', 'A Persian synthesis of Islamic, Aristotelian and Platonic ethics drawing on Miskawayh.'),
      cite: ['brit', 'dsb'],
    },
    {
      title: T('İşaratın şərhi', 'Commentary on the Isharat'),
      kind: 'written',
      subject: T('İbn Sina fəlsəfəsi', 'Avicenna’s philosophy'),
      about: T('İbn Sinanın *İşarat*ını Fəxrəddin Razinin tənqidlərinə qarşı müdafiə edən şərh.', 'A commentary defending Avicenna’s *Isharat* against Fakhr al-Din al-Razi’s criticisms.'),
      cite: ['dsb'],
    },
    {
      title: T('Təcrid', 'Tajrid'),
      original: 'Tajrīd',
      kind: 'written',
      subject: T('Şiə kəlamı', 'Shi‘i theology'),
      about: T('On iki imam şiə kəlamının ilk sistemli şərhi.', 'The first systematic treatment of Twelver Shi‘i kalam.'),
      cite: ['dsb', 'brit'],
    },
    {
      title: T('İqtibasın əsasları', 'Foundations of Inference'),
      original: 'Asās al-iqtibās',
      kind: 'written',
      subject: T('Məntiq', 'Logic'),
      about: T('Məntiqə dair əsər.', 'A work on logic.'),
      cite: ['brit'],
    },
    {
      title: T('Təsəvvürat · Övsaf əl-əşraf', 'Tasawwurat · Awsaf al-ashraf'),
      kind: 'written',
      subject: T('İsmaili ilahiyyatı; mistik etika', 'Isma‘ili theology; mystical ethics'),
      about: T('İsmaili təlimi və sufi etikasına dair əsərlər.', 'Works on Isma‘ili doctrine and Sufi ethics.'),
      cite: ['brit', 'dsb'],
    },
    {
      title: T('Astronomiya haqqında xatirə · Zici-İlxani', 'Memoir on Astronomy · The Ilkhanid Tables'),
      original: 'al-Tadhkira fī ʿilm al-hayʾa · Zīj-i Īlkhānī',
      kind: 'written',
      subject: T('Astronomiya', 'Astronomy'),
      about: T('Tusi cütünün təsviri; Marağa tədqiqatlarına əsaslanan planet cədvəlləri.', 'The description of the Tusi couple; planetary tables based on Maragha research.'),
      cite: ['brit'],
    },
  ],
  worksNote: T(
    'Ərəb və fars dillərində təxminən 150 kitab yazıb; Evklid, Arximed, Ptolemey və başqalarının əsərlərinin standart ərəb nəşrlərini hazırlayıb.',
    'He wrote about 150 books in Arabic and Persian and produced definitive Arabic editions of Euclid, Archimedes, Ptolemy and others.',
  ),
  relations: [
    {
      kind: 'predecessor',
      person: 'avicenna',
      why: T('Müəllimləri İbn Sina məktəbi ilə bağlı idi; onun *İşarat*ını şərh edib müdafiə edib.', 'His teachers were linked to Avicenna’s school; he commented on and defended the *Isharat*.'),
      cite: ['dsb'],
    },
    {
      kind: 'student',
      name: T('Qütbəddin Şirazi və Əllamə Hilli', 'Qutb al-Din al-Shirazi and al-‘Allama al-Hilli'),
      why: T('Onun şagirdləri; biri astronomiya və fəlsəfədə, digəri şiə kəlamında ənənəni davam etdirib.', 'His students; they carried the tradition on in astronomy and philosophy, and in Shi‘i theology.'),
      cite: ['dsb'],
    },
    {
      kind: 'influence',
      name: T('Miskəveyh', 'Miskawayh'),
      why: T('*Əxlaqi-Nasiri* onun etikasına söykənir.', 'The *Nasirean Ethics* draws on his ethics.'),
      cite: ['dsb'],
    },
    {
      kind: 'influenced',
      name: T('Kopernik (ehtimal)', 'Copernicus (possibly)'),
      why: T('Tarixçilər Marağa planet modellərinin Avropaya çatdığını və ehtimal ki, Kopernikə ilham verdiyini düşünürlər.', 'Historians believe the Maragha planetary models reached Europe and may have inspired Copernicus.'),
      cite: ['brit', 'dsb'],
    },
  ],
  critiques: [
    {
      title: T('Dəyişən sədaqətlər', 'Shifting allegiances'),
      objection: T(
        'Tusi əvvəl İsmaili hökmdarlarına xidmət edib, sonra Ələmutu dağıdan monqolların məsləhətçisi olub və Bağdadın fəthində Hülakünü müşayiət edib. Britannica onun İsmaili inancını qəbul etdiyini yazır, DSB isə Hülakünün onu qaladan “azad etdiyini” deyir. Bu, onun dini və siyasi mövqeyinin nə qədər səmimi olduğu sualını doğurur.',
        'Al-Tusi first served the Isma‘ili rulers, then became adviser to the Mongols who destroyed Alamut, and accompanied Hülegü at the conquest of Baghdad. Britannica says he joined the Isma‘ili faith, while the DSB says Hülegü “freed” him from the fortress. This raises the question of how sincere his religious and political positions were.',
      ),
      reply: T('Britannica onun Bağdadın alınmasındakı rolunun mübahisəli olduğunu qeyd edir; mənbələr bu məsələdə fərqlənir.', 'Britannica notes that his role in the capture of Baghdad is disputed; the sources differ on this question.'),
      cite: ['brit', 'dsb'],
    },
    {
      title: T('Yeni fikir, yoxsa sintez?', 'New thought or synthesis?'),
      objection: T(
        '*Əxlaqi-Nasiri* Miskəveyhin əsərinə söykənir, fəlsəfəsi isə İbn Sinanın müdafiəsi kimi qurulub. Bu baxımdan onun fəlsəfi töhfəsi daha çox sintez və şərh kimi görünə bilər.',
        'The *Nasirean Ethics* draws on Miskawayh, and his philosophy is built as a defence of Avicenna. From this angle his philosophical contribution can look more like synthesis and commentary.',
      ),
      reply: T('DSB onun əsərinin İslam fəlsəfə və elminin dirçəlişində böyük rol oynadığını vurğulayır; riyaziyyat və astronomiyada isə orijinal töhfələri var.', 'The DSB stresses his major role in reviving Islamic philosophy and science; in mathematics and astronomy his contributions are original.'),
      cite: ['dsb'],
    },
  ],
  sources: [
    { id: 'brit', kind: 'secondary', form: 'encyclopedia', author: 'Encyclopaedia Britannica', title: 'Naṣīr al-Dīn al-Ṭūsī', container: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/biography/Nasir-al-Din-al-Tusi', accessed: ACC },
    { id: 'dsb', kind: 'secondary', form: 'encyclopedia', author: 'Seyyed Hossein Nasr', title: 'al-Ṭūsī, Muḥammad ibn Muḥammad ibn al-Ḥasan (Naṣīr al-Dīn)', container: 'Complete Dictionary of Scientific Biography (Charles Scribner’s Sons)', date: '2008', url: 'https://mathshistory.st-andrews.ac.uk/DSB/Al-Tusi_Nasir.pdf', accessed: ACC },
  ],
}
