import { ACCESSED, T } from './text'
import type { Profile } from './types'

export const profile: Profile = {
  id: 'avicenna',
  intro: T(
    'İslam dünyasının ən nüfuzlu filosofu və həkimi. Aristotel fəlsəfəsini yenidən quraraq varlıq, zərurət və ruh haqqında orijinal nəzəriyyələr yaratdı; “Şəfa” fəlsəfi ensiklopediyası və “Tibb qanunu” əsrlər boyu Şərqdə və Qərbdə tədris olundu.',
    'The most influential philosopher and physician of the Islamic world. Rebuilding Aristotle’s philosophy, he created original theories of existence, necessity and the soul; his philosophical summa *The Cure* and his *Canon of Medicine* were taught for centuries in East and West.',
  ),
  tradition: T('İslam fəlsəfəsi (fəlsəfə) · metafizika, psixologiya, tibb', 'Islamic philosophy (falsafa) · metaphysics, psychology, medicine'),
  overview: [
    {
      type: 'p',
      text: T(
        'Əbu Əli Hüseyn ibn Abdullah ibn Sina (Latın dünyasında Avicenna) Buxara yaxınlığında doğulub və 1037-ci ildə Həmədanda vəfat edib. O, Samani, sonra müxtəlif yerli sülalələrin saraylarında həkim, idarəçi və vəzir kimi çalışıb; eyni zamanda fəlsəfə, məntiq, təbiət elmləri və tibb üzrə yüzlərlə əsər yazıb.',
        'Abu Ali al-Husayn ibn Abd Allah ibn Sina (Avicenna in the Latin world) was born near Bukhara and died in Hamadan in 1037. He served as physician, administrator and vizier at the Samanid court and later at the courts of various local dynasties, while writing on philosophy, logic, natural science and medicine.',
      ),
      cite: ['sep', 'iep'],
    },
    {
      type: 'p',
      text: T(
        'İbn Sina Aristotel ənənəsini sadəcə şərh etmir, onu yenidən qurur. Onun ən təsirli ideyaları: bir şeyin mahiyyəti (nə olduğu) ilə varlığı (mövcud olması) arasındakı fərq; mövcud olmaq üçün başqa səbəbə ehtiyacı olmayan “Zəruri Varlıq” (Allah) arqumenti; və “havada asılı insan” düşüncə təcrübəsi ilə ruhun bədəndən asılı olmayan özünüdərki.',
        'Avicenna does not simply comment on the Aristotelian tradition; he rebuilds it. His most influential ideas: the distinction between a thing’s essence (what it is) and its existence (that it is); the argument for a “Necessary Existent” (God) that needs no other cause to exist; and the “flying man” thought experiment for the soul’s self-awareness independent of the body.',
      ),
      cite: ['iep'],
    },
    {
      type: 'note',
      tone: 'context',
      title: T('Tarixi əhəmiyyəti', 'Historical significance'),
      text: T(
        'XII əsrdən Latın dilinə tərcümələri orta əsr Avropa sxolastikasına, xüsusən [[p:aquinas|Tomas Akvinalının]] metafizikasına güclü təsir etdi. İslam dünyasında isə sonrakı fəlsəfə və ilahiyyat — ona qarşı çıxanlar da daxil — onun sistemi ilə müzakirə şəklində inkişaf etdi.',
        'From the 12th century his Latin translations strongly influenced medieval European scholasticism, especially [[p:aquinas|Thomas Aquinas’s]] metaphysics. In the Islamic world later philosophy and theology — including those who opposed him — developed in debate with his system.',
      ),
      cite: ['iep', 'sep'],
    },
  ],
  biography: [
    {
      type: 'p',
      text: T(
        'İbn Sinanın həyatı haqqında əsas mənbə onun özünün tələbəsi Əbu Übeyd əl-Cuzcaniyə söylədiyi tərcümeyi-haldır; onun ölümündən sonra Cuzcani bu mətni tamamlayıb.',
        'The main source for Avicenna’s life is the autobiography he dictated to his student Abu Ubayd al-Juzjani, who completed it after his death.',
      ),
      cite: ['sep', 'iep'],
    },
    {
      type: 'timeline',
      items: [
        {
          when: T('təx. 970-ci illər (bəlkə 980)', 'c. 970s (perhaps 980)'),
          what: T(
            'Buxara yaxınlığında, Əfşənədə doğulur. Doğum ili mübahisəlidir: SEP 970-ci illəri (ehtimal ki, 964), IEP təxminən 980-i göstərir.',
            'Born in Afshana near Bukhara. The year is disputed: the SEP gives the 970s (possibly 964), the IEP c. 980.',
          ),
          uncertain: true,
          cite: ['sep', 'iep'],
        },
        {
          when: T('gəncliyi', 'youth'),
          what: T(
            'Buxarada fəlsəfi kurikulumu öyrənir, tibblə məşğul olur və Samani sarayının kitabxanasından istifadə imkanı qazanır.',
            'Studies the philosophical curriculum in Bukhara, practises medicine and gains access to the Samanid palace library.',
          ),
          cite: ['sep'],
        },
        {
          when: T('999', '999'),
          what: T(
            'Qaraxanilər Buxaranı ələ keçirir; İbn Sina şəhəri tərk edir və Qurqanc, Curcan, Rey, Həmədan arasında köçəri həyat başlayır.',
            'The Qarakhanids take Bukhara; Avicenna leaves and begins a wandering life through Gurganj, Jurjan, Rayy and Hamadan.',
          ),
          cite: ['sep'],
        },
        {
          when: T('Curcan', 'Jurjan'),
          what: T(
            'Əl-Cuzcani ilə tanış olur; o, tələbəsi və katibi olur, “Şəfa”nın yazılmasına səbəb olur.',
            'Meets al-Juzjani, who becomes his student and scribe and prompts the writing of *The Cure*.',
          ),
          cite: ['iep'],
        },
        { when: T('son illər', 'last years'), what: T('İsfahanda Əla əd-Dövlənin sarayında yaşayır.', 'Lives at the court of Ala al-Dawla in Isfahan.'), cite: ['sep'] },
        { when: T('1037', '1037'), what: T('Həmədanda vəfat edir.', 'Dies in Hamadan.'), cite: ['sep', 'iep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Məntiq: biliyin yoxlanma metodu', 'Logic: the method of verifying knowledge') },
    {
      type: 'p',
      text: T(
        'İbn Sinaya görə məntiq biliyi yoxlamaq üsuludur və onun mərkəzində sillogizmin “orta termini”ni tapmaq durur. İnsan ağlı əvvəlcə yalnız potensial halındadır və bilmək üçün hisslərə ehtiyac duyur — bu baxımdan onun bilik nəzəriyyəsi empirik başlanğıca malikdir.',
        'For Avicenna logic is the method of verifying knowledge, centred on finding the middle term of a syllogism. The human intellect starts only in potentiality and needs the senses in order to know — in this sense his theory of knowledge has an empirical starting point.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Varlıq: zəruri və mümkün', 'Existence: necessary and contingent') },
    {
      type: 'p',
      text: T(
        'Mövcud hər şey ya özü-özlüyündə zəruridir, ya da mümkündür. Mümkün şeylərin mahiyyəti öz-özlüyündə varlığa “neytraldır”: onlar mövcud olmaq üçün səbəbə ehtiyac duyur. Mümkün səbəblər zənciri sonda özü-özünə mövcud olan bir Zəruri Varlıqda bitməlidir; İbn Sina onu Allahla eyniləşdirir.',
        'Everything that exists is either necessary in itself or contingent. The essences of contingent things are in themselves neutral as to existence: they need a cause to exist. The chain of contingent causes must end in a self-subsistent Necessary Existent, which Avicenna identifies with God.',
      ),
      cite: ['iep'],
    },
    { type: 'h', title: T('Ruh və ağıl', 'Soul and intellect') },
    {
      type: 'p',
      text: T(
        'Bütün dərk olunanlar (intelligibillər) “Fəal Ağıl”da mövcuddur; insan ağlı ona “qovuşmaqla” (*ittisal*) bilik qazanır. Peyğəmbərliyi də daxil olmaqla bilik əldə etmək ruhun təbii funksiyaları kimi izah olunur.',
        'All intelligibles reside in the Active Intellect; human intellects gain knowledge through “contact” (*ittisal*) with it. The acquisition of knowledge, including prophecy, is explained as a natural function of the soul.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'essence-existence',
      term: 'ماهية / وجود māhiyya, wujūd',
      name: T('Mahiyyət və varlıq', 'Essence and existence'),
      short: T('Bir şeyin nə olduğu ilə onun mövcud olması fərqli şeylərdir.', 'What a thing is and that it exists are different.'),
      detail: T(
        'Mümkün şeylərdə mahiyyət öz-özlüyündə varlığa neytraldır: “üçbucaq” anlayışı üçbucağın mövcud olub-olmadığını demir. Deməli, mövcud olmaq mahiyyətə kənardan — səbəb vasitəsilə — gəlir.',
        'In contingent things essence is in itself neutral as to existence: the concept “triangle” does not tell us whether any triangle exists. So existence comes to the essence from outside — through a cause.',
      ),
      context: T(
        'Aristotelin “nədir?” sualına əsaslanan metafizikasından fərqli olaraq, “nə üçün mövcuddur?” sualını mərkəzə qoyur.',
        'Unlike Aristotle’s metaphysics built on the question “what is it?”, it puts “why does it exist?” at the centre.',
      ),
      example: T(
        'Feniks quşunun nə olduğunu təsvir edə bilərik, amma bu təsvir onun mövcud olduğunu sübut etmir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'We can describe what a phoenix is, but the description does not prove that one exists. (This example was written for this page.)',
      ),
      role: T('Zəruri Varlıq arqumentinin əsasıdır.', 'The basis of the argument for the Necessary Existent.'),
      related: ['necessary'],
      cite: ['iep'],
    },
    {
      id: 'necessary',
      term: 'واجب الوجود wājib al-wujūd',
      name: T('Zəruri Varlıq', 'The Necessary Existent'),
      short: T('Varlığı özündən olan və başqa səbəbə ehtiyacı olmayan varlıq.', 'The being whose existence is from itself and needs no other cause.'),
      detail: T(
        'Mümkünlük arqumenti: hər mümkün şey mövcud olmaq üçün səbəbə ehtiyac duyur; mümkün səbəblərin zənciri özü-özünə izah olunmur; deməli, zəncir özü-özlüyündə zəruri olan bir Varlıqda bitməlidir.',
        'The argument from contingency: every contingent thing needs a cause to exist; a chain of contingent causes does not explain itself; so the chain must end in a Being necessary in itself.',
      ),
      context: T(
        'Sonrakı İslam ilahiyyatında və Latın sxolastikasında Allahın varlığı üçün “kosmoloji arqumentin” klassik formalarından biri oldu.',
        'It became one of the classic forms of the “cosmological argument” in later Islamic theology and Latin scholasticism.',
      ),
      example: T(
        'Kitabxanadan götürülmüş kitab başqasından, o da başqasından alınıbsa, haradasa onu ilk dəfə kitabxanaya qoyan olmalıdır — bənzətmə arqumentin quruluşunu göstərir, sübut deyil. (Bu nümunə bu səhifə üçün yazılıb.)',
        'If a library book was borrowed from someone who borrowed it from someone else, somewhere someone must have first put it in the library — an analogy showing the argument’s shape, not a proof. (This example was written for this page.)',
      ),
      role: T('Metafizikasının zirvəsi; Allah anlayışını fəlsəfi əsasda qurur.', 'The summit of his metaphysics; grounds the concept of God philosophically.'),
      related: ['essence-existence', 'g:necessary'],
      cite: ['iep'],
    },
    {
      id: 'flying-man',
      term: 'الرجل الطائر',
      name: T('Havada asılı insan', 'The flying (floating) man'),
      short: T('Hissləri tamamilə kəsilmiş insan da öz varlığını dərk edir.', 'A person cut off from all sensation still affirms that they exist.'),
      detail: T(
        'Təsəvvür et ki, bir insan bir anda tam yetkin yaradılıb, gözləri bağlı, havada asılıdır, əzaları bir-birinə toxunmur, heç nə hiss etmir. İbn Sinaya görə o, bədənini dərk etmədiyi halda belə öz “mən”inin varlığını təsdiq edəcək; deməli, özünüdərk bədənin dərkindən asılı deyil.',
        'Imagine a person created at once fully grown, blindfolded, suspended in air, limbs not touching, sensing nothing. For Avicenna this person would still affirm the existence of his self while being unaware of his body; so self-awareness does not depend on awareness of the body.',
      ),
      context: T(
        'Ruhun bədəndən fərqli olduğunu göstərmək məqsədi daşıyır; IEP onu 600 il sonrakı Dekartın “Düşünürəm, deməli varam” arqumentini qabaqcadan xatırladan bir fikir kimi təsvir edir.',
        'Meant to show that the soul is distinct from the body; the IEP describes it as prefiguring by 600 years Descartes’ “I think, therefore I am”.',
      ),
      example: T(
        'Qaranlıq, səssiz otaqda yuxudan oyanıb “harada olduğumu bilmirəm, amma mənəm” düşünmək — yaxın, lakin tam olmayan bir təcrübə. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Waking in a dark, silent room and thinking “I don’t know where I am, but it’s me” — a close but imperfect parallel. (This example was written for this page.)',
      ),
      role: T('Psixologiyasının mərkəzi təcrübəsi.', 'The central thought experiment of his psychology.'),
      related: ['intellect'],
      cite: ['iep'],
    },
    {
      id: 'intellect',
      term: 'العقل الفعال al-ʿaql al-faʿʿāl',
      name: T('Fəal Ağıl', 'The Active Intellect'),
      short: T('Bütün dərk olunanların mənbəyi; insan ağlı ona qovuşaraq bilik qazanır.', 'The locus of all intelligibles; the human intellect gains knowledge by contact with it.'),
      detail: T(
        'İnsan ağlı potensial haldadır; hissi təcrübə onu hazırlayır, bilik isə Fəal Ağıl ilə “qovuşma” (*ittisal*) zamanı əldə olunur. Peyğəmbərlik də bu prosesin xüsusi güclü bir forması kimi izah olunur.',
        'The human intellect is in potentiality; sense experience prepares it, and knowledge is gained through “contact” (*ittisal*) with the Active Intellect. Prophecy is explained as an especially strong form of this process.',
      ),
      context: T(
        'Biliyi hissi təcrübə ilə başlayan, lakin kosmik bir ağılla tamamlanan proses kimi görür — empirik başlanğıc ilə neoplatonik çərçivənin birləşməsi.',
        'It sees knowledge as a process beginning with sense experience but completed by a cosmic intellect — an empirical start joined to a Neoplatonic frame.',
      ),
      example: T(
        'Uzun düşünmədən sonra riyazi sübutun birdən “aydınlaşması” — İbn Sina belə anları ağlın Fəal Ağıla qovuşması ilə izah edərdi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A mathematical proof suddenly “clicking” after long thought — Avicenna would explain such moments as the intellect’s contact with the Active Intellect. (This example was written for this page.)',
      ),
      role: T('Bilik nəzəriyyəsini kosmologiya ilə birləşdirir.', 'Joins his theory of knowledge to his cosmology.'),
      related: ['flying-man'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Şəfa', 'The Cure (The Healing)'),
      original: 'كتاب الشفاء Kitāb al-Shifāʾ',
      kind: 'written',
      subject: T('Məntiq, təbiət elmləri, riyaziyyat, metafizika', 'Logic, natural science, mathematics, metaphysics'),
      about: T(
        'Təxminən 22 cildlik böyük fəlsəfi ensiklopediya; Latın tərcüməsi Avropa sxolastikasına təsir etdi.',
        'A great philosophical summa of about 22 volumes; its Latin translation influenced European scholasticism.',
      ),
      editions: T(
        'Metafizika hissəsinin ingilis tərcüməsi: M. E. Marmura, *The Metaphysics of The Healing*, Brigham Young University Press, 2005.',
        'English translation of the metaphysics: M. E. Marmura, *The Metaphysics of The Healing*, Brigham Young University Press, 2005.',
      ),
      cite: ['sep', 'iep', 'marmura'],
    },
    {
      title: T('Nicat', 'The Salvation'),
      original: 'كتاب النجاة al-Najāt',
      kind: 'written',
      subject: T('Fəlsəfənin qısa təqdimatı', 'A condensed presentation of philosophy'),
      about: T('Əsasən “Şəfa”dan götürülmüş yığcam variant.', 'A condensed version drawn mostly from *The Cure*.'),
      cite: ['sep'],
    },
    {
      title: T('İşarələr və xəbərdarlıqlar', 'Pointers and Reminders'),
      original: 'الإشارات والتنبيهات al-Ishārāt wa-l-tanbīhāt',
      kind: 'written',
      subject: T('Məntiq, fəlsəfə, mistik təcrübə', 'Logic, philosophy, mystical experience'),
      about: T(
        'Gec dövrə aid, işarəli üslubda yazılmış əsər; çoxsaylı şərhlərin obyekti oldu — xüsusən Fəxrəddin Razi və Nəsirəddin Tusinin.',
        'A late, allusive work that became the subject of many commentaries — especially those of Fakhr al-Din al-Razi and Nasir al-Din al-Tusi.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Danişnameyi-Əlai', 'Philosophy for Ala al-Dawla'),
      original: 'دانشنامه علائی',
      kind: 'written',
      subject: T('Fəlsəfə (fars dilində)', 'Philosophy (in Persian)'),
      about: T('Himayədarı Əla əd-Dövlə üçün fars dilində yazılıb.', 'Written in Persian for his patron Ala al-Dawla.'),
      cite: ['sep'],
    },
    {
      title: T('Tibb qanunu', 'The Canon of Medicine'),
      original: 'القانون في الطب al-Qānūn fī l-ṭibb',
      kind: 'written',
      subject: T('Tibb', 'Medicine'),
      about: T('Latın tərcüməsi XVII əsrə qədər Avropada tibb təhsilinin əsasını təşkil etdi.', 'Its Latin translation formed the basis of European medical teaching until the 17th century.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'influence',
      person: 'aristotle',
      why: T(
        'İbn Sinanın sistemi Aristotel korpusunun quruluşunu izləyir, lakin onu mahiyyət–varlıq kimi yeni ideyalarla dəyişdirir.',
        'Avicenna’s system follows the structure of the Aristotelian corpus but transforms it with new ideas such as essence and existence.',
      ),
      cite: ['sep'],
    },
    {
      kind: 'influence',
      person: 'farabi',
      why: T(
        'Varlığın emanasiya sxemini Fərabidən götürüb; tərcümeyi-halına görə Aristotelin *Metafizika*sının məqsədini yalnız Fərabinin bu barədəki kiçik risaləsini oxuduqdan sonra anlayıb.',
        'He inherited the emanationist scheme of existence from al-Farabi; by his own account he understood the purpose of Aristotle’s *Metaphysics* only after reading al-Farabi’s short treatise on it.',
      ),
      cite: ['iep'],
    },
    {
      kind: 'student',
      person: 'bahmanyar',
      why: T(
        'İbn Sinanın birinci nəsil tələbələrinin ən məşhurlarından; əsas əsəri “ət-Təhsil” müəllimin fəlsəfəsini sistemləşdirir.',
        'One of the best known of Avicenna’s first-generation students; his main work, *al-Tahsil*, systematises his teacher’s philosophy.',
      ),
      cite: ['arici'],
    },
    {
      kind: 'student',
      name: T('Əbu Übeyd əl-Cuzcani', 'Abu Ubayd al-Juzjani'),
      why: T('Tələbəsi və katibi; tərcümeyi-halı tamamlayan şəxs.', 'His student and scribe, who completed the autobiography.'),
      cite: ['sep', 'iep'],
    },
    {
      kind: 'influenced',
      person: 'ghazali',
      why: T(
        'Qəzali ona qarşı çıxdı, xüsusən Allahın yalnız ümumiləri bildiyi fikrini kəskin tənqid etdi; lakin özü də fəlsəfi diskursu ilahiyyatda istifadə etdi.',
        'Al-Ghazali opposed him, sharply condemning the view that God knows only universals; yet he too used philosophical discourse in theology.',
      ),
      cite: ['iep', 'sep'],
    },
    {
      kind: 'influenced',
      person: 'tusi',
      why: T('Tusinin “İşarələr”ə şərhi bu əsərin sonrakı oxunuşunu formalaşdırdı.', 'Al-Tusi’s commentary on the *Pointers* shaped how the work was read later.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      person: 'aquinas',
      why: T('“Şəfa”nın Latın tərcüməsi vasitəsilə Akvinalının metafizikasına təsir etdi.', 'Influenced Aquinas’s metaphysics through the Latin translation of *The Cure*.'),
      cite: ['iep'],
    },
    {
      kind: 'similar',
      person: 'descartes',
      why: T(
        'Birbaşa təsir iddia edilmir; “havada asılı insan” arqumenti Dekartın cogito-sunu altı əsr qabaqcadan xatırladır və eyni etiraz — dərk edən subyektin həqiqətən “mən” olub-olmadığı — hər ikisinə aiddir.',
        'No direct influence is claimed; the flying man prefigures Descartes’ cogito by six centuries, and the same objection — whether the knowing subject is really the self — applies to both.',
      ),
      cite: ['iep'],
    },
  ],
  critiques: [
    {
      title: T('Qəzalinin hücumu', 'Al-Ghazali’s attack'),
      objection: T(
        'Qəzali İbn Sina fəlsəfəsinə hücum etdi və xüsusən Allahın yalnız ümumiləri bildiyi, tək-tək hadisələri bilmədiyi fikrini dinə zidd hesab edərək pislədi.',
        'Al-Ghazali attacked Avicenna’s philosophy and in particular condemned as contrary to religion the view that God knows only universals, not particulars.',
      ),
      reply: T(
        'Bu tənqidə baxmayaraq, Qəzali və onun ardıcılları İbn Sinanın sistemindən gələn fəlsəfi diskursu ilahiyyatda istifadə etməyə davam etdilər.',
        'Despite this critique, al-Ghazali and his followers continued to use philosophical discourse drawn from Avicenna’s system in theology.',
      ),
      cite: ['iep', 'sep'],
    },
    {
      title: T('Aləmin əzəliliyi', 'The eternity of the world'),
      objection: T(
        'İbn Sina kosmosun başlanğıcı olmadığını iddia edirdi; bu, yaradılışın zamanda başlanğıcı olduğunu qəbul edən ilahiyyatçılar üçün ciddi problem idi.',
        'Avicenna held that the cosmos has no beginning; this was a serious problem for theologians who held that creation had a beginning in time.',
      ),
      cite: ['iep'],
    },
    {
      title: T('Latın Avropasında qəbul və qadağa', 'Reception and prohibition in Latin Europe'),
      objection: T('Avropada “avisennizm” müzakirə obyekti oldu və bir mərhələdə Parisdə qadağan edildi.', 'In Europe “Avicennism” was debated and at one point proscribed in Paris.'),
      cite: ['iep'],
    },
  ],
  sources: [
    {
      id: 'marmura',
      kind: 'primary',
      form: 'translation',
      author: 'Avicenna; trans. Michael E. Marmura',
      title: 'The Metaphysics of The Healing',
      container: 'Brigham Young University Press',
      date: '2005',
    },
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Dimitri Gutas',
      title: 'Ibn Sina [Avicenna]',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/ibn-sina/',
      accessed: ACCESSED,
    },
    {
      id: 'iep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Sajjad H. Rizvi',
      title: 'Avicenna (Ibn Sina)',
      container: 'Internet Encyclopedia of Philosophy',
      url: 'https://iep.utm.edu/avicenna/',
      accessed: ACCESSED,
    },
    {
      id: 'arici',
      kind: 'secondary',
      form: 'article',
      author: 'Mustakim Arıcı',
      title: 'The Making of the Avicennian Philosophical Tradition and Bahmanyâr’s View of Philosophy',
      container: 'Dîvân: Disiplinlerarası Çalışmalar Dergisi, no. 28',
      url: 'https://www.divandergisi.com/en/Dergi/Makale/29/303',
      accessed: ACCESSED,
    },
  ],
  gaps: T(
    'İbn Sinanın tibb nəzəriyyəsi və təbiət fəlsəfəsi burada yalnız əsərlər siyahısında qeyd olunub.',
    'Avicenna’s medical theory and natural philosophy are only noted in the list of works here.',
  ),
}
