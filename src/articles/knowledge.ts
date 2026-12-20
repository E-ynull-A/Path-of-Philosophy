import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'knowledge',
  lead: {
    az: 'Bu, bir məktəb deyil, fəlsəfənin bir sahəsidir: bilik nədir, nəyi bilə bilərik və bilik ağıldan, yoxsa təcrübədən gəlir? Platondan İbn Sinaya, Dekartdan Yuma qədər müxtəlif cavablar.',
    en: 'This is not a school but a field of philosophy: what is knowledge, what can we know, and does knowledge come from reason or from experience? Answers from Plato to Ibn Sina, from Descartes to Hume.',
  },
  tags: ['thought-experiment', 'plato'],
  sections: [
    {
      id: 'what',
      title: { az: 'Bu sahə nədən bəhs edir?', en: 'What is this field about?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Tətbiqdə bu qeyd “Bilik və gerçəklik” adlanır və fərqli dövrlərin mütəfəkkirlərini birləşdirir: [[p:plato]], [[p:avicenna]], [[p:descartes]] və [[p:hume]]. Onları birləşdirən ortaq doktrina deyil, ortaq suallardır. Bu səhifə həmin sualları, xüsusən erkən Yeni dövrdə kəskinləşən *rasionalizm* və *empirizm* mübahisəsini izah edir.',
            en: 'In this app the record is called “Knowledge and reality” and brings together thinkers from different periods: [[p:plato]], [[p:avicenna]], [[p:descartes]] and [[p:hume]]. What joins them is not a shared doctrine but shared questions. This page explains those questions, especially the debate between *rationalism* and *empiricism* that sharpened in the early modern period.',
          },
        },
        {
          type: 'p',
          text: {
            az: 'SEP xəbərdarlıq edir ki, bir çox filosofu birmənalı şəkildə bu iki düşərgədən birinə aid etmək mümkün deyil və etiketlər çox vaxt aydınlaşdırdığından çox şey gizlədir. Məsələn, Dekart metafizikada təmsilçi rasionalist sayılır, amma təbiət fəlsəfəsində empirik meylləri var; Berkli üçün isə SEP “aydın qruplaşdırma yolu” görmür.',
            en: 'The SEP warns that many philosophers cannot be placed cleanly in either camp and that the labels often obscure more than they reveal. Descartes, for example, is a representative rationalist in metaphysics but has empiricist leanings in natural philosophy; for Berkeley the SEP sees “no clear way of grouping” him.',
          },
          cite: ['sep-re'],
        },
      ],
    },
    {
      id: 'system',
      title: { az: 'Rasionalizm və empirizm', en: 'Rationalism and empiricism' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'SEP-ə görə rasionalist müəyyən bir sahə üzrə aşağıdakı tezislərdən ən azı birini qəbul edir: bəzi doğrular yalnız intuisiya ilə, digərləri onlardan deduksiya ilə bilinə bilər (*intuisiya/deduksiya tezisi*); bəzi biliklər (*fitri bilik*) və ya anlayışlar (*fitri anlayış*) ağıllı təbiətimizin hissəsidir; belə bilik təcrübədən gələ bilməzdi və ondan üstündür.',
            en: 'According to the SEP, a rationalist adopts at least one of the following for some subject area: some truths are knowable by intuition alone and others by deduction from them (the *intuition/deduction thesis*); some knowledge (*innate knowledge*) or concepts (*innate concepts*) are part of our rational nature; such knowledge could not have come from experience and is superior to it.',
          },
          cite: ['sep-re'],
        },
        {
          type: 'p',
          text: {
            az: 'Empirist isə həmin sahə üçün deyir: təcrübə biliyin və ya anlayışların *yeganə* mənbəyidir; fitri bilik və fitri anlayış tezislərini rədd edir. Bu iki baxış yalnız eyni sahəyə tətbiq olunduqda toqquşur.',
            en: 'An empiricist says of that area: experience is the *only* source of knowledge or concepts; and rejects the innate knowledge and innate concept theses. The two views conflict only when applied to the same subject area.',
          },
          cite: ['sep-re'],
        },
        { type: 'diagram', name: 'reason-experience', caption: { az: 'İki yanaşma və Yumun bölgüsü (SEP “Rationalism vs. Empiricism” əsasında).', en: 'Two approaches and Hume’s division (based on SEP “Rationalism vs. Empiricism”).' }, cite: ['sep-re'] },
        {
          type: 'note',
          tone: 'caution',
          title: { az: 'Geniş yayılmış iki yanlış təsəvvür', en: 'Two common misconceptions' },
          text: {
            az: 'Rasionalistlər təcrübəni tamamilə rədd etmir: Dekartın *cogito*su belə, düşüncənin özünün refleksiv dərkinə söykənir. Empiristlər də hər cür *a priori* biliyi inkar etmir: əksəriyyəti intuisiya/deduksiyanı öz anlayışlarımız arasındakı münasibətlərlə məhdudlaşdıraraq qəbul edir — Yumun “ideyalar arası münasibətlər”i kimi.',
            en: 'Rationalists do not reject experience altogether: even Descartes’ *cogito* rests on reflective awareness of thought itself. Nor do empiricists deny all *a priori* knowledge: most accept intuition and deduction restricted to relations among our own concepts — like Hume’s “relations of ideas”.',
          },
          cite: ['sep-re'],
        },
      ],
    },
    {
      id: 'thinkers',
      title: { az: 'Dörd mütəfəkkir, dörd yanaşma', en: 'Four thinkers, four approaches' },
      blocks: [
        { type: 'h3', id: 'plato', title: { az: 'Platon: xatırlama və mağara', en: 'Plato: recollection and the cave' } },
        {
          type: 'p',
          text: {
            az: '*Menon* dialoqunda Platon “axtarış paradoksuna” (bilmədiyini necə axtarmaq olar?) cavab olaraq biliyin *xatırlama* olduğu təlimini təqdim edir; həndəsəni heç öyrənməmiş qul ilə söhbət bu təlimi illüstrasiya edir. SEP qeyd edir ki, bu mövqenin bu gün dəstəkçisi azdır.',
            en: 'In the *Meno* Plato answers the “paradox of inquiry” (how can you look for what you don’t know?) with the doctrine that knowledge is *recollection*; a conversation with an untaught slave about geometry illustrates it. The SEP notes that contemporary support for this view is scarce.',
          },
          cite: ['sep-re'],
        },
        {
          type: 'p',
          text: {
            az: '*Dövlət*in VII kitabındakı mağara alleqoriyası — yalnız divardakı kölgələri görən məhbuslar — hiss təcrübəsi ilə əsl gerçəklik arasındakı fərqi təsvir edir (bu tətbiqdə “Platonun mağarası” düşüncə təcrübəsi kimi də var).',
            en: 'The allegory of the cave in Book VII of the *Republic* — prisoners who see only shadows on a wall — pictures the gap between sense experience and true reality (it also appears in this app as the “Plato’s cave” thought experiment).',
          },
          cite: ['republic'],
        },
        { type: 'h3', id: 'avicenna', title: { az: 'İbn Sina: hisslər və fəal ağıl', en: 'Ibn Sina: the senses and the active intellect' } },
        {
          type: 'p',
          text: {
            az: 'İbn Sina (təq. 970 — 1037) biliyin əldə edilməsini sillogizmdə “orta termini tapmaq” kimi izah edirdi. İnsan ağlı intelliqibilləri fəal ağıldan (*əl-əql əl-fəal*) alır — o bunu “əlaqə” (*ittisal*) adlandırırdı. Amma SEP vurğulayır: insan ağlı hisslərdən asılıdır; yalnız səmavi ağıllar birbaşa bilir. Ona görə də onun epistemologiyasını sadəcə “rasionalist” adlandırmaq çətindir — SEP-in müvafiq bölməsi “Məntiq və empirizm” adlanır.',
            en: 'Ibn Sina (c. 970 — 1037) explained gaining knowledge as “hitting upon the middle term” in a syllogism. Human intellects receive intelligibles from the active intellect (*al-ʿaql al-faʿʿāl*) — which he called “contact” (*ittiṣāl*). But the SEP stresses that the human intellect depends on the senses; only celestial intellects know directly. So his epistemology is hard to call simply “rationalist” — the SEP’s section on it is titled “Logic and Empiricism”.',
          },
          cite: ['sep-avicenna'],
        },
        { type: 'h3', id: 'descartes', title: { az: 'Dekart: şübhə metodu', en: 'Descartes: the method of doubt' } },
        {
          type: 'p',
          text: {
            az: '*Birinci fəlsəfə haqqında düşüncələr* (1641) bütün şübhəli inancları “sökərək” bilik üçün möhkəm təməl axtarır. Yuxu şübhəsi və “bədxah dahi” (*mauvais génie*) fərziyyəsi idrakımızın özünün qüsurlu ola bilməsi sualını qoyur. İkinci Düşüncədə “mən varam, mövcudam” onu düşündüyüm hər an zəruri doğru kimi çıxış edir. SEP qeyd edir ki, məşhur “Düşünürəm, deməli, varam” ifadəsi *Düşüncələr*də hərfi şəkildə keçmir.',
            en: 'The *Meditations on First Philosophy* (1641) “demolish” all doubtful beliefs to find a firm foundation for knowledge. The dreaming doubt and the “evil genius” (*mauvais génie*) hypothesis ask whether our very cognitive nature might be flawed. In the Second Meditation, “I am, I exist” is necessarily true whenever I think it. The SEP notes that the canonical phrase “I think, therefore I am” does not appear verbatim in the *Meditations*.',
          },
          cite: ['sep-desc'],
        },
        {
          type: 'p',
          text: {
            az: 'Sonra Dekart aydın və fərqli qavrayış qaydasını Tanrının aldadıcı olmadığına söykənərək əsaslandırır. Tənqidçilər burada “Kartezian dairə”ni görür: qaydanı sübut etmək üçün qaydanın özündən istifadə edilirmi?',
            en: 'Descartes then grounds his rule of clear and distinct perception on God’s not being a deceiver. Critics see a “Cartesian circle” here: is the rule itself used to prove the rule?',
          },
          cite: ['sep-desc'],
        },
        { type: 'h3', id: 'hume', title: { az: 'Yum: ideyalar və faktlar', en: 'Hume: ideas and facts' } },
        {
          type: 'p',
          text: {
            az: 'Yum ağlın obyektlərini iki yerə bölür: *ideyalar arası münasibətlər* (həndəsə, cəbr, hesab — yalnız düşüncə ilə bilinir) və *fakt məsələləri* (təcrübə ilə bilinir; əksi həmişə mümkündür). Səbəbi zərurət isə bilinmir, ağlın vərdişi ilə fərz edilir.',
            en: 'Hume divides the objects of reason in two: *relations of ideas* (geometry, algebra, arithmetic — knowable by thought alone) and *matters of fact* (known by experience; their contrary is always possible). Causal necessity is not known but presupposed through a habit of the mind.',
          },
          cite: ['sep-re', 'enquiry'],
        },
        {
          type: 'figure',
          src: 'photos/schools/empiricism-sm.webp',
          alt: { az: 'Mikroskop, prizma, açıq kitab və təbiət nümunələri olan iş masası', en: 'A study desk with a microscope, a prism, an open book and natural-history specimens' },
          caption: { az: 'Müşahidə və təcrübə — empirizmin təsvirinə illüstrasiya.', en: 'Observation and experiment — an illustration for empiricism.' },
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
              term: 'a priori / a posteriori',
              name: { az: 'Təcrübədən əvvəl / sonra', en: 'Prior to / after experience' },
              definition: { az: '*A priori* bilik təcrübədən asılı olmayaraq əsaslandırılır; *a posteriori* bilik təcrübəyə söykənir. SEP-ə görə bu terminlər Kantdan bəri geniş işlənir.', en: '*A priori* knowledge is justified independently of experience; *a posteriori* knowledge depends on it. The SEP notes that the terms have been in common use since Kant.' },
              plain: { az: '“7 + 5 = 12”ni bilmək üçün çölə çıxmağa ehtiyac yoxdur; yağış yağdığını bilmək üçün isə var.', en: 'You don’t need to look outside to know 7 + 5 = 12; you do to know it is raining.' },
              example: { az: '“Bütün subaylar evli deyil” — a priori; “Bakıda bu gün külək var” — a posteriori.', en: '“All bachelors are unmarried” — a priori; “It is windy in Baku today” — a posteriori.' },
              role: { az: 'Rasionalizm–empirizm mübahisəsinin əsas aləti.', en: 'The main tool of the rationalism–empiricism debate.' },
              cite: ['sep-re'],
            },
            {
              term: 'innate ideas',
              name: { az: 'Fitri ideyalar', en: 'Innate ideas' },
              definition: { az: 'Təcrübədən deyil, ağıllı təbiətimizdən gələn anlayışlar və ya biliklər.', en: 'Concepts or knowledge that come from our rational nature rather than from experience.' },
              plain: { az: 'Doğulanda “yazılı” gəldiyimiz bəzi şeylər varmı?', en: 'Do we come into the world with some things already “written in”?' },
              example: { az: 'Platonun *Menon*undakı qul həndəsəni “xatırlayır”.', en: 'The slave in Plato’s *Meno* “recollects” geometry.' },
              role: { az: 'Rasionalistlər qəbul edir, empiristlər rədd edir; Lokk fitri bilik və anlayışları rədd etsə də, Tanrı, riyaziyyat və əxlaq üçün intuisiya və deduksiyanı qəbul edirdi.', en: 'Rationalists accept them, empiricists reject them; Locke rejected innate knowledge and concepts yet accepted intuition and deduction for God, mathematics and morality.' },
              cite: ['sep-re'],
            },
            {
              term: 'cogito',
              name: { az: 'Koqito', en: 'The cogito' },
              definition: { az: 'Düşündüyüm müddətdə mövcud olduğuma şübhə edə bilməməyim.', en: 'That I cannot doubt that I exist while I am thinking.' },
              plain: { az: 'Hər şeyə şübhə etsəm belə, şübhə edən mənəm.', en: 'Even if I doubt everything, I am the one doubting.' },
              example: { az: 'Bədxah dahi məni hər şeydə aldatsa belə, aldadılan biri olmalıdır.', en: 'Even if an evil genius deceives me about everything, someone must be deceived.' },
              role: { az: 'Dekart üçün ilk möhkəm nöqtə; intuisiya, yoxsa nəticə olması mübahisəlidir.', en: 'Descartes’ first firm point; whether it is an intuition or an inference is disputed.' },
              cite: ['sep-desc'],
            },
          ],
        },
      ],
    },
    {
      id: 'example',
      title: { az: 'Gündəlik həyatdan nümunə', en: 'An everyday example' },
      blocks: [
        {
          type: 'example',
          title: { az: 'Sosial şəbəkədə görülən video', en: 'A video seen online' },
          text: {
            az: 'Telefonunda bir şəhərdə daşqın olduğunu göstərən video görürsən. Bu fakt məsələsidir: yalnız təcrübə (etibarlı mənbələr, müşahidə) ilə təsdiqlənə bilər, və video saxta ola bilər — Dekartın “aldadıcı” fərziyyəsinin müasir variantı. Amma “əgər video saxtadırsa, ondan daşqın haqqında nəticə çıxarmaq olmaz” mühakiməsi məntiqi münasibətdir və təcrübə tələb etmir.',
            en: 'You see a video on your phone showing a flood in a city. This is a matter of fact: only experience (reliable sources, observation) can confirm it, and the video may be fake — a modern version of Descartes’ “deceiver”. But “if the video is fake, you can’t infer the flood from it” is a logical relation and needs no experience.',
          },
        },
      ],
    },
    {
      id: 'critique',
      title: { az: 'Mübahisələr', en: 'Debates' },
      blocks: [
        {
          type: 'debate',
          items: [
            {
              title: { az: 'Kartezian dairə', en: 'The Cartesian circle' },
              objection: { az: 'Dekart aydın və fərqli qavrayışların doğru olduğunu Tanrının varlığı ilə sübut edir, Tanrının varlığını isə aydın və fərqli qavrayışlarla.', en: 'Descartes proves that clear and distinct perceptions are true by God’s existence, and God’s existence by clear and distinct perceptions.' },
              cite: ['sep-desc'],
            },
            {
              title: { az: 'Səbəbiyyət bilinə bilərmi?', en: 'Can causation be known?' },
              objection: { az: 'Yuma görə səbəb-nəticə zərurətini nə ağıl, nə də təcrübə bizə verir — onu vərdiş fərz edir.', en: 'For Hume, neither reason nor experience gives us causal necessity — habit presupposes it.' },
              reply: { az: 'Bu nəticə sonrakı fəlsəfədə (xüsusən Kantda) böyük reaksiya doğurdu; SEP-in rasionalizm/empirizm məqaləsi Kantı əsasən *a priori* terminini işlədən kimi qeyd edir.', en: 'This conclusion provoked a major response in later philosophy (notably Kant); the SEP rationalism/empiricism entry mentions Kant mainly for the term *a priori*.' },
              cite: ['sep-re'],
            },
            {
              title: { az: 'Xatırlama təlimi', en: 'The doctrine of recollection' },
              objection: { az: 'Biliyin əvvəlki həyatdan “xatırlanması” iddiası bu gün az dəstək görür.', en: 'The claim that knowledge is “recollected” from a former life finds little support today.' },
              cite: ['sep-re'],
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
            { id: 'plato', note: { az: '*Menon* (xatırlama), *Dövlət* (mağara alleqoriyası).', en: '*Meno* (recollection), *Republic* (the allegory of the cave).' }, cite: ['sep-re', 'republic'] },
            { id: 'avicenna', note: { az: 'Afşana (Buxara yaxınlığı) — Həmədan; *əş-Şifa*, *ən-Nəcat*, *əl-İşarat vət-Tənbihat*. Bilik, sillogizm və fəal ağıl.', en: 'Afshana (near Bukhara) — Hamadan; *al-Shifāʾ*, *al-Najāt*, *al-Ishārāt wa-l-tanbīhāt*. Knowledge, syllogism and the active intellect.' }, cite: ['sep-avicenna'] },
            { id: 'descartes', note: { az: '*Düşüncələr* (1641): şübhə metodu, koqito, aydın və fərqli qavrayış.', en: '*Meditations* (1641): the method of doubt, the cogito, clear and distinct perception.' }, cite: ['sep-desc'] },
            { id: 'hume', note: { az: '*İnsan idrakına dair araşdırma* (1748): ideyalar arası münasibətlər və fakt məsələləri, səbəbiyyət və vərdiş.', en: '*An Enquiry Concerning Human Understanding* (1748): relations of ideas and matters of fact, causation and habit.' }, cite: ['sep-re', 'enquiry'] },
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
            az: 'Biliyin mənbəyi sualına verilən cavablar “ya ağıl, ya təcrübə” qədər sadə deyil. Rasionalistlər də təcrübədən, empiristlər də məntiqdən istifadə edir; fərq hansı sahədə hansının son söz sahibi olmasındadır. Bu mübahisəni anlamaq gündəlik həyatda məlumata necə inandığımızı düşünmək üçün də faydalıdır.',
            en: 'The answers to “where does knowledge come from?” are not as simple as “reason or experience”. Rationalists use experience and empiricists use logic; the difference is which has the last word in which area. Understanding the debate also helps us think about how we trust information in everyday life.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* Riyazi bilik dünyanın özü haqqında bir şey deyirmi, yoxsa yalnız anlayışlarımız haqqında?', en: '*A question to think about:* Does mathematical knowledge tell us something about the world itself, or only about our concepts?' } },
      ],
    },
  ],
  sources: [
    { id: 'republic', kind: 'primary', author: 'Plato', title: 'The Republic', container: 'Project Gutenberg, eBook #1497', url: 'https://www.gutenberg.org/ebooks/1497', note: { az: 'Tərcüməçi: Benjamin Jowett; mağara VII kitabdadır.', en: 'Translated by Benjamin Jowett; the cave is in Book VII.' }, accessed: A },
    { id: 'enquiry', kind: 'primary', author: 'David Hume', title: 'An Enquiry Concerning Human Understanding', container: 'Project Gutenberg, eBook #9662', date: '1748; ed. L. A. Selby-Bigge', url: 'https://www.gutenberg.org/ebooks/9662', accessed: A },
    { id: 'sep-re', kind: 'secondary', author: 'Peter Markie and M. Folescu', title: 'Rationalism vs. Empiricism', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 19 August 2004; substantive revision 2 September 2021', url: 'https://plato.stanford.edu/entries/rationalism-empiricism/', accessed: A },
    { id: 'sep-desc', kind: 'secondary', author: 'Lex Newman', title: 'Descartes’ Epistemology', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 3 December 1997; substantive revision 27 November 2023', url: 'https://plato.stanford.edu/entries/descartes-epistemology/', accessed: A },
    { id: 'sep-avicenna', kind: 'secondary', author: 'Dimitri Gutas', title: 'Ibn Sina [Avicenna]', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 15 September 2016; substantive revision 31 October 2025', url: 'https://plato.stanford.edu/entries/ibn-sina/', accessed: A },
  ],
  gaps: {
    az: 'Platonun mağara alleqoriyasının yeri (VII kitab) ilkin mətnə istinadən verilib; alleqoriyanın şərhi üzrə ayrıca ikinci dərəcəli mənbə bu versiyada istifadə olunmayıb.',
    en: 'The location of Plato’s allegory of the cave (Book VII) is given by reference to the primary text; no separate secondary source on interpreting the allegory was used in this version.',
  },
}
