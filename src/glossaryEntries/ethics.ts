import { IEP, SEP, type GlossEntry } from './types'

/* Ethics: utilitarianism, categorical imperative, deontology, virtue ethics, golden mean, eudaimonia, value pluralism, double effect, trolley problem. */

export const ethics: Record<string, GlossEntry> = {
  utilitarianism: {
    category: 'ethics',
    detail: [
      {
        az: 'Utilitarizm hərəkəti yalnız nəticələrinə görə qiymətləndirir: doğru hərəkət hamının rifahını ən çox artıran hərəkətdir. Burada hər kəsin xoşbəxtliyi bərabər sayılır — sənin rahatlığın yad bir insanın rahatlığından daha ağır gəlmir.',
        en: 'Utilitarianism judges an act only by its results: the right act is the one that does most for everyone’s well-being. Everyone’s happiness counts equally — your comfort weighs no more than a stranger’s.',
      },
      {
        az: 'Bentham faydanı həzz və ağrı ilə ölçürdü. Mill isə həzzlər arasında keyfiyyət fərqi qoydu: düşünmək, sevmək, yaratmaq kimi “yüksək” həzzlər sadə bədən həzzlərindən dəyərlidir. Sonrakı utilitaristlər hər bir hərəkəti ayrıca qiymətləndirən (hərəkət) və ən yaxşı nəticə verən qaydalara əməl etməyi tələb edən (qayda) versiyaları ayırdılar.',
        en: 'Bentham measured utility by pleasure and pain. Mill distinguished qualities of pleasure: “higher” pleasures such as thinking, loving and creating are worth more than simple bodily ones. Later utilitarians separated a version that assesses each act (act utilitarianism) from one that asks us to follow the rules with the best results (rule utilitarianism).',
      },
    ],
    example: {
      az: 'Bələdiyyənin pulu ya bir parka, ya da bir xəstəxana şöbəsinə çatır. Utilitarist soruşur: hansı seçim ümumilikdə daha çox insanın həyatını daha çox yaxşılaşdırır?',
      en: 'A council can afford either a park or a hospital ward. A utilitarian asks: which choice improves more people’s lives, by more, overall?',
    },
    history: [
      {
        az: 'Ceremi Bentham “Əxlaq və qanunvericiliyin prinsiplərinə giriş” (1789) əsərində prinsipi qanun islahatı üçün alət kimi təklif etdi. Con Stüart Mill “Utilitarizm” (1861) əsərində onu inkişaf etdirdi. XX əsrdə Piter Singer bu yanaşmanı heyvanlara və qlobal yoxsulluğa tətbiq etdi.',
        en: 'Jeremy Bentham proposed the principle as a tool for legal reform in An Introduction to the Principles of Morals and Legislation (1789). John Stuart Mill developed it in Utilitarianism (1861). In the 20th century Peter Singer applied the approach to animals and global poverty.',
      },
    ],
    significance: {
      az: 'Utilitarizm əxlaqı hamı üçün eyni ölçüyə bağlayır və ictimai siyasətdə — səhiyyədə, iqtisadiyyatda — geniş istifadə olunur. Ona qarşı əsas etiraz budur ki, çoxluğun faydası naminə bir insana ədalətsizliyə yol verə bilər.',
      en: 'Utilitarianism ties morality to one standard for everyone and is widely used in public policy — in health and economics. The main objection is that it may allow injustice to one person for the sake of the many.',
    },
    distinctions: [
      { term: { az: 'Deontologiya', en: 'Deontology' }, text: { az: 'bəzi hərəkətləri nəticəsindən asılı olmayaraq qadağan edir; utilitarizm isə yalnız nəticəyə baxır.', en: 'forbids some acts whatever their results; utilitarianism looks only at results.' } },
      { term: { az: 'Eqoizm', en: 'Egoism' }, text: { az: 'yalnız öz faydanı sayır; utilitarizm hamının faydasını bərabər sayır.', en: 'counts only your own good; utilitarianism counts everyone’s equally.' } },
    ],
    related: ['deontology', 'trolley', 'double-effect', 'pluralism'],
    people: ['bentham', 'mill', 'singer'],
    sources: [SEP('The History of Utilitarianism', 'utilitarianism-history'), IEP('Utilitarianism, Act and Rule', 'util-a-r')],
  },

  categorical: {
    category: 'ethics',
    detail: [
      {
        az: 'Kant iki cür əmri ayırır. Hipotetik imperativ şərtlidir: “Sağlam olmaq istəyirsənsə, idman et.” Kateqorik imperativ isə şərtsizdir: istəyindən asılı olmayaraq hər ağıllı varlığa aiddir. Əxlaq məhz belə şərtsiz tələblərdən ibarətdir.',
        en: 'Kant separates two kinds of command. A hypothetical imperative is conditional: “If you want to be healthy, exercise.” A categorical imperative is unconditional: it binds every rational being whatever they want. Morality consists of such unconditional demands.',
      },
      {
        az: 'Kant onun bir neçə ifadəsini verir. Universal qanun düsturu: hərəkətinin prinsipini hamı üçün qanun olaraq istəyə bilirsənmi? İnsanlıq düsturu: insanı — özünü də — heç vaxt yalnız vasitə kimi deyil, həmişə həm də məqsəd kimi qəbul et.',
        en: 'Kant gives it several formulations. The formula of universal law: could you will the principle of your act as a law for everyone? The formula of humanity: treat persons — yourself included — never merely as a means but always also as an end.',
      },
    ],
    example: {
      az: 'Pul borc almaq üçün qaytarmayacağını bildiyin halda söz verirsən. Hamı belə etsəydi, “söz” anlayışı mənasını itirərdi — deməli, bu prinsipi universal qanun kimi istəmək olmur.',
      en: 'You promise to repay a loan you know you won’t repay. If everyone did this, promises would mean nothing — so the principle cannot be willed as a universal law.',
    },
    history: [
      {
        az: 'Kant bu ideyanı “Əxlaq metafizikasının əsasları” (1785) əsərində irəli sürdü və “Praktik ağılın tənqidi” (1788) əsərində inkişaf etdirdi. Sonrakı etikada insan ləyaqəti və hüquqları haqqında düşüncənin əsas mənbələrindən biri oldu.',
        en: 'Kant set out the idea in the Groundwork of the Metaphysics of Morals (1785) and developed it in the Critique of Practical Reason (1788). It became one of the main sources of later thinking about human dignity and rights.',
      },
    ],
    significance: {
      az: 'Kateqorik imperativ əxlaqı hissə və ya nəticəyə yox, ağıla və ardıcıllığa əsaslandırmağa çalışır. “Hamı belə etsəydi?” və “insanı alət kimi istifadə edirəmmi?” sualları gündəlik həyatda da işlədilir.',
      en: 'The categorical imperative tries to ground morality in reason and consistency rather than feeling or results. The questions “what if everyone did that?” and “am I using someone as a tool?” are used in everyday life too.',
    },
    distinctions: [
      { term: { az: 'Qızıl qayda', en: 'The golden rule' }, text: { az: '“sənə edilməsini istədiyini et” istəkdən çıxış edir; Kant isə istəkdən asılı olmayan, ağılla yoxlanan prinsip axtarır.', en: '“do as you would be done by” starts from wants; Kant looks for a principle tested by reason, independent of wants.' } },
      { term: { az: 'Hipotetik imperativ', en: 'Hypothetical imperative' }, text: { az: 'yalnız müəyyən məqsədin varsa bağlayır.', en: 'binds only if you have a certain goal.' } },
    ],
    related: ['deontology', 'utilitarianism', 'free-will'],
    people: ['kant'],
    sources: [SEP('Kant’s Moral Philosophy', 'kant-moral')],
  },

  deontology: {
    category: 'ethics',
    detail: [
      {
        az: 'Deontologiya (yunanca deon — vəzifə) doğru hərəkəti vəzifə, qayda və hüquqlarla əlaqələndirir. Bəzi hərəkətlər — günahsız insanı öldürmək, aldatmaq, sözünü pozmaq — daha yaxşı nəticə verəcəyi halda belə yanlışdır.',
        en: 'Deontology (Greek deon — duty) ties right action to duties, rules and rights. Some acts — killing an innocent, deceiving, breaking a promise — are wrong even when they would produce better results.',
      },
      {
        az: 'Deontoloqlar arasında fərqlər var. Kant istisnasız vəzifələrdən danışırdı. V. D. Ross isə “prima facie” vəzifələr təklif etdi: hər biri öhdəlik yaradır, amma toqquşanda hansının üstün olduğunu konkret vəziyyətdə mühakimə ilə müəyyənləşdiririk.',
        en: 'Deontologists differ. Kant spoke of exceptionless duties. W. D. Ross proposed “prima facie” duties: each creates an obligation, but when they clash we judge in the situation which one wins.',
      },
    ],
    example: {
      az: 'Həkim beş xəstəni xilas etmək üçün bir sağlam insanın orqanlarını götürə bilərdi. Nəticə baxımından beş həyat bir həyatdan çoxdur, amma deontoloq deyir: günahsız insanı öldürmək qadağandır.',
      en: 'A surgeon could save five patients by taking the organs of one healthy person. In terms of results five lives outnumber one, but the deontologist says: killing an innocent is forbidden.',
    },
    history: [
      {
        az: 'Vəzifə etikasının kökləri dini və hüquqi ənənələrdədir; fəlsəfi formada ən məşhur ifadəsi Kantdır (XVIII əsr). XX əsrdə V. D. Ross (“Doğru və yaxşı”, 1930) və hüquqlara əsaslanan nəzəriyyələr bu yanaşmanı davam etdirdi.',
        en: 'Duty ethics has roots in religious and legal traditions; its best-known philosophical statement is Kant (18th century). In the 20th century W. D. Ross (The Right and the Good, 1930) and rights-based theories carried the approach on.',
      },
    ],
    significance: {
      az: 'Deontologiya insanın ləyaqətini və hüquqlarını hesablamanın hüdudlarından kənarda saxlayır. Etiraz isə budur: qaydaya sadiq qalmaq fəlakətli nəticəyə aparanda da düz qalırmı?',
      en: 'Deontology keeps human dignity and rights beyond the reach of calculation. The objection: is sticking to a rule still right when it leads to disaster?',
    },
    distinctions: [
      { term: { az: 'Utilitarizm', en: 'Utilitarianism' }, text: { az: 'yalnız nəticəni qiymətləndirir.', en: 'judges only by results.' } },
      { term: { az: 'Fəzilət etikası', en: 'Virtue ethics' }, text: { az: 'qaydadan çox xarakterə baxır.', en: 'looks at character more than at rules.' } },
    ],
    related: ['categorical', 'utilitarianism', 'virtue', 'double-effect'],
    people: ['kant'],
    sources: [SEP('Deontological Ethics', 'ethics-deontological')],
  },

  virtue: {
    category: 'ethics',
    detail: [
      {
        az: 'Fəzilət etikası diqqəti ayrı-ayrı hərəkətlərdən insanın xarakterinə köçürür. Fəzilət — cəsarət, ədalət, dürüstlük, mötədillik kimi — davamlı vərdişdir: düzgün şeyi düzgün səbəbdən, düzgün hisslə etmək meyli.',
        en: 'Virtue ethics shifts attention from single acts to a person’s character. A virtue — courage, justice, honesty, temperance — is a lasting disposition: a tendency to do the right thing for the right reason, with the right feeling.',
      },
      {
        az: 'Fəzilət qayda kitabından öyrənilmir; təcrübə ilə, yaxşı nümunələrə baxaraq və tədricən praktiki müdriklik (yunanca fronesis) qazanaraq inkişaf edir. Aristotelə görə fəzilətli həyat evdaimoniyanın — insan kimi çiçəklənməyin — əsasıdır.',
        en: 'Virtue is not learned from a rulebook; it grows through practice, by watching good examples and slowly gaining practical wisdom (Greek phronesis). For Aristotle the virtuous life is the core of eudaimonia — flourishing as a human being.',
      },
    ],
    example: {
      az: 'Dostun səndən onun yazdığı pis hekayə haqqında fikir soruşur. Qayda “düzünü de” deyir; fəzilət etikası soruşur: dürüst və həm də mehriban insan bunu necə deyərdi?',
      en: 'A friend asks what you think of a weak story they wrote. A rule says “tell the truth”; virtue ethics asks: how would an honest and also kind person say it?',
    },
    history: [
      {
        az: 'Kökləri Aristotelin “Nikomax etikası”nda və Konfutsi ənənəsindədir. Müasir dövrdə Elizabet Anskombun “Müasir əxlaq fəlsəfəsi” (1958) məqaləsi və Alasder Makintayrın “Fəzilətdən sonra” (1981) kitabı bu yanaşmanı yenidən gündəmə gətirdi.',
        en: 'Its roots are in Aristotle’s Nicomachean Ethics and the Confucian tradition. In modern times Elizabeth Anscombe’s paper “Modern Moral Philosophy” (1958) and Alasdair MacIntyre’s After Virtue (1981) brought the approach back.',
      },
    ],
    significance: {
      az: 'Əxlaqı gündəlik həyatla, tərbiyə və xarakterlə birləşdirir. Etiraz: çətin vəziyyətdə “fəzilətli insan nə edərdi?” sualı konkret cavab verməyə bilər.',
      en: 'It connects morality with everyday life, upbringing and character. The objection: in a hard case, “what would a virtuous person do?” may not give a concrete answer.',
    },
    distinctions: [
      { term: { az: 'Deontologiya', en: 'Deontology' }, text: { az: '“nə etməliyəm?” sualından başlayır; fəzilət etikası “necə insan olmalıyam?” sualından.', en: 'starts from “what should I do?”; virtue ethics from “who should I be?”.' } },
    ],
    related: ['golden-mean', 'eudaimonia', 'deontology', 'stoicism'],
    people: ['aristotle', 'confucius'],
    sources: [SEP('Virtue Ethics', 'ethics-virtue'), IEP('Virtue Ethics', 'virtue')],
  },

  'golden-mean': {
    category: 'ethics',
    detail: [
      {
        az: 'Aristotelə görə hər fəzilət iki pis ifratın — çatışmazlıq və artıqlıq — arasındadır. Cəsarət qorxaqlıqla ehtiyatsızlıq, cömərdlik xəsisliklə israfçılıq arasındadır.',
        en: 'For Aristotle every virtue lies between two bad extremes — deficiency and excess. Courage lies between cowardice and recklessness, generosity between stinginess and extravagance.',
      },
      {
        az: 'Bu, riyazi orta deyil, “bizə nisbətən” ortadır: düzgün ölçü vəziyyətdən, insandan və məqsəddən asılıdır. Ona görə də ortanı tapmaq üçün qayda yox, praktiki müdriklik lazımdır.',
        en: 'It is not an arithmetic average but a mean “relative to us”: the right amount depends on the situation, the person and the aim. So finding the mean takes practical wisdom, not a rule.',
      },
    ],
    example: {
      az: 'Toplantıda heç danışmamaq (çatışmazlıq) da, hamının sözünü kəsmək (artıqlıq) da pisdir. Yerində və ölçüdə danışmaq ortadır.',
      en: 'Never speaking in a meeting (deficiency) and interrupting everyone (excess) are both bad. Speaking at the right time and in the right measure is the mean.',
    },
    history: [
      {
        az: 'İdeya Aristotelin “Nikomax etikası”nın II kitabında ətraflı izah olunur. Orta dərəcə ideyasına başqa ənənələrdə də rast gəlinir, məsələn, Konfutsiçilikdə “orta yol” anlayışında.',
        en: 'The idea is set out in Book II of Aristotle’s Nicomachean Ethics. Ideas of moderation also appear in other traditions, for example the Confucian notion of the mean.',
      },
    ],
    significance: {
      az: 'Qızıl orta əxlaqı “hə/yox” qaydalarından çox, ölçü və tarazlıq məsələsi kimi görməyə kömək edir.',
      en: 'The golden mean helps us see morality less as yes/no rules and more as a matter of measure and balance.',
    },
    distinctions: [
      { term: { az: 'Kompromis', en: 'Compromise' }, text: { az: 'iki tərəfin ortasını tapmaqdır; qızıl orta isə düzgün ölçüdür və bəzən güclü reaksiya tələb edə bilər.', en: 'splits the difference between two sides; the mean is the right amount and can sometimes call for a strong response.' } },
    ],
    related: ['virtue', 'eudaimonia'],
    people: ['aristotle'],
    sources: [SEP('Aristotle’s Ethics', 'aristotle-ethics'), IEP('Aristotle: Ethics', 'aris-eth')],
  },

  eudaimonia: {
    category: 'ethics',
    detail: [
      {
        az: 'Evdaimoniya adətən “xoşbəxtlik” kimi tərcümə olunur, amma Aristotel üçün bu, keçici hiss deyil — bütöv həyatın yaxşı yaşanmasıdır. Bu səbəbdən bəzən “çiçəklənmə” kimi də tərcümə edilir.',
        en: 'Eudaimonia is usually translated “happiness”, but for Aristotle it is not a passing feeling — it is a whole life lived well. That is why it is sometimes translated “flourishing”.',
      },
      {
        az: 'Aristotel “funksiya arqumenti” ilə əsaslandırır: insana xas olan ağıldır, deməli, yaxşı insan həyatı ağla uyğun, fəzilətlə yaşanan həyatdır. Dostluq, sağlamlıq kimi xarici nemətlər də lazımdır, amma tək başına kifayət deyil.',
        en: 'Aristotle argues by the “function argument”: what is distinctive of humans is reason, so a good human life is one lived in accordance with reason and virtue. External goods such as friendship and health also matter, but are not enough on their own.',
      },
    ],
    example: {
      az: 'Kimsə bir gün çox əyləndi; başqası illər boyu sevdiyi işdə inkişaf etdi, dostlar qazandı, dürüst yaşadı. Aristotelə görə evdaimoniya ikincisinə daha uyğundur.',
      en: 'One person had a very fun day; another grew for years in work they love, made friends and lived honestly. For Aristotle eudaimonia fits the second far better.',
    },
    history: [
      {
        az: 'Anlayış qədim yunan etikasının mərkəzindədir: Sokrat, Platon, Aristotel və stoiklər onu müxtəlif cür izah edirdilər. Müasir rifah haqqında fəlsəfi və psixoloji tədqiqatlarda yenidən istifadə olunur.',
        en: 'The concept is central to ancient Greek ethics: Socrates, Plato, Aristotle and the Stoics each explained it differently. It is used again in modern philosophical and psychological research on well-being.',
      },
    ],
    significance: {
      az: 'Xoşbəxtliyi hissdən çox həyatın keyfiyyəti kimi görməyə dəvət edir.',
      en: 'It invites us to see happiness less as a feeling and more as the quality of a life.',
    },
    distinctions: [
      { term: { az: 'Hedonizm', en: 'Hedonism' }, text: { az: 'xoşbəxtliyi həzzlə eyniləşdirir; evdaimoniya isə fəzilətli fəaliyyəti əsas sayır.', en: 'identifies happiness with pleasure; eudaimonia centres on virtuous activity.' } },
    ],
    related: ['virtue', 'golden-mean', 'stoicism'],
    people: ['aristotle', 'socrates', 'plato'],
    sources: [SEP('Aristotle’s Ethics', 'aristotle-ethics'), SEP('Well-Being', 'well-being')],
  },

  pluralism: {
    category: 'ethics',
    detail: [
      {
        az: 'Dəyər plüralizminə görə bir neçə həqiqi dəyər var — azadlıq, bərabərlik, ədalət, mərhəmət — və onları bir ümumi ölçüyə (məsələn, “fayda”ya) çevirmək həmişə mümkün deyil. Bəzən onlar toqquşur və birini seçmək digərindən imtina etmək deməkdir.',
        en: 'Value pluralism holds that there are several genuine values — liberty, equality, justice, mercy — that cannot always be converted into one common measure (such as “utility”). Sometimes they clash, and choosing one means giving up another.',
      },
      {
        az: 'Bu, relativizm deyil: plüralist dəyərlərin həqiqi olduğunu qəbul edir, sadəcə onların sayca birdən çox olduğunu deyir. Toqquşmada itirilən dəyər “səhv” olmur — sadəcə bu dəfə qurban verilir.',
        en: 'This is not relativism: the pluralist holds that the values are real, only that there is more than one. The value lost in a clash does not become “wrong” — it is simply sacrificed this time.',
      },
    ],
    example: {
      az: 'Hakim cinayətkara qarşı həm ədalətli (qanunun tələbi), həm də mərhəmətli (şəraitini nəzərə almaq) olmaq istəyir. Hər ikisini tam yerinə yetirmək mümkün olmaya bilər.',
      en: 'A judge wants to be both just (what the law demands) and merciful (taking circumstances into account) to an offender. It may be impossible to fully honour both.',
    },
    history: [
      {
        az: 'Müasir formada ən çox Yesaya Berlinlə (xüsusən “Azadlığın iki anlayışı”, 1958) əlaqələndirilir. Sonralar Bernard Uilyams və başqaları bu ideyanı inkişaf etdirdi.',
        en: 'In its modern form it is most associated with Isaiah Berlin (especially “Two Concepts of Liberty”, 1958). Bernard Williams and others developed the idea later.',
      },
    ],
    significance: {
      az: 'Siyasətdə və şəxsi həyatda çətin seçimlərin niyə “acı” olduğunu izah edir və bir dəyəri mütləqləşdirən ideologiyalara qarşı xəbərdarlıq edir.',
      en: 'It explains why hard choices in politics and private life feel bitter, and warns against ideologies that make one value absolute.',
    },
    distinctions: [
      { term: { az: 'Relativizm', en: 'Relativism' }, text: { az: 'dəyərlərin yalnız mədəniyyətə və ya şəxsə görə doğru olduğunu deyir; plüralizm onları həqiqi sayır.', en: 'says values are true only relative to a culture or person; pluralism takes them to be real.' } },
      { term: { az: 'Monizm', en: 'Monism' }, text: { az: 'bütün dəyərləri bir əsas dəyərə gətirir (məsələn, utilitarizmdə fayda).', en: 'reduces all values to one master value (utility, in utilitarianism).' } },
    ],
    related: ['utilitarianism', 'deontology'],
    people: [],
    sources: [SEP('Value Pluralism', 'value-pluralism')],
  },

  'double-effect': {
    category: 'ethics',
    detail: [
      {
        az: 'Prinsip həm yaxşı, həm də pis nəticəsi olan hərəkətlər üçündür. Adətən dörd şərt sayılır: hərəkətin özü pis deyil; pis nəticə məqsəd deyil, yalnız qabaqcadan görülür; pis nəticə yaxşı nəticəyə vasitə deyil; yaxşı nəticə pis nəticəyə mütənasibdir.',
        en: 'The principle is for acts with both a good and a bad effect. Four conditions are usually listed: the act itself is not bad; the bad effect is foreseen but not intended; the bad effect is not the means to the good one; and the good is proportionate to the bad.',
      },
      {
        az: 'Mərkəzi fərq “niyyət etmək” ilə “qabaqcadan görmək” arasındadır. Eyni nəticə bir halda məqsəd, başqa halda yan təsir ola bilər — və prinsipə görə bu, əxlaqi fərq yaradır.',
        en: 'The key distinction is between intending and merely foreseeing. The same outcome can be the goal in one case and a side effect in another — and on this principle that makes a moral difference.',
      },
    ],
    example: {
      az: 'Həkim ağır xəstənin ağrısını azaltmaq üçün güclü dərman verir, bilir ki, bu, ömrünü bir qədər qısalda bilər. Məqsəd ağrını azaltmaqdır; ömrün qısalması qabaqcadan görülən yan təsirdir.',
      en: 'A doctor gives a strong painkiller to a dying patient, knowing it may shorten their life a little. The aim is to relieve pain; the shortening of life is a foreseen side effect.',
    },
    history: [
      {
        az: 'Prinsipin kökü Foma Akvinalının özünümüdafiə haqqındakı müzakirəsindədir (“İlahiyyat cəmi”). Sonralar katolik əxlaq ilahiyyatında sistemləşdirildi; Filippa Fut 1967-ci il məqaləsində onu vaqon problemi ilə birlikdə müzakirə etdi.',
        en: 'The principle goes back to Thomas Aquinas’s discussion of self-defence (Summa Theologiae). It was later systematised in Catholic moral theology; Philippa Foot discussed it alongside the trolley problem in her 1967 paper.',
      },
    ],
    significance: {
      az: 'Tibb etikasında, müharibə etikasında və hüquqda tez-tez istinad olunur. Etiraz: niyyət ilə qabaqcadan görmə arasındakı sərhəd çox vaxt aydın deyil.',
      en: 'It is often invoked in medical ethics, the ethics of war and law. The objection: the line between intending and foreseeing is often unclear.',
    },
    distinctions: [
      { term: { az: 'Utilitarizm', en: 'Utilitarianism' }, text: { az: 'niyyəti nəzərə almır, yalnız nəticələri müqayisə edir.', en: 'ignores intention and only compares outcomes.' } },
    ],
    related: ['trolley', 'deontology', 'utilitarianism'],
    people: ['aquinas'],
    sources: [SEP('Doctrine of Double Effect', 'double-effect')],
  },

  trolley: {
    category: 'ethics',
    detail: [
      {
        az: 'Problem sadə səslənir: vaqon beş nəfərə doğru gedir, dəyişdiricini çevirsən, bir nəfər öləcək. Çoxu “çevirmək olar” deyir. Amma körpü variantında beş nəfəri xilas etmək üçün bir nəfəri körpüdən itələmək lazımdır — və çoxu “olmaz” deyir. Nəticələr eynidir; bəs fərq haradadır?',
        en: 'The problem sounds simple: a trolley heads for five people; turn the switch and one person dies instead. Most say turning it is permissible. But in the footbridge version you must push one person off a bridge to save five — and most say no. The outcomes are the same; so where is the difference?',
      },
      {
        az: 'Mümkün cavablar: birində ölüm yan təsirdir, digərində vasitədir (ikili təsir); birində zərər “yönləndirilir”, digərində yaradılır; birində fiziki təmas var. Məsələ ondadır ki, hansı fərqin həqiqətən əxlaqi əhəmiyyəti var.',
        en: 'Possible answers: in one case the death is a side effect, in the other a means (double effect); in one harm is redirected, in the other created; in one there is physical contact. The question is which difference really matters morally.',
      },
    ],
    example: {
      az: 'Özünüidarəli avtomobilin proqramı qəza anında kimi qorumalı olduğunu seçməlidir — sərnişini, yoxsa piyadaları? Bu, vaqon probleminin real həyatdakı yaxın qohumudur.',
      en: 'A self-driving car’s software must decide whom to protect in a crash — the passenger or the pedestrians? This is a real-life cousin of the trolley problem.',
    },
    history: [
      {
        az: 'Filippa Fut 1967-ci ildə ikili təsir prinsipini müzakirə edərkən ilk variantı verdi. Cudit Carvis Tomson 1976-cı ildə “vaqon problemi” adını işlətdi və sonra körpü variantını da müzakirə etdi. O vaxtdan bəri yüzlərlə variant yaradılıb.',
        en: 'Philippa Foot gave the first version in 1967 while discussing the doctrine of double effect. Judith Jarvis Thomson named it “the trolley problem” in 1976 and later discussed the footbridge variant. Hundreds of variants have been devised since.',
      },
    ],
    significance: {
      az: 'İntuisiyalarımızın arxasında hansı prinsiplərin dayandığını üzə çıxarır və nəticə etikası ilə vəzifə etikasının fərqini aydın göstərir.',
      en: 'It brings out which principles lie behind our intuitions and shows the difference between results-based and duty-based ethics clearly.',
    },
    distinctions: [
      { term: { az: 'Real dilemma', en: 'A real dilemma' }, text: { az: 'qeyri-müəyyənlik və tələskənlik ehtiva edir; düşüncə təcrübəsi isə bunları qəsdən çıxarır ki, bir sual təmiz qalsın.', en: 'involves uncertainty and haste; a thought experiment removes them on purpose so that one question stands out.' } },
    ],
    related: ['thought-experiment', 'double-effect', 'utilitarianism', 'deontology'],
    people: [],
    sources: [SEP('Doing vs. Allowing Harm', 'doing-allowing'), SEP('Doctrine of Double Effect', 'double-effect')],
  },
}
