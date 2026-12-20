import { IEP, SEP, type GlossEntry } from './types'

/* Philosophy of religion: theism and its rivals, faith and reason, evil, cosmological arguments. */

export const religion: Record<string, GlossEntry> = {
  theism: {
    category: 'religion',
    detail: [
      {
        az: 'Teizm bir şəxsi Tanrının varlığına inamdır: hər şeyi yaradan, hər şeyi bilən, hər şeyə qadir, tam yaxşı və dünyaya qayğı göstərən varlıq. Yəhudilik, xristianlıq və islamın klassik Tanrı anlayışı teistdir.',
        en: 'Theism is belief in a personal God: a being who created everything, knows everything, can do anything, is wholly good and cares about the world. The classical conception of God in Judaism, Christianity and Islam is theistic.',
      },
      {
        az: 'Fəlsəfədə teizm həm müdafiə (kosmoloji, teleoloji, ontoloji arqumentlər), həm də tənqid (şər problemi, Tanrının gizliliyi) olunur. Bu atributların bir-biri ilə uyğunluğu da ayrıca mövzudur.',
        en: 'In philosophy theism is both defended (cosmological, teleological and ontological arguments) and criticised (the problem of evil, divine hiddenness). Whether these attributes are consistent with one another is a topic of its own.',
      },
    ],
    example: {
      az: 'Teist üçün dua mənalıdır, çünki Tanrı onu eşidir və dünyada fəaldır. Deist üçün isə Tanrı dünyanı yaradıb, amma ona müdaxilə etmir.',
      en: 'For a theist prayer makes sense, because God hears it and is active in the world. For a deist, God made the world but does not intervene in it.',
    },
    history: [
      {
        az: 'Klassik teizm antik fəlsəfə ilə müqəddəs mətnlərin görüşündə formalaşdı: Fərabi, İbn Sina, Anselm və Tomas Akvinalı Tanrının atributlarını fəlsəfi dillə işlədilər. Termin özü XVII əsrdə İngiltərədə yayıldı.',
        en: 'Classical theism took shape where ancient philosophy met scripture: al-Farabi, Avicenna, Anselm and Thomas Aquinas worked out God’s attributes in philosophical terms. The word itself spread in 17th-century England.',
      },
    ],
    significance: {
      az: 'Din fəlsəfəsinin mərkəzi mövzusudur; deizm, panteizm, ateizm kimi digər mövqelər çox vaxt ona münasibətdə tərif olunur.',
      en: 'It is the central subject of philosophy of religion; other positions — deism, pantheism, atheism — are often defined in relation to it.',
    },
    distinctions: [
      { term: { az: 'Deizm', en: 'Deism' }, text: { az: 'yaradıcı Tanrını qəbul edir, amma vəhyi və müdaxiləni rədd edir.', en: 'accepts a creator God but rejects revelation and intervention.' } },
      { term: { az: 'Panteizm', en: 'Pantheism' }, text: { az: 'Tanrını dünyadan ayrı şəxs kimi yox, dünyanın özü kimi görür.', en: 'sees God not as a person distinct from the world but as the world itself.' } },
    ],
    related: ['deism', 'pantheism', 'atheism', 'evil', 'necessary'],
    people: ['farabi', 'avicenna', 'anselm', 'aquinas'],
    sources: [SEP('Philosophy of Religion', 'philosophy-religion'), SEP('God and Other Ultimates', 'god-ultimates')],
  },

  deism: {
    category: 'religion',
    detail: [
      {
        az: 'Deizm yaradıcı Tanrını ağıl yolu ilə qəbul edir, amma vəhyi, möcüzələri və Tanrının dünyaya davamlı müdaxiləsini rədd edir. Tez-tez işlədilən bənzətmə: Tanrı saatı düzəldib işə salan saatsazdır, sonra saat öz qanunları ilə işləyir.',
        en: 'Deism accepts a creator God on the strength of reason but rejects revelation, miracles and God’s ongoing intervention in the world. A common image: God is the watchmaker who builds and winds the watch, which then runs by its own laws.',
      },
      {
        az: 'Deistlər üçün dinin əsası müqəddəs kitab və ya kilsə yox, hər kəsin ağlına açıq olan “təbii din”dir: Tanrının varlığı və əsas əxlaqi borclar.',
        en: 'For deists the basis of religion is not scripture or church but a “natural religion” open to everyone’s reason: God’s existence and basic moral duties.',
      },
    ],
    example: {
      az: 'Deist təbiət qanunlarının nizamına baxıb yaradıcı ağıl olduğunu düşünür, amma dua ilə xəstəliyin möcüzəvi şəkildə sağalacağına inanmır.',
      en: 'A deist looks at the order of natural laws and concludes there is a creating mind, but does not believe prayer will miraculously cure an illness.',
    },
    history: [
      {
        az: 'Deizm XVII–XVIII əsrlərdə, Maarifçilik dövründə İngiltərədə, sonra Fransa və Amerikada yayıldı. Elmi inqilabın nizamlı təbiət mənzərəsi və din müharibələrindən yorğunluq ona zəmin yaratdı.',
        en: 'Deism spread in the 17th and 18th centuries, during the Enlightenment, first in England and then in France and America. The ordered picture of nature from the scientific revolution, and weariness with religious wars, prepared the ground for it.',
      },
    ],
    significance: {
      az: 'Ağıl ilə inamın əlaqəsini yenidən düşünməyə məcbur etdi və dini dözümlülük ideyasına təsir göstərdi.',
      en: 'It forced a rethinking of how reason and faith relate and influenced the idea of religious tolerance.',
    },
    distinctions: [
      { term: { az: 'Teizm', en: 'Theism' }, text: { az: 'Tanrının dünyada fəal olduğunu və vəhy göndərdiyini qəbul edir.', en: 'holds that God is active in the world and sends revelation.' } },
      { term: { az: 'Aqnostisizm', en: 'Agnosticism' }, text: { az: 'Tanrının olub-olmadığını bilmədiyini deyir; deist isə yaradıcının varlığına əmindir.', en: 'says it does not know whether God exists; the deist is confident a creator exists.' } },
    ],
    related: ['theism', 'agnosticism', 'atheism'],
    people: [],
    sources: [],
  },

  pantheism: {
    category: 'religion',
    detail: [
      {
        az: 'Panteizm (yunanca pan — “hər şey”, theos — “tanrı”) Tanrı ilə kainatın eyni olduğunu deyir: Tanrı dünyanın xaricində olan şəxs deyil, mövcud olan hər şeyin vəhdətidir.',
        en: 'Pantheism (Greek pan, “all”, and theos, “god”) holds that God and the universe are identical: God is not a person outside the world but the unity of everything that exists.',
      },
      {
        az: 'Ən məşhur fəlsəfi forması Spinozanındır: yalnız bir substansiya var — “Tanrı və ya Təbiət” (Deus sive Natura) — və hər şey onun təzahürüdür. Bu Tanrı dua eşitmir, plan qurmur, insana bənzəmir.',
        en: 'Its best-known philosophical form is Spinoza’s: there is only one substance — “God or Nature” (Deus sive Natura) — and everything is a mode of it. This God does not hear prayers, make plans or resemble a human being.',
      },
    ],
    example: {
      az: 'Panteist ulduzlu səmaya baxanda “Tanrının yaratdığı şeyə” yox, Tanrının özünün bir hissəsinə baxdığını düşünür.',
      en: 'When a pantheist looks at the starry sky, they think they are looking not at “something God made” but at part of God itself.',
    },
    history: [
      {
        az: 'Oxşar fikirlər stoiklərdə və bəzi hind ənənələrində var. Spinozanın “Etika”sı (1677) əsas mənbədir. “Panteizm” termini XVIII əsrin əvvəllərində İngiltərədə işlənməyə başladı.',
        en: 'Similar ideas appear among the Stoics and in some Indian traditions. Spinoza’s Ethics (1677) is the main source. The term “pantheism” came into use in England in the early 18th century.',
      },
    ],
    significance: {
      az: 'Dini hissi elmi təbiət mənzərəsi ilə birləşdirmək cəhdidir; çoxları onu təbiətə ehtiram ifadəsi kimi qəbul edir.',
      en: 'It is an attempt to unite religious feeling with a scientific picture of nature; many take it as an expression of reverence for nature.',
    },
    distinctions: [
      { term: { az: 'Panenteizm', en: 'Panentheism' }, text: { az: 'dünyanın Tanrıda olduğunu, amma Tanrının dünyadan daha artıq olduğunu deyir.', en: 'says the world is in God, but God is more than the world.' } },
      { term: { az: 'Ateizm', en: 'Atheism' }, text: { az: 'tənqidçilər panteizmi “təbiətə Tanrı adını vermək” kimi görür; panteistlər isə vəhdətin özünü ilahi sayır.', en: 'critics see pantheism as “calling nature God”; pantheists hold the unity itself to be divine.' } },
    ],
    related: ['panentheism', 'theism', 'stoicism'],
    people: ['spinoza'],
    sources: [SEP('Pantheism', 'pantheism')],
  },

  panentheism: {
    category: 'religion',
    detail: [
      {
        az: 'Panenteizm (“hər şey Tanrıdadır”) dünyanın Tanrının içində olduğunu, amma Tanrının dünyadan daha artıq olduğunu deyir. Dünya Tanrıya təsir edir, Tanrı da dünyaya — bu, qarşılıqlı əlaqədir.',
        en: 'Panentheism (“all-in-God”) holds that the world is in God but God is more than the world. The world affects God and God affects the world — the relation runs both ways.',
      },
      {
        az: 'Bu mövqe teizm (Tanrı dünyadan tam ayrıdır) ilə panteizm (Tanrı dünya ilə eynidir) arasında orta yol kimi təqdim olunur. Tez-tez işlədilən bənzətmə: dünya Tanrının “bədəni” kimidir.',
        en: 'It is presented as a middle way between theism (God wholly distinct from the world) and pantheism (God identical with the world). A common image: the world is like God’s “body”.',
      },
    ],
    example: {
      az: 'Dalğa okeanın içindədir və okeanın bir hissəsidir, amma okean bir dalğadan çox böyükdür. Panenteist dünya ilə Tanrının əlaqəsini təxminən belə təsəvvür edir.',
      en: 'A wave is in the ocean and part of it, but the ocean is far more than any wave. A panentheist pictures the world’s relation to God roughly like this.',
    },
    history: [
      {
        az: 'Termini XIX əsrdə alman filosofu Karl Krauze işlətdi. XX əsrdə Alfred Nort Uaythedin “proses fəlsəfəsi” və Çarlz Hartşornun teologiyası onu inkişaf etdirdi.',
        en: 'The German philosopher Karl Krause coined the term in the 19th century. In the 20th century Alfred North Whitehead’s “process philosophy” and Charles Hartshorne’s theology developed it.',
      },
    ],
    significance: {
      az: 'Tanrının həm transsendent, həm də dünyada iştirakçı olmasını birləşdirməyə çalışır; müasir din fəlsəfəsində geniş müzakirə olunur.',
      en: 'It tries to combine God’s transcendence with God’s involvement in the world; it is widely discussed in contemporary philosophy of religion.',
    },
    distinctions: [
      { term: { az: 'Panteizm', en: 'Pantheism' }, text: { az: 'Tanrı = dünya; panenteizm: dünya Tanrıdadır, amma Tanrı dünyadan böyükdür.', en: 'God = world; panentheism: the world is in God, but God exceeds the world.' } },
    ],
    related: ['pantheism', 'theism'],
    people: [],
    sources: [SEP('Panentheism', 'panentheism')],
  },

  polytheism: {
    category: 'religion',
    detail: [
      {
        az: 'Politeizm bir neçə tanrının varlığına inamdır. Tanrıların çox vaxt ayrı sahələri (dəniz, müharibə, məhsul), xarakterləri və bir-biri ilə münasibətləri olur.',
        en: 'Polytheism is belief in many gods. The gods often have separate domains (sea, war, harvest), characters and relationships with one another.',
      },
      {
        az: 'Bəzi politeist ənənələrdə tanrılar bir ali prinsipin müxtəlif üzləri kimi görülür; bəzilərində isə tam müstəqil varlıqlardır. Ona görə də politeizm bir sistem yox, çox müxtəlif dini ənənələrin ümumi adıdır.',
        en: 'In some polytheistic traditions the gods are seen as faces of one highest principle; in others they are fully independent beings. So polytheism is not one system but a general name for very different traditions.',
      },
    ],
    example: {
      az: 'Qədim Yunan dənizçisi səfərdən əvvəl Poseydona, döyüşçü isə Arese qurban verərdi — hər tanrı öz sahəsinə cavabdeh idi.',
      en: 'An ancient Greek sailor would sacrifice to Poseidon before a voyage, a warrior to Ares — each god looked after its own domain.',
    },
    history: [
      {
        az: 'Qədim Mesopotamiya, Misir, Yunan və Roma dinləri politeist idi. Yunan filosofları — məsələn, Ksenofan — artıq insana bənzər tanrı obrazlarını tənqid edirdilər.',
        en: 'The religions of ancient Mesopotamia, Egypt, Greece and Rome were polytheistic. Greek philosophers — Xenophanes, for instance — were already criticising human-like images of the gods.',
      },
    ],
    significance: {
      az: 'Din tarixini və tək Tanrı ideyasının necə formalaşdığını anlamaq üçün vacibdir; ilahi olanın təbiəti haqqında fərqli sual qoyur.',
      en: 'It matters for understanding the history of religion and how the idea of one God took shape; it poses the question of the divine’s nature differently.',
    },
    distinctions: [
      { term: { az: 'Monoteizm (teizm)', en: 'Monotheism (theism)' }, text: { az: 'yalnız bir Tanrının olduğunu deyir.', en: 'holds that there is only one God.' } },
    ],
    related: ['theism', 'pantheism'],
    people: [],
    sources: [],
  },

  agnosticism: {
    category: 'religion',
    detail: [
      {
        az: 'Aqnostisizm Tanrının varlığı və ya yoxluğu haqqında bilik iddiasından çəkinmədir. Aqnostik deyir: “Tanrının olub-olmadığını bilmirəm” və ya daha güclü formada “bunu bilmək mümkün deyil”.',
        en: 'Agnosticism is withholding a claim to knowledge about whether God exists. The agnostic says, “I don’t know whether God exists,” or, in a stronger form, “it cannot be known.”',
      },
      {
        az: 'Fəlsəfədə aqnostisizm çox vaxt “mühakiməni dayandırmaq” kimi başa düşülür: tərəfdəki və əleyhdəki arqumentlər bərabər ağırlıqda görünürsə, hər iki tərəfə “bəli” deməmək.',
        en: 'In philosophy agnosticism is often understood as suspending judgement: if the arguments for and against seem evenly balanced, saying “yes” to neither side.',
      },
    ],
    example: {
      az: 'Sənə qutuda tək və ya cüt sayda daş olduğunu soruşurlar, amma qutunu açmaq olmur. Ağıllı cavab “bilmirəm”dir. Aqnostik Tanrı sualına təxminən belə yanaşır.',
      en: 'You are asked whether a closed box holds an odd or even number of stones, and it can’t be opened. The sensible answer is “I don’t know.” The agnostic treats the question of God roughly this way.',
    },
    history: [
      {
        az: 'Termini 1869-cu ildə ingilis bioloqu Tomas Henri Haksli işlətdi. Amma fikrin özü daha qədimdir: Protaqor tanrılar haqqında bilməyin çətin olduğunu, Kant isə nəzəri ağlın Tanrını sübut edə və ya təkzib edə bilmədiyini deyirdi.',
        en: 'The English biologist Thomas Henry Huxley coined the term in 1869. But the idea is older: Protagoras said knowing about the gods is hard, and Kant argued that theoretical reason can neither prove nor disprove God.',
      },
    ],
    significance: {
      az: 'Bilik ilə inamı ayırmağa məcbur edir: insan bilmədən də inana və ya inanmaya bilər.',
      en: 'It forces us to separate knowledge from belief: one can believe or disbelieve without knowing.',
    },
    distinctions: [
      { term: { az: 'Ateizm', en: 'Atheism' }, text: { az: 'Tanrının olmadığını iddia edir; aqnostisizm hər iki iddiadan çəkinir.', en: 'claims God does not exist; agnosticism refrains from both claims.' } },
    ],
    related: ['atheism', 'theism', 'deism'],
    people: ['hume', 'kant'],
    sources: [SEP('Atheism and Agnosticism', 'atheism-agnosticism')],
  },

  atheism: {
    category: 'religion',
    detail: [
      {
        az: 'Fəlsəfədə ateizm adətən Tanrının olmadığı iddiası kimi başa düşülür. Daha geniş mənada Tanrıya inamın olmaması da ateizm adlanır — bu fərq müzakirələrdə vacibdir.',
        en: 'In philosophy atheism is usually understood as the claim that God does not exist. In a wider sense, simply lacking belief in God is also called atheism — the difference matters in debate.',
      },
      {
        az: 'Əsas ateist arqumentləri: şər problemi (tam yaxşı və qüdrətli Tanrı bu qədər əziyyətə yol verməzdi), Tanrının gizliliyi və təbiəti izah etmək üçün Tanrıya ehtiyac olmaması.',
        en: 'The main atheist arguments: the problem of evil (a wholly good and powerful God would not allow so much suffering), divine hiddenness, and the claim that nature can be explained without God.',
      },
    ],
    example: {
      az: 'Ateist zəlzələdə günahsız insanların ölümünü göstərib soruşur: hər şeyə qadir və tam xeyirxah Tanrı varsa, niyə buna mane olmadı?',
      en: 'An atheist points to innocent people dying in an earthquake and asks: if an all-powerful, wholly good God exists, why didn’t God prevent it?',
    },
    history: [
      {
        az: 'Antik dövrdə bəzi materialistlər tanrıları insan qorxusunun məhsulu sayırdılar. Açıq ateizm XVIII əsr Fransa Maarifçiliyində (məsələn, Holbax) və XIX əsrdə Feyerbax, Marks və Nitsşe ilə güclənib.',
        en: 'In antiquity some materialists saw the gods as products of human fear. Open atheism grew stronger in the 18th-century French Enlightenment (d’Holbach, for instance) and in the 19th century with Feuerbach, Marx and Nietzsche.',
      },
    ],
    significance: {
      az: 'Din fəlsəfəsində teizmin əsas rəqibidir; şər problemi kimi arqumentlər hər iki tərəfi öz mövqeyini dəqiqləşdirməyə məcbur edir.',
      en: 'It is theism’s main rival in philosophy of religion; arguments like the problem of evil force both sides to sharpen their positions.',
    },
    distinctions: [
      { term: { az: 'Aqnostisizm', en: 'Agnosticism' }, text: { az: 'Tanrının yoxluğunu iddia etmir, yalnız bilmədiyini deyir.', en: 'does not claim God’s non-existence, only that it does not know.' } },
    ],
    related: ['agnosticism', 'theism', 'evil'],
    people: ['nietzsche'],
    sources: [SEP('Atheism and Agnosticism', 'atheism-agnosticism'), IEP('Atheism', 'atheism')],
  },

  fideism: {
    category: 'religion',
    detail: [
      {
        az: 'Fideizm (latınca fides — “inam”) dini inamın ağıl tərəfindən sübut edilməyə ehtiyacı olmadığını, bəzən isə ağıldan üstün olduğunu deyir. İnam rasional arqumentin nəticəsi yox, şəxsi seçim və ya bağlılıqdır.',
        en: 'Fideism (Latin fides, “faith”) holds that religious faith does not need rational proof and is sometimes above reason. Faith is not the conclusion of an argument but a personal commitment.',
      },
      {
        az: 'Mötədil fideizm deyir ki, inam ağıla zidd deyil, sadəcə ondan asılı deyil. Radikal formada isə — Kyerkeqorda olduğu kimi — inam ağlın gözündə paradoks ola bilər və elə buna görə “sıçrayış” tələb edir.',
        en: 'Moderate fideism says faith is not against reason, only independent of it. In a radical form — as in Kierkegaard — faith may look paradoxical to reason and for that very reason demands a “leap”.',
      },
    ],
    example: {
      az: 'Paskalın “mərcində” Tanrının varlığı sübut olunmur; o, sadəcə inanmağın riskə dəyər olduğunu göstərməyə çalışır. Ürəyin “ağlın bilmədiyi öz səbəbləri var”.',
      en: 'In Pascal’s “wager” God’s existence is not proved; he only tries to show that believing is worth the risk. The heart “has its reasons, which reason does not know.”',
    },
    history: [
      {
        az: 'Fideist düşüncəni tez-tez Tertullian, Paskal və Kyerkeqorla əlaqələndirirlər. Termin XIX əsrdə yaranıb. Katolik kilsəsi XIX əsrdə radikal fideizmi rəsmən rədd etdi.',
        en: 'Fideist thinking is often linked with Tertullian, Pascal and Kierkegaard. The term arose in the 19th century. The Catholic Church officially rejected radical fideism in the 19th century.',
      },
    ],
    significance: {
      az: 'İnamın təbiəti haqqında əsas sualı qoyur: dini inam elmi fərziyyə kimidirmi, yoxsa tamam başqa bir münasibətdir?',
      en: 'It raises a basic question about faith: is religious belief like a scientific hypothesis, or a different kind of relation altogether?',
    },
    distinctions: [
      { term: { az: 'Təbii teologiya', en: 'Natural theology' }, text: { az: 'Tanrının varlığını ağıl və müşahidə ilə əsaslandırmağa çalışır; fideizm bunun lazım olmadığını deyir.', en: 'tries to ground God’s existence in reason and observation; fideism says this is not needed.' } },
    ],
    related: ['theism', 'existentialism', 'absurd'],
    people: ['pascal', 'kierkegaard'],
    sources: [SEP('Fideism', 'fideism')],
  },

  theodicy: {
    category: 'religion',
    detail: [
      {
        az: 'Teodiseya (yunanca theos — “Tanrı”, dike — “ədalət”) şər problemi qarşısında Tanrını “haqlı çıxarmaq” cəhdidir: tam xeyirxah və qüdrətli Tanrının şərə niyə yol verdiyini izah etmək.',
        en: 'A theodicy (Greek theos, “God”, and dikē, “justice”) is an attempt to “justify” God in the face of the problem of evil: to explain why a wholly good and powerful God allows evil.',
      },
      {
        az: 'Ən məşhur cavablar: azad iradə müdafiəsi (azad varlıqlar yaratmağın dəyəri onların pislik edə bilməsi riskindən üstündür), “ruhun yetişməsi” teodiseyası (əziyyət xarakter formalaşdırır), və daha böyük xeyir üçün zəruri şər.',
        en: 'The best-known replies: the free-will defence (the value of creating free beings outweighs the risk that they do wrong), the “soul-making” theodicy (suffering forms character), and evil as necessary for a greater good.',
      },
    ],
    example: {
      az: 'Valideyn uşağına velosiped sürməyi öyrədəndə onun yıxılmasına yol verir, çünki müstəqillik bunu tələb edir. Bəzi teodiseyalar Tanrı ilə insanın münasibətini buna bənzədir — tənqidçilər isə bənzətmənin böyük faciələr qarşısında zəiflədiyini deyir.',
      en: 'A parent teaching a child to ride a bike lets them fall, because independence requires it. Some theodicies compare God and humans to this — critics reply that the analogy weakens in the face of great catastrophes.',
    },
    history: [
      {
        az: 'Termini Leybnits 1710-cu ildə nəşr etdiyi “Teodiseya” əsərində işlətdi və dünyamızın “mümkün dünyaların ən yaxşısı” olduğunu iddia etdi. Volter “Kandid” romanında bu fikri lağa qoydu. Avqustin və İrenei daha əvvəlki iki əsas yanaşmanın mənbəyi sayılır.',
        en: 'Leibniz coined the term in his Theodicy, published in 1710, arguing that ours is “the best of all possible worlds”. Voltaire mocked the idea in Candide. Augustine and Irenaeus are seen as the sources of two older main approaches.',
      },
    ],
    significance: {
      az: 'Şər problemi teizmə qarşı ən güclü arqumentlərdən sayıldığı üçün teodiseya din fəlsəfəsinin ən çox müzakirə olunan sahələrindəndir.',
      en: 'Because the problem of evil is counted among the strongest arguments against theism, theodicy is one of the most debated areas of philosophy of religion.',
    },
    distinctions: [
      { term: { az: 'Müdafiə', en: 'Defence' }, text: { az: 'yalnız Tanrı ilə şərin ziddiyyətli olmadığını göstərməyə çalışır; teodiseya isə Tanrının əsl səbəblərini izah etməyə iddialıdır.', en: 'only tries to show that God and evil are not contradictory; a theodicy claims to explain God’s actual reasons.' } },
    ],
    related: ['evil', 'free-will', 'theism'],
    people: [],
    sources: [SEP('The Problem of Evil', 'evil'), IEP('Logical Problem of Evil', 'evil-log')],
  },

  evil: {
    category: 'religion',
    detail: [
      {
        az: 'Şər problemi bu sualdır: əgər Tanrı hər şeyə qadir, hər şeyi bilən və tam xeyirxahdırsa, dünyada niyə şər və əziyyət var? Belə Tanrı şəri bilər, ona mane ola bilər və mane olmaq istəyərdi.',
        en: 'The problem of evil asks: if God is all-powerful, all-knowing and wholly good, why is there evil and suffering in the world? Such a God would know of evil, could prevent it, and would want to.',
      },
      {
        az: 'İki forması var. Məntiqi problem iddia edir ki, Tanrı və şər birlikdə mövcud ola bilməz — ziddiyyətdir. Sübutedici (evidensial) problem isə daha təvazökardır: dünyadakı şərin miqdarı və növü Tanrının varlığını az ehtimallı edir.',
        en: 'It has two forms. The logical problem claims God and evil cannot coexist — it is a contradiction. The evidential problem is more modest: the amount and kind of evil in the world make God’s existence unlikely.',
      },
    ],
    example: {
      az: 'Uilyam Rounun məşhur nümunəsi: meşə yanğınında heç kimin görmədiyi bir maral balası günlərlə əzab çəkib ölür. Bu əziyyət hansı daha böyük xeyrə xidmət edir?',
      en: 'William Rowe’s well-known example: a fawn is trapped in a forest fire and suffers for days before dying, unseen by anyone. What greater good could this suffering serve?',
    },
    history: [
      {
        az: 'Problem Epikürə aid edilən formada antik dövrdən tanınır. Hyum “Təbii din haqqında dialoqlar”da onu kəskin şəkildə qoydu. XX əsrdə C. L. Makki məntiqi, Uilyam Rou isə sübutedici formanı işlədi; Alvin Plantinqa azad iradə müdafiəsi ilə məntiqi formaya cavab verdi.',
        en: 'The problem has been known since antiquity in a form attributed to Epicurus. Hume put it sharply in his Dialogues Concerning Natural Religion. In the 20th century J. L. Mackie developed the logical form and William Rowe the evidential one; Alvin Plantinga answered the logical form with the free-will defence.',
      },
    ],
    significance: {
      az: 'Teizmə qarşı ən ciddi və ən çox müzakirə olunan arqument sayılır; həm də insanın real əziyyəti ilə birbaşa bağlıdır.',
      en: 'It is considered the most serious and most debated argument against theism, and it connects directly with real human suffering.',
    },
    distinctions: [
      { term: { az: 'Əxlaqi şər', en: 'Moral evil' }, text: { az: 'insanların seçimlərindən doğur (zorakılıq); təbii şər isə təbiətdən (zəlzələ, xəstəlik).', en: 'comes from human choices (violence); natural evil from nature (earthquakes, disease).' } },
    ],
    related: ['theodicy', 'theism', 'atheism', 'free-will'],
    people: ['hume'],
    sources: [SEP('The Problem of Evil', 'evil'), IEP('Evidential Problem of Evil, The', 'evil-evi')],
  },

  kalam: {
    category: 'religion',
    detail: [
      {
        az: 'Kəlam kosmoloji arqumenti belə qurulur: (1) başlanğıcı olan hər şeyin bir səbəbi var; (2) kainatın başlanğıcı var; (3) deməli, kainatın bir səbəbi var. Tərəfdarlar bu səbəbin zamandan kənar, qüdrətli və şəxsi olduğunu iddia edir.',
        en: 'The kalām cosmological argument runs: (1) whatever begins to exist has a cause; (2) the universe began to exist; (3) so the universe has a cause. Defenders argue this cause must be timeless, powerful and personal.',
      },
      {
        az: 'İkinci premis üçün iki növ dəstək gətirilir: fəlsəfi (faktiki sonsuz keçmiş zaman zənciri mümkün deyil) və elmi (Böyük Partlayış kosmologiyası). Tənqidçilər hər iki premisi, xüsusən kvant fizikası və sonsuzluq riyaziyyatı baxımından sorğulayır.',
        en: 'Two kinds of support are offered for the second premise: philosophical (an actually infinite chain of past times is impossible) and scientific (Big Bang cosmology). Critics question both premises, especially in light of quantum physics and the mathematics of infinity.',
      },
    ],
    example: {
      az: 'Kitab rəfindəki kitabları sonsuz geriyə saymağa başlasan heç vaxt bu günə çatmazsan. Kəlam tərəfdarı deyir: keçmiş günlər sonsuz olsaydı, bu günə necə çatmışıq?',
      en: 'If you had to count back through an endless row of books, you would never reach the end. The kalām defender asks: if past days were infinite, how could today ever have arrived?',
    },
    history: [
      {
        az: 'Arqument orta əsr islam kəlam elmində işlənib; Qəzali onun əsas müdafiəçilərindəndir. Xristian dünyasında Bonaventura ona yaxın arqument irəli sürdü. XX əsrin sonunda Uilyam Leyn Kreyq onu yenidən geniş müzakirəyə çıxardı və adını da o populyarlaşdırdı.',
        en: 'The argument was developed in medieval Islamic kalām theology; al-Ghazali is among its chief defenders. In the Christian world Bonaventure offered a similar argument. In the late 20th century William Lane Craig brought it back into wide debate and popularised the name.',
      },
    ],
    significance: {
      az: 'Fəlsəfə, kosmologiya və riyaziyyatın kəsişdiyi az mövzulardandır; sonsuzluq və səbəbiyyət anlayışlarını sınağa çəkir.',
      en: 'It is one of the few topics where philosophy, cosmology and mathematics meet; it puts the concepts of infinity and causation to the test.',
    },
    distinctions: [
      { term: { az: 'Zəruri varlıq arqumenti', en: 'Argument from a necessary being' }, text: { az: 'kainatın başlanğıcından yox, onun asılı (kontingent) olmasından çıxış edir — hətta əbədi kainat da izah tələb edir.', en: 'starts not from the universe’s beginning but from its contingency — even an eternal universe would need explaining.' } },
    ],
    related: ['necessary', 'theism', 'multiverse'],
    people: ['ghazali'],
    sources: [SEP('Cosmological Argument', 'cosmological-argument')],
  },

  necessary: {
    category: 'religion',
    detail: [
      {
        az: 'Zəruri varlıq olmaması mümkün olmayan varlıqdır. Dünyadakı şeylər isə “mümkün” və ya kontingentdir: var ola da bilərdilər, olmaya da. Arqumentə görə mümkün şeylərin varlığı son nəticədə başqasından asılıdırsa, bu asılılıq zənciri öz-özünə var olan, zəruri bir varlıqda bitməlidir.',
        en: 'A necessary being is one that cannot fail to exist. Things in the world are “possible” or contingent: they could have existed or not. The argument holds that if contingent things ultimately depend on others for their existence, the chain of dependence must end in a being that exists of itself — a necessary being.',
      },
      {
        az: 'Kəlam arqumentindən fərqli olaraq bu arqument kainatın başlanğıcına ehtiyac duymur: əbədi kainat da kontingentdirsə, izah tələb edir. Tənqidçilər (məsələn, Hyum və Kant) “zəruri varlıq” anlayışının özünü sorğulayır.',
        en: 'Unlike the kalām argument, this one does not need the universe to have a beginning: even an eternal universe, if contingent, needs an explanation. Critics (Hume and Kant, for example) question the very idea of a “necessary being”.',
      },
    ],
    example: {
      az: 'Qatarın vaqonları bir-birini çəkir, amma vaqonların sayı nə qədər çox olsa da, lokomotiv olmasa heç biri hərəkət etməz. Arqument kontingent şeyləri vaqonlara, zəruri varlığı lokomotivə bənzədir.',
      en: 'The carriages of a train pull one another, but however many there are, none moves without an engine. The argument likens contingent things to carriages and the necessary being to the engine.',
    },
    history: [
      {
        az: 'Arqumenti ən sistemli şəkildə İbn Sina qurdu (vacib əl-vücud və mümkün əl-vücud ayrımı). Tomas Akvinalının “beş yolu”ndan üçüncüsü buna yaxındır. Leybnits onu “kafi əsas prinsipi” ilə birləşdirdi.',
        en: 'Avicenna gave the argument its most systematic form (his distinction between the necessary existent and the possible existent). The third of Thomas Aquinas’s “five ways” is close to it. Leibniz joined it to the “principle of sufficient reason”.',
      },
    ],
    significance: {
      az: '“Niyə ümumiyyətlə nəsə var, heç nə yox?” sualına verilən ən təsirli fəlsəfi cavablardan biridir.',
      en: 'It is one of the most influential philosophical answers to the question “Why is there something rather than nothing?”',
    },
    distinctions: [
      { term: { az: 'Kəlam arqumenti', en: 'Kalām argument' }, text: { az: 'kainatın zamanda başlanğıcından çıxış edir; zəruri varlıq arqumenti isə onun asılılığından.', en: 'starts from the universe’s beginning in time; the necessary-being argument from its dependence.' } },
    ],
    related: ['kalam', 'theism'],
    people: ['avicenna', 'aquinas', 'farabi'],
    sources: [SEP('Cosmological Argument', 'cosmological-argument')],
  },
}
