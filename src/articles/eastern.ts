import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'eastern',
  lead: {
    az: 'Bir məktəb deyil, regional ənənə: ərəb və fars dillərində yazan, yunan fəlsəfəsini şərh edib inkişaf etdirən mütəfəkkirlər. Bu tətbiqdə Fərabi, İbn Sina, Bəhmənyar, Tusi və Nizami ilə təmsil olunur.',
    en: 'Not a school but a regional tradition: thinkers writing in Arabic and Persian who commented on and developed Greek philosophy. In this app it is represented by al-Farabi, Ibn Sina, Bahmanyar, al-Tusi and Nizami.',
  },
  tags: ['necessary', 'kalam'],
  sections: [
    {
      id: 'what',
      title: { az: 'Bu ənənə nədir?', en: 'What is this tradition?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Tətbiqdəki qeyd onu “Yunan fəlsəfəsini qoruyan, inkişaf etdirən və Avropaya ötürən böyük ənənə” kimi təqdim edir. Bu səhifə həmin ümumi təsviri mənbələrlə dəqiqləşdirir: kim, harada, hansı əsərlərlə və hansı ideyalarla. Bu, vahid doktrinası olan məktəb deyil; mütəfəkkirlər arasında ciddi fikir ayrılıqları da var idi.',
            en: 'The app’s record presents it as “a great tradition that preserved, developed and passed Greek philosophy on to Europe”. This page makes that general picture precise with sources: who, where, with which works and which ideas. It is not a school with one doctrine; there were serious disagreements among these thinkers.',
          },
        },
        {
          type: 'note',
          tone: 'caution',
          title: { az: '“Azərbaycan mütəfəkkirləri” haqqında', en: 'On “Azerbaijani thinkers”' },
          text: {
            az: 'Bu qrupdakı adların coğrafi və mədəni bağlılığı fərqlidir. Məsələn, Bəhmənyarın nisbəsi “Azərbaycani”dir, Nizami Gəncəvi Gəncədən olan şairdir; İbn Sina isə Buxara yaxınlığında doğulub, Tusi Tusda. Tətbiq onları region ənənəsi kimi birləşdirir; bu, hər birinin eyni “milli məktəb”ə aid olduğu iddiası deyil.',
            en: 'The names in this group have different geographical and cultural ties. Bahmanyar’s nisba is “Azerbaijani”, Nizami Ganjavi is a poet from Ganja, while Ibn Sina was born near Bukhara and al-Tusi in Tus. The app groups them as a regional tradition; this is not a claim that they all belong to one “national school”.',
          },
          cite: ['iranica-bahmanyar', 'sep-avicenna', 'iep-tusi'],
        },
      ],
    },
    {
      id: 'history',
      title: { az: 'Tarixi xətt', en: 'A historical line' },
      blocks: [
        {
          type: 'timeline',
          items: [
            { when: { az: 't. 870 — 950/951', en: 'c. 870 — 950/951' }, what: { az: 'Fərabi: Fərab — Bağdad — Dəməşq. “İkinci müəllim”; Aristotelin bir çox əsərinə şərhlər, *Elmlərin sayılması*, *Fəzilətli şəhər*.', en: 'Al-Farabi: Farab — Baghdad — Damascus. The “second master”; commentaries on many of Aristotle’s works, *Enumeration of the Sciences*, *The Virtuous City*.' }, cite: ['sep-farabi'] },
            { when: { az: 't. 970 — 1037', en: 'c. 970 — 1037' }, what: { az: 'İbn Sina: Afşana (Buxara yaxınlığı) — İsfahan — Həmədan. *əş-Şifa*, *ən-Nəcat*, *əl-İşarat vət-Tənbihat*, *Tibb qanunu*.', en: 'Ibn Sina: Afshana (near Bukhara) — Isfahan — Hamadan. *al-Shifāʾ*, *al-Najāt*, *al-Ishārāt wa-l-tanbīhāt*, *The Canon of Medicine*.' }, cite: ['sep-avicenna'] },
            { when: { az: 'öl. 458/1066', en: 'd. 458/1066' }, what: { az: 'Bəhmənyar: İbn Sinanın Həmədan və İsfahandakı tələbəsi; *Kitab ət-Təhsil*.', en: 'Bahmanyar: Ibn Sina’s student in Hamadan and Isfahan; *Kitab al-Tahsil*.' }, cite: ['iranica-bahmanyar'] },
            { when: { az: '1055/56 — 1111', en: '1055/56 — 1111' }, what: { az: 'Qəzali: *Filosofların təhafütü* — İbn Sinanın üç təlimini kəskin tənqid edir.', en: 'Al-Ghazali: *The Incoherence of the Philosophers* — sharply criticises three of Ibn Sina’s teachings.' }, cite: ['sep-ghazali'] },
            { when: { az: 'XII əsrdən', en: 'From the 12th c.' }, what: { az: 'İbn Sinanın əsərlərinin latın tərcümələri orta əsr və İntibah mütəfəkkirlərini formalaşdırır.', en: 'Latin translations of Ibn Sina shape medieval and Renaissance thinkers.' }, cite: ['sep-avicenna'] },
            { when: { az: '1141 — 1209', en: '1141 — 1209' }, what: { az: 'Nizami Gəncəvi; *Xəmsə*nin beş poeması (t. 1166–1197).', en: 'Nizami Ganjavi; the five poems of the *Khamsa* (c. 1166–1197).' }, cite: ['iranica-khamsa'] },
            { when: { az: '1201 — 1274', en: '1201 — 1274' }, what: { az: 'Nəsirəddin Tusi: Tus — Ələmut — Marağa — Bağdad. İbn Sinanın *İşarat*ına şərh, *Əxlaqi-Nasiri*.', en: 'Nasir al-Din al-Tusi: Tus — Alamut — Maragha — Baghdad. Commentary on Ibn Sina’s *Ishārāt*, the *Akhlaq-i Nasiri*.' }, cite: ['iep-tusi'] },
          ],
        },
        { type: 'diagram', name: 'transmission', caption: { az: 'Bu səhifədə izah olunan əlaqələr; hər ox bir mənbədə təsdiqlənmiş münasibəti göstərir (şərh, tələbəlik, tərcümə).', en: 'The links explained on this page; each arrow shows a relation confirmed in a source (commentary, studentship, translation).' }, cite: ['sep-farabi', 'sep-avicenna', 'iranica-bahmanyar'] },
      ],
    },
    {
      id: 'system',
      title: { az: 'Əsas ideyalar', en: 'Key ideas' },
      blocks: [
        { type: 'h3', id: 'necessary', title: { az: 'Mahiyyət, varlıq və Zəruri Varlıq', en: 'Essence, existence and the Necessary Existent' } },
        {
          type: 'p',
          text: {
            az: 'İbn Sina əşyanın nə olduğunu (mahiyyətini) onun mövcud olmasından ayırır: bir şeyin nə olduğunu bilmək onun var olub-olmadığını demir, çünki o, özlüyündə yalnız mümkündür. Hər mövcud ya özlüyündə zəruridir, ya da özlüyündə mümkün, başqası vasitəsilə zəruridir. Mümkün varlığın səbəbə ehtiyacı var; səbəblər zənciri sonsuza qədər geri gedə bilmədiyi üçün o, səbəbsiz, sadə və yeganə Zəruri Varlıqda (*vacibül-vücud*) bitməlidir.',
            en: 'Ibn Sina separates what a thing is (its essence) from its existing: knowing what a thing is does not tell you whether it exists, since in itself it is only possible. Every existent is either necessary in itself, or possible in itself and necessary through another. A possible being needs a cause; since causes cannot regress to infinity, the chain must end in an uncaused, simple and unique Necessary Existent (*wājib al-wujūd*).',
          },
          cite: ['sep-avicenna-meta'],
        },
        {
          type: 'p',
          text: {
            az: 'SEP-in kosmoloji arqument məqaləsi İbn Sinanı “mümkünlükdən arqument”in müəllifi kimi göstərir; bu arqument sonra Akvinalı Foma tərəfindən mənimsənilib. Qəzali isə başlanğıcı olan hər şeyin səbəbə ehtiyacı olduğu və dünyanın zaman baxımından sonsuz ola bilməyəcəyi xəttini — sonralar *kəlam* arqumenti adlanan yanaşmanı — müdafiə edirdi.',
            en: 'The SEP entry on the cosmological argument credits Ibn Sina with developing the argument from contingency, later taken up by Aquinas. Al-Ghazali instead argued that whatever begins to exist needs a cause and that the world’s temporal series cannot be infinite — the line later called the *kalām* argument.',
          },
          cite: ['sep-cosmo'],
        },
        { type: 'h3', id: 'city', title: { az: 'Fəlsəfə, din və şəhər', en: 'Philosophy, religion and the city' } },
        {
          type: 'p',
          text: {
            az: 'Fərabi fəlsəfəni nümayişedici (*burhan*) danışıq, Quranı isə geniş xalqa müraciət edən ritorik və poetik danışıq kimi təsnif edirdi. Onun neoplatonik “emanasiya” təsvirinin həqiqi metafizik təlim, yoxsa siyasi baxışlarını dini hakimiyyətə qəbul etdirmək üçün ritorik vasitə olduğu alimlər arasında mübahisəlidir.',
            en: 'Al-Farabi classified philosophy as demonstrative (*burhān*) discourse and the Qur’an as rhetorical and poetic discourse addressed to ordinary people. Whether his Neoplatonic account of “emanation” is a real metaphysical doctrine or a rhetorical device to make his political views acceptable to religious authorities is debated among scholars.',
          },
          cite: ['sep-farabi'],
        },
        { type: 'h3', id: 'unity', title: { az: 'Elmlərin birliyi', en: 'The unity of the sciences' } },
        {
          type: 'p',
          text: {
            az: 'Bu mütəfəkkirlər fəlsəfəni geniş elm sistemi içində görürdülər. Fərabinin *Musiqi haqqında böyük kitabı* İslam ölkələrində orta əsrlərin ən mühüm musiqi traktatı sayılır; İbn Sinanın *Tibb qanunu* latın dilinə tərcümə olunaraq XVII əsrə qədər Avropa universitetlərində tibb təhsilinin əsası olub; Tusinin yüz altmışa yaxın əsəri astronomiyadan etikaya qədər bir çox sahəni əhatə edir.',
            en: 'These thinkers saw philosophy within a broad system of the sciences. Al-Farabi’s *Great Book of Music* is called the most important medieval musical treatise in Islamic lands; Ibn Sina’s *Canon of Medicine*, translated into Latin, was the basis of medical teaching in European universities until the 17th century; al-Tusi’s roughly 165 works range from astronomy to ethics.',
          },
          cite: ['sep-farabi', 'sep-avicenna', 'iep-tusi'],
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
              term: 'wājib al-wujūd',
              name: { az: 'Zəruri Varlıq', en: 'Necessary Existent' },
              definition: { az: 'Mövcudluğu öz mahiyyətindən irəli gələn, səbəbi olmayan, sadə və yeganə varlıq.', en: 'A being whose existence follows from itself, uncaused, simple and unique.' },
              plain: { az: 'Hər şeyin “niyə var?” sualının son cavabı.', en: 'The final answer to “why does anything exist?”.' },
              example: { az: 'Hər kitab rəfdə başqa kitaba söykənirsə, bütün rəfin dayanağı olan bir şey olmalıdır.', en: 'If every book on a shelf leans on another, something must hold up the whole row.' },
              role: { az: 'İbn Sina metafizikasının və Tanrı haqqında təliminin mərkəzi.', en: 'The centre of Ibn Sina’s metaphysics and teaching on God.' },
              glossary: 'necessary',
              cite: ['sep-avicenna-meta'],
            },
            {
              term: 'al-ʿaql al-faʿʿāl',
              name: { az: 'Fəal ağıl', en: 'Active intellect' },
              definition: { az: 'İnsan ağlına intelliqibilləri (ağılla dərk edilənləri) verən ağıl; İbn Sina insan ağlının onunla “əlaqə”sindən (*ittisal*) danışır, Fərabi isə onunla birləşməni son xoşbəxtlik sayır.', en: 'The intellect that gives the human mind its intelligibles; Ibn Sina speaks of the human mind’s “contact” (*ittiṣāl*) with it, and al-Farabi treats conjunction with it as ultimate happiness.' },
              plain: { az: 'Anlayışın “işığı” haradan gəlir sualına cavab.', en: 'An answer to the question where the “light” of understanding comes from.' },
              example: { az: 'Riyazi teoremi “birdən anlamaq” — bu ənənə bunu ağıl ilə fəal ağıl arasında əlaqə kimi izah edirdi.', en: 'Suddenly “seeing” a mathematical proof — this tradition explained it as contact between the mind and the active intellect.' },
              role: { az: 'Bilik nəzəriyyəsini kosmologiya və xoşbəxtlik təlimi ilə birləşdirir.', en: 'Joins the theory of knowledge to cosmology and the teaching on happiness.' },
              cite: ['sep-avicenna', 'sep-farabi'],
            },
            {
              term: 'kalām',
              name: { az: 'Kəlam arqumenti', en: 'The kalām argument' },
              definition: { az: 'Başlanğıcı olan hər şeyin səbəbi var; dünyanın başlanğıcı var; deməli, dünyanın səbəbi var.', en: 'Whatever begins to exist has a cause; the world began to exist; so the world has a cause.' },
              plain: { az: 'Kainat həmişə var olmayıbsa, onu nə başladıb?', en: 'If the universe has not always existed, what started it?' },
              example: { az: 'Qəzali dünyanın zaman baxımından sonsuz keçmişinin mümkün olmadığını müdafiə edirdi.', en: 'Al-Ghazali argued that the world could not have an infinite past.' },
              role: { az: 'İbn Sinanın “dünya əzəlidir” mövqeyinə qarşı çıxış.', en: 'A position against Ibn Sina’s view that the world has no beginning.' },
              glossary: 'kalam',
              cite: ['sep-cosmo', 'sep-ghazali'],
            },
          ],
        },
      ],
    },
    {
      id: 'people',
      title: { az: 'Əsas mütəfəkkirlər', en: 'Key thinkers' },
      blocks: [
        {
          type: 'people',
          items: [
            { id: 'farabi', note: { az: '“İkinci müəllim”. Məntiq, dil, metafizika, siyasət; Aristotelin *Kateqoriyalar*, *Birinci analitika*, *Ritorika*, *Poetika* əsərlərinə şərhlər.', en: 'The “second master”. Logic, language, metaphysics, politics; commentaries on Aristotle’s *Categories*, *Prior Analytics*, *Rhetoric*, *Poetics*.' }, cite: ['sep-farabi'] },
            { id: 'avicenna', note: { az: 'Aristoteli “birinci müəllim” adlandırırdı. Mahiyyət–varlıq fərqi, Zəruri Varlıq, ağıl nəzəriyyəsi; sistemi İslam intellektual həyatında dominant oldu.', en: 'Called Aristotle “the First Teacher”. The essence–existence distinction, the Necessary Existent, theory of intellect; his system came to dominate Islamic intellectual life.' }, cite: ['sep-avicenna', 'sep-avicenna-meta'] },
            { id: 'bahmanyar', note: { az: 'Əslən zərdüşti, sonra İslamı qəbul edib; nisbəsi Azərbaycani. İbn Sinanın suallarına cavabları *əl-Mübahisat*da toplanıb; *Kitab ət-Təhsil* müəllimin məntiq, fizika və metafizikasının xülasəsidir. Iranica onun təsirini məhdud sayır.', en: 'Originally Zoroastrian, later converted to Islam; his nisba is Āḏarbāyjānī (Azerbaijani). Ibn Sina’s answers to his questions are collected in the *Mubāḥathāt*; the *Kitab al-Tahsil* summarises his teacher’s logic, physics and metaphysics. Iranica judges his influence limited.' }, cite: ['iranica-bahmanyar'] },
            { id: 'tusi', note: { az: 'XIII əsrin İslam ölkələrində ən məşhur alimi (IEP). İbn Sinanın *İşarat*ına təxminən 20 il ərzində yazılmış şərh; *Əxlaqi-Nasiri*; astronomiya əsərləri.', en: 'The most celebrated scholar of the 13th century in Islamic lands (IEP). A commentary on Ibn Sina’s *Ishārāt* written over almost 20 years; the *Akhlaq-i Nasiri*; works on astronomy.' }, cite: ['iep-tusi'] },
            { id: 'nizami', note: { az: 'Şair. *Xəmsə*: *Məxzənül-əsrar* (didaktik poema), *Xosrov və Şirin*, *Leyli və Məcnun*, *İskəndərnamə* (didaktik müşahidələrlə zəngin epos), *Yeddi gözəl*. Filosof-traktat müəllifi deyil; tətbiqdəki yeri əxlaqi-didaktik şeirinə görədir.', en: 'Poet. The *Khamsa*: *Makhzan al-asrar* (a didactic poem), *Khosrow and Shirin*, *Leyli and Majnun*, *Eskandar-nama* (an epic interlaced with didactic observations), *Haft paykar*. Not a writer of philosophical treatises; he appears here for his ethical-didactic poetry.' }, cite: ['iranica-khamsa'] },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: { az: 'Daxili mübahisələr', en: 'Debates within the tradition' },
      blocks: [
        {
          type: 'debate',
          items: [
            {
              title: { az: 'Qəzalinin üç ittihamı', en: 'Al-Ghazali’s three charges' },
              objection: { az: 'Qəzali İbn Sina fəlsəfəsindən üç təlimi həm yanlış, həm də dini baxımdan təhlükəli sayırdı: dünyanın başlanğıcının olmaması; Tanrının yalnız ümumiləri bilməsi; ruhların ölümdən sonra bədənə qayıtmaması.', en: 'Al-Ghazali judged three teachings of Ibn Sina’s philosophy both wrong and religiously dangerous: that the world has no beginning; that God knows only universals; that souls do not return to bodies after death.' },
              reply: { az: 'Amma Qəzali fəlsəfəni bütövlükdə rədd etmirdi: nümayişi (*burhan*) və Aristotel məntiqini qəbul edirdi, İbn Sina kosmologiyasının böyük hissəsini saxlayırdı; onun məntiq əsəri latın dilində Avropada geniş oxunub.', en: 'Yet al-Ghazali did not reject philosophy wholesale: he accepted demonstration (*burhān*) and Aristotelian logic and kept much of Avicennan cosmology; his logic was widely read in Latin in Europe.' },
              cite: ['sep-ghazali'],
            },
            {
              title: { az: 'Səbəbiyyət zəruridirmi?', en: 'Is causation necessary?' },
              objection: { az: 'Qəzali səbəb-nəticə əlaqələrinin zəruriliyini rədd edirdi; okkazionalizmi və ikinci dərəcəli səbəbiyyəti mümkün izahlar kimi nəzərdən keçirirdi. SEP-ə görə onun bu barədə son mövqeyi qətiləşməyib.', en: 'Al-Ghazali rejected the necessity of causal connections, considering occasionalism and secondary causality as possible explanations. According to the SEP his final position remained undecided.' },
              cite: ['sep-ghazali'],
            },
          ],
        },
      ],
    },
    {
      id: 'influence',
      title: { az: 'Sonrakı təsir', en: 'Later influence' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'İbn Sinanın sistemi İslam intellektual həyatında dominant oldu və qəbuldan təkzibə qədər müxtəlif reaksiyalar doğurdu; Maymonid və Bar-Hebrey onun fikirlərinin çoxunu qəbul etdi. XII əsrdən latın tərcümələri ilə Avropada orta əsr və İntibah fəlsəfəsini formalaşdırdı; *İlahiyyat*ın Toledo latın versiyası sayəsində Akvinalı Foma da daxil olmaqla latın filosofları onunla tanış oldu. Tusinin *İşarat* şərhi isə ənənəvi olaraq əsərin özü ilə birlikdə oxunub.',
            en: 'Ibn Sina’s system came to dominate Islamic intellectual life and drew reactions from acceptance to refutation; Maimonides and Barhebraeus accepted much of it. From the 12th century Latin translations shaped medieval and Renaissance philosophy in Europe; through the Toledo Latin version of the *Ilāhiyyāt*, Latin philosophers including Thomas Aquinas came to know him. Al-Tusi’s commentary on the *Ishārāt* was traditionally read together with the work itself.',
          },
          cite: ['sep-avicenna', 'sep-avicenna-meta'],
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
            az: 'Bu ənənəni sadəcə “yunan fəlsəfəsini qoruyub ötürən” adlandırmaq onun haqqını vermir: Fərabi Platonun siyasi fəlsəfəsini yenidən qurdu, İbn Sina mahiyyət–varlıq fərqi və Zəruri Varlıq təlimi ilə öz metafizikasını yaratdı, Qəzali isə filosoflarla ciddi mübahisəyə girdi. Ötürmə də, yaradıcılıq da, mübahisə də bu tarixin hissəsidir.',
            en: 'Calling this tradition merely the “preserver and transmitter of Greek philosophy” does not do it justice: al-Farabi rebuilt Plato’s political philosophy, Ibn Sina created his own metaphysics with the essence–existence distinction and the Necessary Existent, and al-Ghazali engaged the philosophers in serious dispute. Transmission, creation and debate are all part of this history.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* Bir şeyin nə olduğunu bilmək onun mövcud olduğunu bilmək üçün kifayət deyilsə, mövcudluq nədir?', en: '*A question to think about:* If knowing what a thing is doesn’t tell us that it exists, what is existence?' } },
      ],
    },
  ],
  sources: [
    { id: 'sep-avicenna', kind: 'secondary', author: 'Dimitri Gutas', title: 'Ibn Sina [Avicenna]', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 15 September 2016; substantive revision 31 October 2025', url: 'https://plato.stanford.edu/entries/ibn-sina/', accessed: A },
    { id: 'sep-avicenna-meta', kind: 'secondary', author: 'Olga Lizzini', title: 'Ibn Sina’s Metaphysics', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 2 December 2015; substantive revision 9 June 2026', url: 'https://plato.stanford.edu/entries/ibn-sina-metaphysics/', accessed: A },
    { id: 'sep-farabi', kind: 'secondary', author: 'Thérèse-Anne Druart', title: 'al-Farabi', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 15 July 2016; substantive revision 14 May 2024', url: 'https://plato.stanford.edu/entries/al-farabi/', accessed: A },
    { id: 'sep-ghazali', kind: 'secondary', author: 'Frank Griffel', title: 'al-Ghazali', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 14 August 2007; substantive revision 15 January 2026', url: 'https://plato.stanford.edu/entries/al-ghazali/', accessed: A },
    { id: 'sep-cosmo', kind: 'secondary', author: 'Bruce Reichenbach', title: 'Cosmological Argument', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 13 July 2004; substantive revision 1 July 2026', url: 'https://plato.stanford.edu/entries/cosmological-argument/', accessed: A },
    { id: 'iep-tusi', kind: 'secondary', author: 'S. J. Badakhchani', title: 'Nasir al-Din Tusi (1201—1274)', container: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/tusi/', accessed: A },
    { id: 'iranica-bahmanyar', kind: 'secondary', author: 'Hans Daiber', title: 'Bahmanyār, Kīā', container: 'Encyclopaedia Iranica', date: 'Published 15 December 1988', url: 'https://www.iranicaonline.org/?p=6531', accessed: A },
    { id: 'iranica-khamsa', kind: 'secondary', author: 'Domenico Parrello', title: 'Ḵamsa of Neẓāmi', container: 'Encyclopaedia Iranica', date: 'Originally published 1 January 2000; last updated 10 November 2010', url: 'https://iranicaonline.org/articles/kamsa-of-nezami', accessed: A },
  ],
  gaps: {
    az: 'Bu versiyada ilkin mənbələrin (ərəb və fars mətnlərinin) etibarlı açıq onlayn nəşrlərinə keçid verilməyib. Nizaminin əsərlərinin fəlsəfi məzmunu üzrə ayrıca elmi mənbə istifadə olunmayıb; ona görə də bu səhifə Nizami haqqında yalnız *Xəmsə*nin quruluşunu və didaktik xarakterini qeyd edir. Tusi astronomiyası (Marağa rəsədxanası və s.) istifadə olunan IEP məqaləsində təsvir olunmadığı üçün burada işlənməyib.',
    en: 'This version gives no links to reliable open online editions of the primary (Arabic and Persian) texts. No separate scholarly source on the philosophical content of Nizami’s works was used, so this page notes only the structure and didactic character of the *Khamsa*. Al-Tusi’s astronomy (the Maragha observatory etc.) is not covered because the IEP entry used does not describe it.',
  },
}
