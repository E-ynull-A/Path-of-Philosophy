import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'bahmanyar',
  intro: T(
    'İbn Sinanın şagirdi və onun fəlsəfəsinin şərhçisi, ötürücüsü. Nisbəsi Azərbaycan mənşəli olduğunu göstərir. Əsas əsəri *Ət-Təhsil* müəlliminin məntiq, fizika və metafizikasını bir kitabda toplayır.',
    'A pupil of Avicenna and a commentator on and transmitter of his philosophy. His nisba indicates Azerbaijani origin. His main work, *al-Tahsil*, gathers his teacher’s logic, physics and metaphysics into one book.',
  ),
  tradition: T('İslam fəlsəfəsi · İbn Sina məktəbi', 'Islamic philosophy · the school of Avicenna'),
  overview: [
    {
      type: 'p',
      text: T(
        'Tam adı Kiya Rəis Əbül-Həsən ibn Mərzban Əcəmi Azərbaycanidir; “Azərbaycani” nisbəsi onun Azərbaycandan olduğunu göstərir. Daiberin *Encyclopaedia Iranica* məqaləsinə görə o, əslən zərdüşti olub və sonra İslamı qəbul edib; orta əsr mənbələri ərəbcəsinin kamil olmadığını qeyd edir. 1066-cı ildə vəfat edib.',
        'His full name is Kiya Ra’is Abu’l-Hasan ibn Marzban A‘jami Adharbayjani; the nisba “Adharbayjani” indicates that he came from Azerbaijan. According to Daiber’s *Encyclopaedia Iranica* article he was originally a Zoroastrian who converted to Islam; medieval sources note that his Arabic was imperfect. He died in 1066.',
      ),
      cite: ['iranica'],
    },
    {
      type: 'p',
      text: T(
        'Bəhmənyar əsasən İbn Sina fəlsəfəsinin şərhçisi və ötürücüsü kimi tanınır. Onun suallarına İbn Sinanın verdiyi cavablar *Mübahisələr* (*əl-Mubāḥaṯāt*) toplusunda qalıb.',
        'Bahmanyar is known mainly as a commentator on and transmitter of Avicenna’s philosophy. Avicenna’s answers to his questions survive in the collection *Discussions* (*al-Mubāḥathāt*).',
      ),
      cite: ['iranica'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1015–1024', '1015–1024'), what: T('Həmədanda İbn Sinanın yanında oxuyur.', 'Studies with Avicenna in Hamadan.'), cite: ['iranica'] },
        { when: T('1024–1037', '1024–1037'), what: T('İsfahanda İbn Sinanın yanında davam edir; *Ət-Təhsil*i bu illərdə yazır.', 'Continues with Avicenna in Isfahan; writes *al-Tahsil* in these years.'), cite: ['iranica'] },
        { when: T('1037', '1037'), what: T('İbn Sina vəfat edir; Bəhmənyar onun fəlsəfəsini şərh və ötürməyə davam edir.', 'Avicenna dies; Bahmanyar goes on commenting on and transmitting his philosophy.'), cite: ['iranica'] },
        { when: T('1066 (h. 458)', '1066 (AH 458)'), what: T('Vəfat edir.', 'Dies.'), cite: ['iranica'] },
      ],
    },
    {
      type: 'note',
      tone: 'caution',
      title: T('Məlumatın sərhədi', 'The limits of what is known'),
      text: T(
        'Daiber yazır ki, onun həyatı haqqında İbn Sinanın yanında təhsilindən başqa az şey məlumdur. Doğum ili məlum deyil.',
        'Daiber writes that little is known of his life beyond his studies with Avicenna. His year of birth is unknown.',
      ),
      cite: ['iranica'],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Müəllimin sistemini toplamaq', 'Gathering the teacher’s system') },
    {
      type: 'p',
      text: T(
        '*Ət-Təhsil* İbn Sinanın *Şəfa*, *Nəcat* və *İşarat* əsərlərinə əsaslanaraq məntiq, fizika və metafizikanı xülasə edir; ardıcıllıqda isə İbn Sinanın farsca *Daneşnamə-yi Əlai*sini izləyir. Kitaba Bəhmənyarın müəllimi ilə müzakirələrinin nəticələri də daxildir.',
        '*Al-Tahsil* summarises logic, physics and metaphysics on the basis of Avicenna’s *Shifa’*, *Najat* and *Isharat*, following the order of Avicenna’s Persian *Danishnama-yi ‘Ala’i*. It also includes results of Bahmanyar’s discussions with his teacher.',
      ),
      cite: ['iranica'],
    },
    { type: 'h', title: T('Zəruri Varlıq və feyz', 'The Necessary Existent and emanation') },
    {
      type: 'p',
      text: T(
        'Bəhmənyar xüsusilə İbn Sinanın zəruri, səbəbsiz və özünə kifayət edən İlk Səbəb təliminə və dünyanın feyz (*fayḍ*, emanasiya) yolu ilə yaranmasına maraq göstərib.',
        'Bahmanyar took particular interest in Avicenna’s doctrine of a necessary, uncaused, self-sufficient First Cause and of creation through emanation (*fayḍ*).',
      ),
      cite: ['iranica'],
    },
    { type: 'h', title: T('Ruh və onun taleyi', 'The soul and its fate') },
    {
      type: 'p',
      text: T(
        'O, insan və səma ruhlarına, onların qavrayış qabiliyyətlərinə və ölümdən sonrakı halına xüsusi diqqət yetirib. Bir məlumata görə (Xansari) bu məsələdə müəllimindən ayrılıb: ruh ölümdən sonra dəyişməz qalmır, əvvəlki halına bənzəyir — canlıların zamanla dəyişdiyi kimi.',
        'He paid close attention to human and celestial souls, their perceptive faculties and their state after death. According to one report (Khwansari) he differed from his teacher here: the soul does not remain unchanged after death but resembles its earlier state — as living things change over time.',
      ),
      cite: ['iranica'],
    },
  ],
  ideas: [
    {
      id: 'tahsil',
      term: 'al-taḥṣīl',
      name: T('Sistemli xülasə', 'The systematic summary'),
      short: T('İbn Sinanın fəlsəfəsini bir kitabda, aydın ardıcıllıqla toplamaq.', 'Gathering Avicenna’s philosophy into one book, in a clear order.'),
      detail: T(
        '*Ət-Təhsil* üç böyük əsərdən — *Şəfa*, *Nəcat*, *İşarat* — material götürür və onları *Daneşnamə*nin ardıcıllığı ilə düzür. Sonralar Əbdüllətif Bağdadinin onu farscaya çevirib xülasə etdiyi bildirilir.',
        '*Al-Tahsil* draws on three major works — the *Shifa’*, *Najat* and *Isharat* — and arranges them in the order of the *Danishnama*. Abd al-Latif al-Baghdadi is reported later to have translated it into Persian and summarised it.',
      ),
      context: T('İsfahanda, 1024–1037-ci illər arasında, zərdüşti əmisi Əbu Mənsur ibn Bəhram üçün yazılıb.', 'Written in Isfahan between 1024 and 1037 for his Zoroastrian uncle Abu Mansur ibn Bahram.'),
      example: T(
        'Bir müəllimin dağınıq mühazirə qeydlərindən aydın bir dərslik hazırlamaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Turning a teacher’s scattered lecture notes into a clear textbook. (This example was written for this page.)',
      ),
      role: T('Onun ən mühüm əsəri və İbn Sina fəlsəfəsinin yayılma yollarından biri.', 'His most important work and one channel through which Avicenna’s philosophy spread.'),
      related: ['questions', 'necessary'],
      cite: ['iranica'],
    },
    {
      id: 'questions',
      term: 'al-mubāḥathāt',
      name: T('Sual-cavab yolu ilə öyrənmək', 'Learning by question and answer'),
      short: T('Müəllimin mətnlərindəki çətinlikləri suallarla aydınlaşdırmaq.', 'Clarifying difficulties in the teacher’s texts through questions.'),
      detail: T(
        '*Mübahisələr* İbn Sinanın əsasən Bəhmənyarın suallarına verdiyi cavabları toplayır; suallar *Şəfa*, *İşarat* və *İnsaf*dakı çətin yerlərə aiddir. Söhbətlər Əlaüddövlənin hakimiyyəti dövründə keçib. *Təliqat* (Qeydlər) isə İbn Sinanın izahlarından götürülmüş əsas termin qeydləridir.',
        'The *Discussions* collect Avicenna’s answers, mostly to Bahmanyar’s questions, on difficult passages in the *Shifa’*, *Isharat* and *Insaf*. The exchanges took place in the reign of ‘Ala’ al-Dawla. The *Ta‘liqat* (Notes) record basic terms taken from Avicenna’s explanations.',
      ),
      context: T('Nüsxələr bir-birindən fərqlənir; bəzilərində başqa şagirdlərə verilmiş cavablar da var.', 'The versions differ; some also contain answers given to other pupils.'),
      example: T(
        'Çətin bir kitabı oxuyarkən kənarda suallar yazıb sonra müəllimlə müzakirə etmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Writing questions in the margins of a hard book and discussing them with the teacher later. (This example was written for this page.)',
      ),
      role: T('İbn Sinanın öz fikirlərini dəqiqləşdirdiyi mühüm mənbə.', 'An important source in which Avicenna refined his own views.'),
      related: ['tahsil'],
      cite: ['iranica'],
    },
    {
      id: 'necessary',
      term: 'wājib al-wujūd',
      name: T('Zəruri Varlıq', 'The Necessary Existent'),
      short: T('Varlığı başqa səbəbdən asılı olmayan İlk Səbəb.', 'The First Cause whose existence depends on no other cause.'),
      detail: T(
        'Bəhmənyar İbn Sinanın İlk Səbəb haqqında təlimini — onun zəruri, səbəbsiz və özünə kifayət etdiyini, qalan hər şeyin ondan feyz yolu ilə çıxdığını — xüsusi maraqla işləyib. Allahın özünü bilməsi haqqında itmiş *əl-Bəhcə* əsərindən bir fraqment qalıb.',
        'Bahmanyar worked with special interest on Avicenna’s teaching about the First Cause — necessary, uncaused, self-sufficient, with everything else proceeding from it by emanation. A fragment of his lost *al-Bahja* on God’s self-knowledge survives.',
      ),
      context: T('İbn Sina metafizikasının mərkəzi təlimi.', 'The central doctrine of Avicenna’s metaphysics.'),
      example: T(
        'Domino zəncirində hər daş əvvəlkindən asılıdır; zəncirin başlanğıcı isə heç bir daşdan asılı deyil. (Bu nümunə bu səhifə üçün yazılıb.)',
        'In a chain of dominoes each piece depends on the one before; the start of the chain depends on none. (This example was written for this page.)',
      ),
      role: T('Onun metafizik maraqlarının mərkəzi.', 'The centre of his metaphysical interests.'),
      related: ['tahsil', 'g:necessary'],
      cite: ['iranica'],
    },
    {
      id: 'soul',
      term: 'al-nafs',
      name: T('Ölümdən sonra ruh', 'The soul after death'),
      short: T('Ruh ölümdən sonra dəyişməz qalmır, əvvəlki halına bənzəyir.', 'The soul does not stay unchanged after death but resembles its earlier state.'),
      detail: T(
        'Xansarinin məlumatına görə Bəhmənyar bu nöqtədə İbn Sinadan ayrılıb və ruhun ölümdən sonrakı halını canlıların zamanla dəyişməsinə bənzədib. Bu məlumat tək bir mənbəyə söykənir.',
        'According to Khwansari, Bahmanyar parted from Avicenna on this point, likening the soul’s state after death to the way living things change over time. This report rests on a single source.',
      ),
      context: T('İnsan və səma ruhlarının qavrayışı haqqında ayrıca traktat da yazıb.', 'He also wrote a separate treatise on the perception of human and celestial souls.'),
      example: T(
        'Uşaqlıq şəklinə baxanda özünü tanıyırsan, amma o artıq tam eyni adam deyil. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Looking at a childhood photo you recognise yourself, yet it is no longer quite the same person. (This example was written for this page.)',
      ),
      role: T('Müəllimindən müstəqil fikir söylədiyi nadir məlum nöqtə.', 'A rare known point where he spoke independently of his teacher.'),
      related: ['necessary'],
      cite: ['iranica'],
    },
  ],
  works: [
    {
      title: T('Ət-Təhsil (Yekun)', 'Al-Tahsil (The Summation)'),
      original: 'Kitāb al-taḥṣīl',
      date: T('1024–1037, İsfahan', '1024–1037, Isfahan'),
      kind: 'written',
      subject: T('Məntiq, fizika, metafizika', 'Logic, physics, metaphysics'),
      about: T('İbn Sinanın fəlsəfəsinin sistemli xülasəsi; zərdüşti əmisinə ithaf olunub.', 'A systematic summary of Avicenna’s philosophy, dedicated to his Zoroastrian uncle.'),
      status: T('Qalan nüsxələr həcmcə xeyli fərqlənir.', 'Surviving manuscripts differ considerably in length.'),
      cite: ['iranica'],
    },
    {
      title: T('Metafizikanın predmeti haqqında risalə', 'Treatise on the Subject of Metaphysics'),
      original: 'Risāla fī mawḍūʿ ʿilm mā baʿd al-ṭabīʿa',
      kind: 'written',
      subject: T('Metafizika', 'Metaphysics'),
      about: T('*Şəfa*ya əsaslanan qısa metafizika xülasəsi.', 'A short summary of metaphysics following the *Shifa’*.'),
      status: T('Nüsxələrdə tez-tez *İlk mənbəyin isbatı* adı ilə İbn Sinaya aid edilir.', 'Manuscripts often attribute it to Avicenna under the title *Proof of the First Principle*.'),
      cite: ['iranica'],
    },
    {
      title: T('Varlıqların dərəcələri haqqında risalə', 'Treatise on the Degrees of Being'),
      original: 'Risāla fī marātib al-mawjūdāt',
      kind: 'attributed',
      subject: T('Varlığın pillələri', 'The ranks of being'),
      about: T('Varlığın dərəcələri haqqında traktat.', 'A treatise on the degrees of being.'),
      status: T('Bir nüsxə onu başqa şagird Məsumiyə, bir çox nüsxə isə Fərabiyə aid edir.', 'One manuscript attributes it to another pupil, al-Ma‘sumi, and many to al-Farabi.'),
      cite: ['iranica'],
    },
    {
      title: T('Peripatetiklərin ruh və onun qüvvələri haqqında görüşləri', 'On the Peripatetics’ Views on the Soul and Its Powers'),
      original: 'Maqāla fī ārāʾ al-mashshāʾīn fī umūr al-nafs wa-qawāhā',
      kind: 'written',
      subject: T('Ruhun qavrayış qüvvələri', 'The perceptive powers of the soul'),
      about: T('Xüsusilə insan və səma ruhlarının qavrayışına dair əlavə traktat.', 'A supplementary treatise, especially on the perception of human and celestial souls.'),
      cite: ['iranica'],
    },
    {
      title: T('Mübahisələr', 'The Discussions'),
      original: 'al-Mubāḥathāt',
      kind: 'records',
      subject: T('İbn Sina əsərlərindəki çətin məsələlər', 'Difficult points in Avicenna’s works'),
      about: T('İbn Sinanın əsasən Bəhmənyarın suallarına verdiyi cavablar.', 'Avicenna’s answers, mostly to Bahmanyar’s questions.'),
      status: T('Müxtəlif versiyalar var; Bədəvinin nəşri bütün nüsxələri əhatə etmir.', 'Versions vary; Badawi’s edition does not include all manuscripts.'),
      cite: ['iranica'],
    },
  ],
  worksNote: T(
    'İtmiş əsərləri: *əl-Bəhcə* (məntiq, təbiət və ilahiyyat), *Səadət kitabı* və musiqi haqqında kitab.',
    'Lost works: *al-Bahja* (logic, physics and theology), the *Book of Happiness* and a book on music.',
  ),
  relations: [
    {
      kind: 'teacher',
      person: 'avicenna',
      why: T('Həmədanda və İsfahanda onun yanında oxuyub; *Mübahisələr* onların sual-cavablarını saxlayır.', 'He studied with him in Hamadan and Isfahan; the *Discussions* preserve their exchanges.'),
      cite: ['iranica'],
    },
    {
      kind: 'student',
      name: T('Əbül-Abbas Lövkəri', 'Abu’l-‘Abbas al-Lawkari'),
      why: T('Bildirildiyinə görə Bəhmənyarın fikirlərini, onunla da İbn Sina fəlsəfəsini Xorasanda yayıb.', 'Reportedly spread Bahmanyar’s ideas, and with them Avicenna’s philosophy, in Khorasan.'),
      cite: ['iranica'],
    },
    {
      kind: 'predecessor',
      person: 'farabi',
      why: T('Bəhmənyarın bəzi mətnləri nüsxələrdə Fərabiyə aid edilib — bu, ənənənin nə qədər iç-içə olduğunu göstərir.', 'Some of Bahmanyar’s texts are attributed to al-Farabi in manuscripts — a sign of how intertwined the tradition is.'),
      cite: ['iranica'],
    },
  ],
  critiques: [
    {
      title: T('Müstəqil mütəfəkkir, yoxsa ötürücü?', 'Independent thinker or transmitter?'),
      objection: T(
        'Daiber onu əsasən İbn Sinanın şərhçisi kimi xatırlanan və təsiri məhdud görünən bir müəllif kimi qiymətləndirir. Onun müstəqil töhfəsi azdır.',
        'Daiber assesses him as remembered chiefly as a commentator on Avicenna, with apparently limited influence. His independent contribution is small.',
      ),
      reply: T(
        'Eyni məqalə ruhun ölümdən sonrakı halı məsələsində müəllimindən ayrıldığına dair bir məlumatı qeyd edir — amma bu tək mənbəyə söykənir.',
        'The same article records a report that he parted from his teacher on the soul’s state after death — though it rests on a single source.',
      ),
      cite: ['iranica'],
    },
    {
      title: T('Kimin mətni?', 'Whose text?'),
      objection: T(
        'Nüsxələrin fərqliliyi və əsərlərin İbn Sinaya, Fərabiyə və başqa şagirdlərə aid edilməsi Bəhmənyarın öz yazılarını müəllimininkindən ayırmağı çətinləşdirir. Ona görə onun fikirləri haqqında hər hökm ehtiyatla verilməlidir.',
        'Manuscript variation and the attribution of works to Avicenna, al-Farabi and other pupils make it hard to separate Bahmanyar’s own writings from his master’s. Any judgement about his views must therefore be cautious.',
      ),
      cite: ['iranica'],
    },
  ],
  sources: [
    {
      id: 'iranica',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Hans Daiber',
      title: 'Bahmanyār, Kīā',
      container: 'Encyclopaedia Iranica, vol. III, fasc. 5',
      date: '1988',
      locator: T('s. 501–503', 'pp. 501–503'),
      url: 'https://philarchive.org/archive/DAIB',
      accessed: ACC,
      note: T('Məqalənin PhilArchive nüsxəsi', 'PhilArchive copy of the article'),
    },
  ],
  gaps: T(
    'Bu profil əsasən bir ensiklopediya məqaləsinə söykənir; Bəhmənyar haqqında daha yeni tədqiqatlar (məs. *Encyclopaedia of Islam, THREE*) burada hələ istifadə olunmayıb.',
    'This profile rests mainly on one encyclopedia article; more recent research on Bahmanyar (e.g. the *Encyclopaedia of Islam, THREE*) has not yet been used here.',
  ),
}
