import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'ghazali',
  intro: T(
    'Əşəri ilahiyyatçısı, hüquqşünas, sufi və filosof. *Filosofların ziddiyyəti* əsərində İbn Sina ənənəsinin iyirmi tezisini tənqid edib, səbəbiyyət haqqında radikal suallar qaldırıb; *Din elmlərinin dirçəldilməsi* isə onun etika və dini həyat haqqında baş əsəridir.',
    'An Ash‘arite theologian, jurist, Sufi and philosopher. In *The Incoherence of the Philosophers* he criticised twenty positions of the Avicennan tradition and raised radical questions about causality; *The Revival of the Religious Sciences* is his major work on ethics and religious life.',
  ),
  tradition: T('İslam ilahiyyatı (kəlam) · sufizm', 'Islamic theology (kalam) · Sufism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Əbu Hamid Qəzali təxminən 1055/56-cı ildə İranın şimal-şərqindəki Tusda doğulub. Əşəri ilahiyyatçısı Cüveyninin yanında oxuyub, 1091-ci ildə Bağdaddakı Nizamiyyə mədrəsəsinə təyin olunub. 1095-ci ildə vəzifələrini tərk edib, təxminən on il səyahət edib və fərdi dərs deyib; 1106-da Nişapurdakı Nizamiyyəyə qayıdıb, 1111-ci ilin dekabrında Tusda vəfat edib.',
        'Abu Hamid al-Ghazali was born around 1055/56 in Tus in north-eastern Iran. He studied with the Ash‘arite theologian al-Juwayni and was appointed to the Nizamiyya madrasa in Baghdad in 1091. In 1095 he left his posts and spent about a decade travelling and teaching privately; in 1106 he returned to teach at the Nizamiyya in Nishapur, and he died in Tus in December 1111.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Qəzali fəlsəfəni bütövlükdə rədd etmir: Aristotelin isbat (*burhān*) anlayışını qəbul edir və onu öz bilik nəzəriyyəsinin mərkəzinə qoyur. Onun hücumu filosofların bəzi metafizik nəticələrinə yönəlib. Ağılla vəhyi uzlaşdırma yolu sonrakı müsəlman ilahiyyatçıları tərəfindən geniş qəbul edilib.',
        'Al-Ghazali does not reject philosophy wholesale: he accepts Aristotle’s notion of demonstration (*burhān*) and puts it at the centre of his epistemology. His attack targets certain metaphysical conclusions of the philosophers. His way of reconciling reason and revelation was widely accepted by later Muslim theologians.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('təx. 1055/56', 'c. 1055/56'), what: T('Tusda doğulur.', 'Born in Tus.'), cite: ['sep'] },
        { when: T('gəncliyi', 'youth'), what: T('Əşəri ilahiyyatçısı Cüveyninin yanında oxuyur.', 'Studies with the Ash‘arite theologian al-Juwayni.'), cite: ['sep'] },
        { when: T('1091', '1091'), what: T('Bağdaddakı Nizamiyyə mədrəsəsinə təyin olunur.', 'Appointed to the Nizamiyya madrasa in Baghdad.'), cite: ['sep'] },
        { when: T('1095', '1095'), what: T('Vəzifələrini tərk edir. IEP-ə görə mənəvi böhran psixosomatik təsir göstərib və o, danışa — deməli, dərs deyə — bilməyib; SEP isə dəyişikliyi hökmdarlara xidmətlə bağlı etik narahatlıqlarla və sufi ədəbiyyatının təsiri ilə izah edir.', 'Leaves his posts. According to the IEP his spiritual crisis had psychosomatic effects that left him unable to speak, and so to teach; the SEP explains the change by ethical concerns about serving rulers and the influence of Sufi literature.'), cite: ['iep', 'sep'] },
        { when: T('1095–1106', '1095–1106'), what: T('Təxminən on il səyahət edir və fərdi dərs deyir.', 'Spends about a decade travelling and teaching privately.'), cite: ['sep'] },
        { when: T('1106', '1106'), what: T('Nişapurdakı Nizamiyyədə yenidən dərs deməyə başlayır.', 'Returns to teach at the Nizamiyya in Nishapur.'), cite: ['sep'] },
        { when: T('dekabr 1111', 'December 1111'), what: T('Tusda vəfat edir.', 'Dies in Tus.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Şübhə və işıq', 'Doubt and light') },
    {
      type: 'p',
      text: T(
        '*Zəlalətdən xilas* əsərində Qəzali əvvəlcə hiss qavrayışına, sonra yuxu nümunəsi ilə ağlın ilkin həqiqətlərinə şübhə etdiyini təsvir edir. IEP-ə görə bu skeptisizm iki ay sürüb və o, arqumentlə yox, Tanrının “sinəsinə saldığı” ilahi işıqla sağalıb.',
        'In *Deliverance from Error* al-Ghazali describes doubting first sense perception and then, through the example of dreams, the primary truths of reason. According to the IEP this scepticism lasted two months, and he was cured not by argument but by a divine light God “cast into my breast”.',
      ),
      cite: ['iep'],
    },
    { type: 'h', title: T('Filosofların üç küfrü', 'The philosophers’ three points of unbelief') },
    {
      type: 'p',
      text: T(
        '*Filosofların ziddiyyəti* fəlsəfənin iyirmi mövqeyini tənqid edir. Onlardan üçünü Qəzali dinən təhlükəli sayır: dünyanın əbədiliyi, Tanrının yalnız ümumiləri (külliləri) bildiyi və bədənlə dirilmənin inkarı. Bunları açıq öyrədənləri kafir elan edir.',
        '*The Incoherence of the Philosophers* criticises twenty positions of philosophy. Al-Ghazali counts three as religiously dangerous: the eternity of the world, God knowing only universals, and the denial of bodily resurrection. He declares those who teach them publicly to be unbelievers.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Pambıq və od', 'Cotton and fire') },
    {
      type: 'p',
      text: T(
        'Qəzali səbəblə nəticə arasında zəruri əlaqəni rədd edir: od pambığa toxunanda pambığın yanması zəruri deyil. Biz yalnız birinin digəri ilə birlikdə baş verdiyini görürük. O, Tanrının birbaşa hərəkət etdiyini (okkazionalizm), yoxsa ikinci dərəcəli səbəblər vasitəsilə işlədiyini açıq saxlayır; amma Tanrının “adəti”nin dəyişmədiyini qəbul edir.',
        'Al-Ghazali rejects a necessary connection between cause and effect: when fire touches cotton, it is not necessary that the cotton burn. We only observe one occurring together with the other. He leaves open whether God acts directly (occasionalism) or through secondary causes, but holds that God’s “habit” does not change.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Xarakter və zühd', 'Character and asceticism') },
    {
      type: 'p',
      text: T(
        'Onun etikası Aristotel tipli xarakter tərbiyəsini sufi zühdü ilə birləşdirir. Sonralar başa düşüb ki, təkcə ilahiyyat inancları xilası təmin etmir; *Din elmlərinin dirçəldilməsi* bu dəyişikliyin əsəridir.',
        'His ethics combine Aristotelian-style character formation with Sufi asceticism. He came to see that theological convictions alone do not secure salvation; *The Revival of the Religious Sciences* is the work of this change.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'causality',
      term: 'iqtirān',
      name: T('Zəruri səbəbiyyətin inkarı', 'Denial of necessary causation'),
      short: T('Od və yanma birlikdə görünür, amma aralarında zəruri bağ sübut olunmayıb.', 'Fire and burning are seen together, but no necessary link between them is proven.'),
      detail: T(
        'Müşahidə yalnız iki hadisənin birlikdə baş verdiyini göstərir, birinin digərini zəruri olaraq doğurduğunu yox. Qəzali bununla möcüzələrə yer açır, amma dünyanın nizamını da inkar etmir: Tanrının adəti dəyişməzdir.',
        'Observation only shows that two events occur together, not that one necessarily produces the other. Al-Ghazali thereby makes room for miracles without denying the world’s order: God’s habit does not change.',
      ),
      context: T('*Filosofların ziddiyyəti*ndə filosofların zəruri səbəbiyyət anlayışına qarşı irəli sürülür.', 'Put forward in *The Incoherence* against the philosophers’ notion of necessary causation.'),
      example: T(
        'Hər səhər işığı yandıranda lampa yanır; amma bu, növbəti dəfə də mütləq yanacağını məntiqən sübut etmir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Every morning you flip the switch and the lamp lights; but that does not logically prove it must light next time. (This example was written for this page.)',
      ),
      role: T('Sonrakı səbəbiyyət mübahisələrinin ən məşhur erkən nümunələrindən biri.', 'One of the best-known early contributions to later debates about causation.'),
      related: ['incoherence'],
      cite: ['sep'],
    },
    {
      id: 'incoherence',
      term: 'tahāfut',
      name: T('Filosofların ziddiyyəti', 'The incoherence of the philosophers'),
      short: T('Filosofların metafizik nəticələri onların öz isbat standartlarına cavab vermir.', 'The philosophers’ metaphysical conclusions fail their own standard of demonstration.'),
      detail: T(
        'Qəzali filosofları onların öz silahı ilə — isbat tələbi ilə — sınayır. Dünyanın əbədiliyi, Tanrının yalnız külliləri bilməsi və bədənlə dirilmənin inkarı onun fikrincə sübut olunmayıb və dinə ziddir.',
        'Al-Ghazali tests the philosophers with their own weapon — the demand for demonstration. In his view the eternity of the world, God knowing only universals and the denial of bodily resurrection are unproven and contrary to religion.',
      ),
      context: T('İbn Rüşd buna *Ziddiyyətin ziddiyyəti* (*Tahāfut al-tahāfut*) ilə cavab verib.', 'Averroes answered it with *The Incoherence of the Incoherence* (*Tahāfut al-tahāfut*).'),
      example: T(
        'Riyaziyyatçının ciddiliyi ilə öyünən birinə “bu nəticəni də o ciddiliklə sübut et” demək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Telling someone who prides themselves on mathematical rigour: “prove this conclusion with that same rigour”. (This example was written for this page.)',
      ),
      role: T('İslam dünyasında fəlsəfə ilə ilahiyyat münasibətini dəyişən əsər.', 'A work that changed the relation between philosophy and theology in the Islamic world.'),
      related: ['causality', 'g:kalam'],
      cite: ['sep'],
    },
    {
      id: 'light',
      term: 'nūr',
      name: T('Şübhədən işığa', 'From doubt to light'),
      short: T('Ağlın əsasları sarsılanda yol arqumentlə deyil, ilahi işıqla açılır.', 'When the foundations of reason are shaken, the way is opened by divine light, not argument.'),
      detail: T(
        'Hisslər aldada bilir; yuxu göstərir ki, ağlın ilkin həqiqətlərinə də şübhə etmək olar. Qəzaliyə görə bu dalandan arqumentlə çıxmaq mümkün deyildi; ilkin həqiqətlərə etimad ilahi işıqla bərpa olundu.',
        'The senses can deceive; dreams show that even the primary truths of reason can be doubted. For al-Ghazali there was no arguing one’s way out of this impasse; trust in the primary truths was restored by divine light.',
      ),
      context: T('SEP qeyd edir ki, *Zəlalətdən xilas*da bəzi ifadələr apoloji xarakter daşıyır — məsələn, fəlsəfəni yalnız Bağdad vəzifəsindən sonra öyrəndiyi iddiası.', 'The SEP notes that parts of *Deliverance from Error* are apologetic — for instance his claim to have studied philosophy only after taking up his Baghdad post.'),
      example: T(
        'Yuxuda hər şey real görünür; oyandıqdan sonra “indi oyaq olduğumu haradan bilirəm?” sualı. (Bu nümunə bu səhifə üçün yazılıb.)',
        'In a dream everything seems real; after waking, the question “how do I know I am awake now?” (This example was written for this page.)',
      ),
      role: T('Onun fəlsəfədən sufizmə yolunun avtobioqrafik izahı.', 'The autobiographical account of his path from philosophy to Sufism.'),
      related: ['ethics'],
      cite: ['iep', 'sep'],
    },
    {
      id: 'ethics',
      term: 'iḥyāʾ',
      name: T('Dinin dirçəldilməsi', 'Reviving religion'),
      short: T('Bilik təkcə nəzəriyyə deyil; xarakteri dəyişməlidir.', 'Knowledge is not theory alone; it must transform character.'),
      detail: T(
        'Qəzaliyə görə təkcə doğru inanclar xilas üçün kifayət deyil. *Dirçəliş* gündəlik ibadəti, əxlaqı və daxili tərbiyəni Aristotel tipli fəzilət etikası və sufi zühdü ilə birləşdirir.',
        'For al-Ghazali correct beliefs alone are not enough for salvation. The *Revival* joins daily worship, morals and inner discipline with an Aristotelian-style virtue ethics and Sufi asceticism.',
      ),
      context: T('1095-dən sonrakı həyat tərzi dəyişikliyinin məhsulu.', 'The product of his change of life after 1095.'),
      example: T(
        'Səxavət haqqında kitab oxumaq yox, hər gün kiçik bir paylaşma vərdişi qurmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Not reading a book about generosity, but building a small daily habit of sharing. (This example was written for this page.)',
      ),
      role: T('İslam etikası və mənəviyyatında ən təsirli əsərlərdən biri.', 'One of the most influential works of Islamic ethics and spirituality.'),
      related: ['light', 'g:virtue'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Filosofların məqsədləri', 'The Doctrines of the Philosophers'),
      original: 'Maqāṣid al-falāsifa',
      kind: 'written',
      subject: T('İbn Sina fəlsəfəsi', 'Avicenna’s philosophy'),
      about: T('İbn Sinanın təliminin hesabatı. Sonrakı latın və ivrit oxucuları onu Qəzalinin öz görüşləri kimi qəbul ediblər; məntiq hissəsi latıncaya *Logica et philosophia Algazelis* kimi çevrilib.', 'A report of Avicenna’s teachings. Later Latin and Hebrew readers took it as al-Ghazali’s own views; its logic part was translated into Latin as *Logica et philosophia Algazelis*.'),
      cite: ['sep'],
    },
    {
      title: T('Filosofların ziddiyyəti', 'The Incoherence of the Philosophers'),
      original: 'Tahāfut al-falāsifa',
      kind: 'written',
      subject: T('Fəlsəfənin tənqidi', 'Critique of philosophy'),
      about: T('Fəlsəfənin iyirmi mövqeyinin tənqidi; üçü küfr sayılır.', 'A critique of twenty positions of philosophy, three of them judged unbelief.'),
      cite: ['sep'],
    },
    {
      title: T('Din elmlərinin dirçəldilməsi', 'The Revival of the Religious Sciences'),
      original: 'Iḥyāʾ ʿulūm al-dīn',
      kind: 'written',
      subject: T('Etika və dini həyat', 'Ethics and religious life'),
      about: T('Onun etika və dini həyat haqqında baş əsəri.', 'His major work on ethics and religious life.'),
      cite: ['sep'],
    },
    {
      title: T('Zəlalətdən xilas', 'Deliverance from Error'),
      original: 'al-Munqidh min al-ḍalāl',
      kind: 'written',
      subject: T('Avtobioqrafiya, bilik, şübhə', 'Autobiography, knowledge, doubt'),
      about: T('Şübhə böhranını, həqiqət axtaranların növlərini və sufizmə yolunu təsvir edən avtobioqrafik əsər.', 'An autobiographical work describing his crisis of doubt, the kinds of seekers of truth and his path to Sufism.'),
      status: T('SEP onun bəzi iddialarını apoloji sayır.', 'The SEP regards some of its claims as apologetic.'),
      cite: ['iep', 'sep'],
    },
    {
      title: T('Fərqləndirmə meyarı', 'The Decisive Criterion'),
      original: 'Fayṣal al-tafriqa',
      kind: 'written',
      subject: T('Küfrün meyarları', 'Criteria of unbelief'),
      about: T('Kimin kafir sayıla biləcəyinin meyarlarını müəyyən edir.', 'Sets out the criteria for who may be judged an unbeliever.'),
      cite: ['sep'],
    },
    {
      title: T('Nurlar taxçası · Əməlin tərəzisi', 'The Niche of Lights · The Scale of Action'),
      original: 'Mishkāt al-anwār · Mīzān al-ʿamal',
      kind: 'written',
      subject: T('Mistik metafizika; fəzilət etikası', 'Mystical metaphysics; virtue ethics'),
      about: T('*Əməlin tərəzisi* fəzilət etikası ilə seçilir və ivritcəyə çevrilib.', '*The Scale of Action* stands out for its virtue ethics and was translated into Hebrew.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'teacher',
      name: T('Cüveyni', 'al-Juwayni'),
      why: T('Əşəri ilahiyyatçısı; SEP-ə görə Qəzali fəlsəfə ilə də ehtimal ki, onun yanında tanış olub.', 'An Ash‘arite theologian; according to the SEP, al-Ghazali probably first encountered philosophy while studying with him.'),
      cite: ['sep'],
    },
    {
      kind: 'predecessor',
      person: 'avicenna',
      why: T('*Məqsədlər* İbn Sinanın təlimini təsvir edir, *Ziddiyyət* isə onu tənqid edir.', 'The *Doctrines* describe Avicenna’s teaching, and the *Incoherence* criticises it.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      name: T('İbn Rüşd', 'Averroes'),
      why: T('*Ziddiyyətin ziddiyyəti* ilə Qəzaliyə cavab yazıb.', 'Wrote *The Incoherence of the Incoherence* in reply.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      name: T('Orta əsr latın və yəhudi düşüncəsi', 'Medieval Latin and Jewish thought'),
      why: T('Əsərləri latın və ivrit dillərinə çevrilərək bu ənənələrə təsir edib.', 'His works, translated into Latin and Hebrew, shaped these traditions.'),
      cite: ['sep'],
    },
    {
      kind: 'similar',
      person: 'hume',
      why: T('Fikir oxşarlığı: hər ikisi səbəblə nəticə arasındakı zəruri əlaqənin müşahidədə görünmədiyini vurğulayıb, amma fərqli məqsədlərlə.', 'A likeness: both stressed that a necessary connection between cause and effect is not observed, though for different purposes.'),
    },
  ],
  critiques: [
    {
      title: T('Fəlsəfənin “tənəzzülü”?', 'The “decline” of philosophy?'),
      objection: T(
        'Qəzalinin İslam dünyasında fəlsəfə və elmin tənəzzülünə səbəb olduğu iddia edilib.',
        'Al-Ghazali has been charged with causing a decline of philosophy and science in the Islamic world.',
      ),
      reply: T(
        'IEP əks dəlilləri gətirir: Montqomeri Vatt tənəzzülün *Ziddiyyət*dən əvvəl başladığını, Frank Qriffel isə fəlsəfi ənənənin davam etdiyini göstərir. SEP də onun isbatı qəbul etməsinin bilik nəzəriyyəsində daha dəqiq müzakirəyə yol açdığını qeyd edir.',
        'The IEP gives counter-arguments: Montgomery Watt argues the decline began before the *Incoherence*, and Frank Griffel that the philosophical tradition continued. The SEP also notes that his acceptance of demonstration led to a more refined discourse on epistemology.',
      ),
      cite: ['iep', 'sep'],
    },
    {
      title: T('Küfr hökmü', 'The verdict of unbelief'),
      objection: T(
        'Fəlsəfi tezisləri açıq öyrədənləri kafir elan etmək fikir mübahisəsini dini hökmə çevirir və mübahisənin sərbəstliyini daraldır.',
        'Declaring those who publicly teach philosophical theses to be unbelievers turns an intellectual dispute into a religious verdict and narrows the freedom of debate.',
      ),
      reply: T('Qəzali özü *Fərqləndirmə meyarı*nda küfr ittihamının meyarlarını məhdudlaşdırmağa çalışıb.', 'Al-Ghazali himself tried to set limits on the charge of unbelief in *The Decisive Criterion*.'),
      cite: ['sep'],
    },
    {
      title: T('İsmaililərin təhrifi', 'Misrepresenting the Isma‘ilis'),
      objection: T(
        '*Batinilərin rüsvayçılıqları* (*Faḍāʾiḥ al-bāṭiniyya*) əsərində Qəzali onların iki tanrı öyrətdiyini güman edir. SEP bunu antiismaili polemikaya söykənən qəsdən təhrif adlandırır.',
        'In *The Infamies of the Batinites* (*Faḍāʾiḥ al-bāṭiniyya*) al-Ghazali assumes they teach two gods. The SEP calls this a deliberate misrepresentation drawing on anti-Isma‘ili polemic.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Frank Griffel', title: 'Al-Ghazali', container: 'Stanford Encyclopedia of Philosophy', date: '2007, rev. 2026', url: 'https://plato.stanford.edu/entries/al-ghazali/', accessed: ACC },
    { id: 'iep', kind: 'secondary', form: 'encyclopedia', author: 'Saja Paravizian', title: 'Al-Ghazali', container: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/al-ghazali/', accessed: ACC },
  ],
}
