import { T } from '../../profiles/text'
import type { ArgumentEntry, ObjectionEntry } from '../types'

export const argumentsList: ArgumentEntry[] = [
  {
    id: 'consequence',
    title: T('Nəticə arqumenti', 'The Consequence Argument'),
    origin: T('Karl Cinet (1966), Piter van İnvagen, “Azad iradə haqqında esse” (1983)', 'Carl Ginet (1966); Peter van Inwagen, An Essay on Free Will (1983)'),
    supports: T('İnkompatibilizm', 'Incompatibilism'),
    kind: 'deductive',
    claim: T('Determinizm doğrudursa, heç kim öz hərəkətləri barədə seçim imkanına malik deyil.', 'If determinism is true, no one has a choice about their own acts.'),
    nodes: [
      { id: 'p1', role: 'premise', text: T('Determinizm doğrudursa, hər hərəkətimiz təbiət qanunlarının və uzaq keçmiş hadisələrin zəruri nəticəsidir.', 'If determinism is true, every act of ours is a necessary consequence of the laws of nature and events in the remote past.'), note: T('Bu, determinizmin tərifidir; mübahisəli deyil.', 'This is the definition of determinism; it is not disputed.') },
      { id: 'p2', role: 'premise', text: T('Heç kim doğulmazdan əvvəl baş vermiş hadisələr barədə seçim imkanına malik deyil.', 'No one has a choice about what happened before they were born.'), note: T('“Keçmişin sabitliyi”: keçmişi dəyişə bilmərik.', '“The fixity of the past”: we cannot change the past.') },
      { id: 'p3', role: 'premise', text: T('Heç kim təbiət qanunları barədə seçim imkanına malik deyil.', 'No one has a choice about the laws of nature.'), note: T('“Qanunların sabitliyi”. Bəzi kompatibilistlər burada incə bir fərq görür: biz qanunları poza bilmərik, amma elə hərəkət edə bilərik ki, qanunlar başqa olardı.', '“The fixity of the laws”. Some compatibilists see a subtle distinction here: we cannot break the laws, but we might act so that the laws would have been different.') },
      { id: 'l1', role: 'lemma', from: ['p2', 'p3'], text: T('Deməli, heç kim “keçmiş + qanunlar” birləşməsi barədə seçim imkanına malik deyil.', 'So no one has a choice about the conjunction “past + laws”.') },
      { id: 'beta', role: 'premise', text: T('Ötürmə qaydası: əgər heç kim P barədə seçim imkanına malik deyilsə və heç kim “P-dən Q çıxır” barədə seçim imkanına malik deyilsə, onda heç kim Q barədə də seçim imkanına malik deyil.', 'Transfer rule: if no one has a choice about P, and no one has a choice about “P implies Q”, then no one has a choice about Q.'), note: T('Arqumentin ən mübahisəli addımı. Tənqidçilər bu qaydaya qarşı əks-nümunələr təklif edib (məsələn, sikkə atmaqla bağlı nümunələr).', 'The most disputed step. Critics have offered counterexamples to this rule (for instance, ones involving coin tosses).') },
      { id: 'c', role: 'conclusion', from: ['p1', 'l1', 'beta'], text: T('Deməli, determinizm doğrudursa, heç kim öz hərəkətləri barədə seçim imkanına malik deyil.', 'So if determinism is true, no one has a choice about their own acts.') },
    ],
    hidden: [
      T('“Seçim imkanına malik olmaq” ilə “başqa cür edə bilmək” eyni şeydir.', '“Having a choice about” amounts to “being able to do otherwise”.'),
      T('Məsuliyyət belə bir seçim imkanını tələb edir — bu, arqumentin özündə yox, ondan çıxarılan nəticədədir.', 'Responsibility requires such a choice — this is not in the argument itself but in what is drawn from it.'),
    ],
    limits: [
      T('Arqument alternativ imkanlar haqqındadır; Frankfurt doğrudursa, məsuliyyətin bu imkanlardan asılı olmadığını göstərmək arqumentin praktik əhəmiyyətini azaldar.', 'The argument concerns alternative possibilities; if Frankfurt is right that responsibility does not depend on them, the argument matters less in practice.'),
      T('Kompatibilistlər ya ötürmə qaydasını, ya da “bacarıq” anlayışının arqumentdə işlədilən mənasını rədd edir.', 'Compatibilists reject either the transfer rule or the sense of “ability” the argument uses.'),
    ],
    more: [
      {
        type: 'p',
        text: T(
          'Arqumentin forması deduktivdir: əgər müqəddimələr doğrudursa və ötürmə qaydası etibarlıdırsa, nəticə zəruri olaraq çıxır. Deməli, onu rədd etmək istəyən hansı addımın yanlış olduğunu göstərməlidir. Mübahisə əsasən iki yerdə gedir: “seçim imkanı” anlayışı və ötürmə qaydası. İEP-də Kevin Timpe qeyd edir ki, kompatibilistlərin bir hissəsi bu qaydanı sikkə atma nümunəsi ilə şübhə altına alır.',
          'The argument is deductive in form: if the premises are true and the transfer rule is valid, the conclusion follows necessarily. So anyone who wants to reject it must show which step fails. The debate centres on two places: the notion of “having a choice” and the transfer rule. In the IEP Kevin Timpe notes that some compatibilists question the rule with a coin-toss example.',
        ),
        cite: ['iep-freewill'],
      },
    ],
    cite: ['vaninwagen', 'sep-compat', 'iep-freewill'],
  },
  {
    id: 'frankfurt',
    title: T('Frankfurtun alternativ imkanlar prinsipinə qarşı arqumenti', 'Frankfurt’s argument against the principle of alternative possibilities'),
    origin: T('Harri Frankfurt, “Alternativ imkanlar və mənəvi məsuliyyət” (1969)', 'Harry Frankfurt, “Alternate Possibilities and Moral Responsibility” (1969)'),
    supports: T('Kompatibilizm (dolayı yolla)', 'Compatibilism (indirectly)'),
    kind: 'deductive',
    claim: T('Mənəvi məsuliyyət başqa cür edə bilməyi tələb etmir.', 'Moral responsibility does not require being able to do otherwise.'),
    nodes: [
      { id: 'pap', role: 'premise', text: T('Fərz edək: insan etdiyinə görə yalnız başqa cür edə bilərdisə, məsuldur (alternativ imkanlar prinsipi).', 'Suppose: a person is responsible for what they did only if they could have done otherwise (the principle of alternative possibilities).'), note: T('Bu, arqumentin rədd etmək istədiyi fərziyyədir — absurd nəticəyə gətirmə yolu ilə.', 'This is the assumption the argument aims to refute — by reduction.') },
      { id: 'case', role: 'premise', text: T('Cons öz səbəbləri ilə bir qərar verir. Qara adlı biri onun beyninə gizli cihaz qoşub: Cons başqa qərara meyl etsəydi, cihaz onu eyni qərara məcbur edərdi. Cihaz heç vaxt işə düşmür.', 'Jones makes a decision for his own reasons. Someone called Black has fitted a hidden device to his brain: had Jones been inclined to decide otherwise, the device would have forced the same decision. The device never acts.') },
      { id: 'no-alt', role: 'lemma', from: ['case'], text: T('Cons başqa cür edə bilməzdi.', 'Jones could not have done otherwise.') },
      { id: 'resp', role: 'premise', text: T('Buna baxmayaraq, Cons məsuldur: qərar tamamilə onun öz səbəblərindən çıxıb, cihaz heç bir rol oynamayıb.', 'Yet Jones is responsible: the decision came entirely from his own reasons; the device played no role.'), note: T('Bu, intuisiyaya əsaslanan addımdır; libertarların əksəriyyəti məhz burada və ya ssenarinin özündə etiraz edir.', 'This step rests on intuition; most libertarians object here or to the scenario itself.') },
      { id: 'c', role: 'conclusion', from: ['pap', 'no-alt', 'resp'], text: T('Deməli, alternativ imkanlar prinsipi yanlışdır: məsuliyyət başqa cür edə bilməyi tələb etmir.', 'So the principle of alternative possibilities is false: responsibility does not require being able to do otherwise.') },
    ],
    hidden: [
      T('Qara Consun necə qərar verəcəyini qabaqcadan etibarlı şəkildə bilə bilir (məsələn, beyindəki bir işarəyə görə).', 'Black can reliably tell in advance how Jones will decide (for example, from a sign in his brain).'),
      T('Məsuliyyət üçün həlledici olan hərəkətin faktiki tarixidir, baş verməyən alternativlər yox.', 'What decides responsibility is the actual history of the act, not alternatives that never happened.'),
    ],
    limits: [
      T('Arqument göstərir ki, məsuliyyət alternativ imkanlar tələb etməyə bilər; bu, determinizmin məsuliyyətlə uyuşduğunu tək başına sübut etmir — mənbəlik inkompatibilizmi hələ qalır.', 'The argument shows that responsibility may not require alternative possibilities; on its own it does not prove that determinism is compatible with responsibility — source incompatibilism remains.'),
    ],
    cite: ['frankfurt-69', 'iep-freewill', 'sep-compat'],
  },
  {
    id: 'basic',
    title: T('Əsas arqument', 'The Basic Argument'),
    origin: T('Qalen Stroson, “Mənəvi məsuliyyətin qeyri-mümkünlüyü” (1994)', 'Galen Strawson, “The Impossibility of Moral Responsibility” (1994)'),
    supports: T('Məsuliyyət skeptisizmi', 'Scepticism about responsibility'),
    kind: 'deductive',
    claim: T('Heç kim həqiqətən, son mənada öz hərəkətlərinə görə məsul deyil.', 'No one is truly or ultimately responsible for their actions.'),
    nodes: [
      { id: 'how', role: 'premise', text: T('İnsan necə hərəkət edirsə, bu, onun psixi cəhətdən necə olmasından — xarakterindən, dəyərlərindən, istəklərindən — asılıdır.', 'How a person acts depends on how they are mentally — their character, values and desires.') },
      { id: 'need', role: 'premise', text: T('Hərəkətə görə həqiqətən məsul olmaq üçün insan psixi cəhətdən necə olmasına görə də məsul olmalıdır.', 'To be truly responsible for an act, a person must be responsible for how they are mentally.'), note: T('Bu, mənbəlik tələbinin güclü formasıdır.', 'This is a strong form of the sourcehood requirement.') },
      { id: 'choose', role: 'lemma', from: ['need'], text: T('Bunun üçün insan öz psixi quruluşunu özü seçməli idi; amma seçmək üçün onun artıq seçim prinsipləri olmalı idi, onlara görə də məsul olmalı idi və s.', 'For that, the person would have had to choose their mental make-up; but to choose it they would already need principles of choice, for which they would also have to be responsible, and so on.') },
      { id: 'regress', role: 'lemma', from: ['choose'], text: T('Bu geriləmə heç vaxt başa çatmır: məsuliyyət [[c:causa-sui|özünün səbəbi]] olmağı tələb edir.', 'This regress never ends: responsibility would require being the [[c:causa-sui|cause of oneself]].') },
      { id: 'nothing', role: 'premise', text: T('Heç nə özünün səbəbi ola bilməz.', 'Nothing can be the cause of itself.') },
      { id: 'c', role: 'conclusion', from: ['how', 'regress', 'nothing'], text: T('Deməli, heç kim həqiqətən və son mənada öz hərəkətlərinə görə məsul deyil.', 'So no one is truly and ultimately responsible for their actions.') },
    ],
    hidden: [
      T('“Həqiqi” məsuliyyət son mənbəlik tələb edir; kompatibilistlər məhz bu tələbi rədd edir.', '“True” responsibility requires ultimate sourcehood; compatibilists reject exactly this requirement.'),
      T('Determinizm arqumentin müqəddiməsi deyil — arqument indeterminist dünyada da işləməlidir.', 'Determinism is not a premise — the argument is meant to work in an indeterministic world too.'),
    ],
    limits: [
      T('Kompatibilist cavab verə bilər ki, məsuliyyət üçün insanın öz xarakterini sıfırdan yaratması yox, ona münasibət bildirməsi və onu dəyişməyə qadir olması kifayətdir.', 'A compatibilist can reply that responsibility does not require creating one’s character from nothing, only being able to take a stance towards it and to change it.'),
    ],
    cite: ['gstrawson-94', 'sep-skeptic'],
  },
  {
    id: 'manipulation',
    title: T('Dörd hal arqumenti (manipulyasiya arqumenti)', 'The four-case argument (manipulation argument)'),
    origin: T('Derk Perebum, “Azad iradəsiz yaşamaq” (2001) və “Azad iradə, agentlik və həyatın mənası” (2014)', 'Derk Pereboom, Living Without Free Will (2001) and Free Will, Agency, and Meaning in Life (2014)'),
    supports: T('Sərt inkompatibilizm', 'Hard incompatibilism'),
    kind: 'deductive',
    claim: T('Manipulyasiya olunmuş insanla adi determinə olunmuş insan arasında məsuliyyət üçün əhəmiyyətli fərq yoxdur.', 'There is no difference relevant to responsibility between a manipulated person and an ordinary determined one.'),
    nodes: [
      { id: 'c1', role: 'premise', text: T('1-ci hal: Plam adlı insan neyroloqlar tərəfindən birbaşa idarə olunur və Uaytı öldürür; o, kompatibilistlərin bütün şərtlərini ödəyir. İntuisiya: o, məsul deyil.', 'Case 1: a man called Plum is directly controlled by neuroscientists and kills White; he meets all the compatibilist conditions. Intuition: he is not responsible.') },
      { id: 'c2', role: 'premise', text: T('2-ci hal: neyroloqlar Plamı əvvəlcədən elə proqramlaşdırıb ki, o, çox vaxt eqoist düşünür və Uaytı öldürməyə səbəbli olaraq gəlib çıxır.', 'Case 2: the neuroscientists programmed Plum in advance so that he often reasons egoistically and is causally determined to kill White.') },
      { id: 'c3', role: 'premise', text: T('3-cü hal: Plamın xarakteri uşaqlıqda icmasının tərbiyəsi ilə formalaşıb və eyni nəticəyə aparır.', 'Case 3: Plum’s character was formed by his community’s upbringing in childhood and leads to the same result.'), note: T('SEP icmalı bu halın təsvirini vermir; burada onun ədəbiyyatda adətən necə izah olunduğu ümumi şəkildə verilir.', 'The SEP survey does not describe this case; it is given here in general terms, as usually summarised in the literature.') },
      { id: 'c4', role: 'premise', text: T('4-cü hal: Plamın hərəkəti adi təbii səbəblərlə — neyroloqlar olmadan — determinə olunub.', 'Case 4: Plum’s act is determined by ordinary natural causes — with no neuroscientists involved.') },
      { id: 'nodiff', role: 'lemma', from: ['c1', 'c2', 'c3', 'c4'], text: T('Qonşu hallar arasında məsuliyyət baxımından prinsipial fərq yoxdur.', 'Between neighbouring cases there is no principled difference regarding responsibility.') },
      { id: 'c', role: 'conclusion', from: ['nodiff'], text: T('Deməli, Plam 1-ci halda məsul deyilsə, 4-cü halda da məsul deyil: determinizm məsuliyyətlə uyuşmur.', 'So if Plum is not responsible in Case 1, he is not responsible in Case 4 either: determinism is incompatible with responsibility.') },
    ],
    hidden: [
      T('Hər bir halda Plam kompatibilistlərin bütün aparıcı şərtlərini ödəyir.', 'In every case Plum meets all the leading compatibilist conditions.'),
      T('Manipulyasiyanın agentin “başqası tərəfindən” deyil, sadəcə “ondan kənar səbəblərlə” formalaşdırılması baxımından pis olduğu.', 'That manipulation is bad not because it is done “by someone else” but simply because it comes from causes outside the agent.'),
    ],
    limits: [
      T('“Sərt” cavab: Plam 1-ci halda da məsuldur — intuisiya yanıldır. “Yumşaq” cavab: hallar arasında əhəmiyyətli bir fərq var.', '“Hard-line” reply: Plum is responsible in Case 1 too — the intuition misleads. “Soft-line” reply: there is a relevant difference between the cases.'),
    ],
    cite: ['pereboom-01', 'pereboom-14', 'sep-skeptic', 'sep-compat'],
  },
]

export const objections: ObjectionEntry[] = [
  {
    id: 'frankfurt-pap',
    title: T('Frankfurt nümunələri və alternativ imkanlar', 'Frankfurt cases and alternative possibilities'),
    target: T('Alternativ imkanlar prinsipini: məsuliyyətin başqa cür edə bilməyi tələb etdiyi fərziyyəsini.', 'The principle of alternative possibilities: the assumption that responsibility requires being able to do otherwise.'),
    matters: T('Prinsip yanlışdırsa, Nəticə arqumenti doğru olsa belə, məsuliyyət determinizmlə uyuşa bilər.', 'If the principle is false, responsibility could fit with determinism even if the Consequence Argument is sound.'),
    chain: [
      { role: 'claim', text: T('Məsuliyyət başqa cür edə bilməyi tələb edir.', 'Responsibility requires being able to do otherwise.'), who: T('Ənənəvi fərziyyə', 'Traditional assumption') },
      { role: 'objection', text: T('Gizli cihaz nümunəsində insan başqa cür edə bilməzdi, amma öz səbəbləri ilə hərəkət etdiyi üçün məsuldur.', 'In the hidden-device case the person could not have done otherwise, yet is responsible because they acted for their own reasons.'), who: T('Frankfurt (1969)', 'Frankfurt (1969)'), cite: ['frankfurt-69'] },
      { role: 'response', text: T('İkili cavab: dünya indeterministdirsə, Qara Consun necə qərar verəcəyini qabaqcadan bilə bilməz və nümunə işləmir; dünya deterministdirsə, Consun məsul olduğu intuisiyası mübahisənin nəticəsini qabaqcadan qəbul edir.', 'The dilemma reply: if the world is indeterministic, Black cannot know in advance how Jones will decide and the case fails; if it is deterministic, the intuition that Jones is responsible assumes the very point at issue.'), who: T('Bəzi libertarlar', 'Some libertarians'), cite: ['sep-freewill'] },
      { role: 'counter', text: T('Frankfurt nümunələrinin yeni variantları qabaqcadan işarəyə ehtiyac duymayan və ya indeterminist dünyada qurulan ssenarilər təklif edir.', 'Newer versions of Frankfurt cases offer scenarios that need no prior sign or are set in an indeterministic world.'), cite: ['sep-freewill'] },
      { role: 'open', text: T('Hansı variantın uğurlu olduğu barədə razılıq yoxdur; mübahisə “alternativ imkanlar” ilə “mənbəlik” arasındakı ayrılığı gücləndirib.', 'There is no agreement about which version succeeds; the debate has sharpened the divide between “alternative possibilities” and “sourcehood”.') },
    ],
    status: T('Açıq. Mübahisə bu gün daha çox mənbəlik ətrafında gedir.', 'Open. Today the debate centres more on sourcehood.'),
    cite: ['frankfurt-69', 'sep-freewill', 'iep-freewill'],
  },
  {
    id: 'luck',
    title: T('Təsadüf etirazı libertarizmə qarşı', 'The luck objection to libertarianism'),
    target: T('Libertarların determinə olunmamış seçimin nəzarət verdiyi iddiasını.', 'The libertarian claim that undetermined choice gives control.'),
    matters: T('Etiraz doğrudursa, libertarizm özünü təkzib edir: azadlığı qorumaq üçün tələb etdiyi şərt azadlığı məhv edir.', 'If the objection holds, libertarianism undermines itself: the condition it demands to protect freedom destroys it.'),
    chain: [
      { role: 'claim', text: T('Azad seçim determinə olunmamalıdır: eyni keçmişlə başqa seçim mümkün olmalıdır.', 'A free choice must be undetermined: with the same past, another choice must be possible.'), who: T('Libertarlar', 'Libertarians') },
      { role: 'objection', text: T('Onda A-nın yox, B-nin seçilməsini agentin heç bir xüsusiyyəti izah etmir; nəticə şans məsələsidir.', 'Then no feature of the agent explains why A rather than B was chosen; the outcome is a matter of chance.'), who: T('Meli və başqaları', 'Mele and others'), cite: ['mele-06', 'sep-incompat'] },
      { role: 'response', text: T('Mənəvi münaqişədə insan hər iki yöndə səy göstərir; hansı səy uğur qazansa, o, insanın öz səbəbləri ilə və öz səyi ilə gəlir (“plüral könüllü nəzarət”).', 'In moral conflict a person strives in both directions; whichever effort succeeds comes from their own reasons and their own effort (“plural voluntary control”).'), who: T('Keyn', 'Kane'), cite: ['kane-96', 'sep-incompat'] },
      { role: 'counter', text: T('Determinə olunmamışlıq nəzarətə heç nə əlavə etmir — deterministik dünyada da eyni səylər ola bilərdi (“artırılmış nəzarət” etirazı).', 'Indeterminism adds nothing to control — the same efforts could exist in a deterministic world (the “enhanced control” objection).'), cite: ['sep-incompat'] },
      { role: 'response', text: T('Agent-səbəbiyyət tərəfdarları deyir ki, fərqi agentin özünün səbəb kimi iştirakı yaradır.', 'Agent-causal theorists say that the agent’s own participation as a cause makes the difference.'), who: T('Reid, Çizholm, O’Konnor, Klark', 'Reid, Chisholm, O’Connor, Clarke'), cite: ['sep-incompat', 'reid-active', 'chisholm-66'] },
      { role: 'open', text: T('Agent-səbəbiyyətin anlaşıqlığı və təbii dünyaya necə uyğun gəldiyi açıq sualdır.', 'Whether agent causation is intelligible and how it fits into the natural world are open questions.') },
    ],
    status: T('Açıq. Libertarizm əleyhinə ən çox müzakirə olunan etiraz olaraq qalır.', 'Open. It remains the most discussed objection to libertarianism.'),
    cite: ['sep-incompat', 'mele-06', 'kane-96'],
  },
  {
    id: 'manipulation',
    title: T('Manipulyasiya kompatibilizmə qarşı', 'Manipulation against compatibilism'),
    target: T('Kompatibilistlərin azadlıq şərtlərinin (iyerarxiya, səbəblərə həssaslıq) məsuliyyət üçün kifayət etdiyi iddiasını.', 'The compatibilist claim that its conditions of freedom (hierarchy, reasons-responsiveness) suffice for responsibility.'),
    matters: T('Kompatibilizmin ən güclü tərəfi onun intuisiyalarla uyğunluğudur; manipulyasiya nümunələri məhz intuisiyanı ona qarşı çevirir.', 'Compatibilism’s strength is its fit with intuitions; manipulation cases turn intuition against it.'),
    chain: [
      { role: 'claim', text: T('Səbəblərə həssas və öz istəklərinə uyğun hərəkət edən insan məsuldur — onun hərəkəti determinə olunsa belə.', 'A person who acts from desires they endorse and is responsive to reasons is responsible — even if their act is determined.'), who: T('Kompatibilistlər', 'Compatibilists') },
      { role: 'objection', text: T('Bu şərtləri ödəyən, amma neyroloqlar tərəfindən proqramlaşdırılmış Plam məsul deyil; adi determinə olunmuş Plam isə ondan prinsipial olaraq fərqlənmir.', 'Plum, who meets these conditions but was programmed by neuroscientists, is not responsible; an ordinary determined Plum does not differ from him in principle.'), who: T('Perebum', 'Pereboom'), cite: ['pereboom-01', 'sep-skeptic'] },
      { role: 'response', text: T('“Sərt” cavab: manipulyasiya olunmuş Plam da məsuldur, intuisiyamız onun tarixinin qəribəliyindən yanılır.', '“Hard-line” reply: the manipulated Plum is responsible too; our intuition is misled by the strangeness of his history.'), cite: ['sep-skeptic'] },
      { role: 'response', text: T('“Yumşaq” cavab: manipulyasiya hallarında məsuliyyəti pozan bir fərq var (məsələn, başqa agentin məqsədli müdaxiləsi).', '“Soft-line” reply: manipulation cases contain a difference that undermines responsibility (for example, another agent’s deliberate intervention).'), cite: ['sep-skeptic'] },
      { role: 'counter', text: T('Perebum hallar sırasını elə qurub ki, hər addımda bu fərq aradan qalxır; yumşaq cavab hansı nöqtədə xətt çəkdiyini göstərməlidir.', 'Pereboom built the series so that this difference disappears step by step; a soft-line reply must show where it draws the line.'), cite: ['sep-skeptic'] },
      { role: 'open', text: T('Mübahisə intuisiyaların çəkisi haqqındadır: hansı hal barəsində intuisiyamız daha etibarlıdır?', 'The debate is about the weight of intuitions: about which case is our intuition more reliable?') },
    ],
    status: T('Açıq.', 'Open.'),
    cite: ['pereboom-01', 'sep-skeptic', 'sep-compat'],
  },
  {
    id: 'reactive',
    title: T('Reaktiv münasibətlər skeptisizmə qarşı', 'Reactive attitudes against scepticism'),
    target: T('Skeptiklərin nəzəri arqumentlə məsuliyyət praktikamızı ləğv edə biləcəyi fərziyyəsini.', 'The sceptic’s assumption that a theoretical argument can abolish our practice of responsibility.'),
    matters: T('Stroson haqlıdırsa, məsuliyyət sualına metafizika yox, insan münasibətlərinin təhlili cavab verir.', 'If Strawson is right, the question of responsibility is answered not by metaphysics but by an analysis of human relationships.'),
    chain: [
      { role: 'claim', text: T('Əsaslı layiqlik yoxdur; deməli, inciklik və qisas kimi münasibətlər əsassızdır.', 'There is no basic desert; so attitudes such as resentment and retribution are unjustified.'), who: T('Skeptiklər', 'Sceptics'), cite: ['sep-skeptic'] },
      { role: 'objection', text: T('Reaktiv münasibətlər insanlararası həyatın ayrılmaz hissəsidir; onları ümumi bir nəzəriyyə naminə tərk etmək praktik olaraq ağlasığmazdır.', 'The reactive attitudes are part of interpersonal life; giving them up for a general theory is practically inconceivable.'), who: T('P. F. Stroson (1962)', 'P. F. Strawson (1962)'), cite: ['strawson-62', 'sep-compat'] },
      { role: 'response', text: T('Hər şeyi tərk etmək lazım deyil: sevgi, minnətdarlıq, kədər və mənəvi narahatlıq qala bilər; dəyişməli olan əsasən inciklik və qisas hissidir.', 'Not everything has to go: love, gratitude, sorrow and moral concern can remain; what has to change is mainly resentment and the desire for retribution.'), who: T('Perebum', 'Pereboom'), cite: ['sep-skeptic', 'pereboom-14'] },
      { role: 'open', text: T('Mübahisə budur: reaktiv münasibətlər praktikasının özü haqlıdırmı, və onu nə ilə yoxlamaq olar?', 'The dispute: is the practice of reactive attitudes itself justified, and by what could it be tested?') },
    ],
    status: T('Açıq.', 'Open.'),
    cite: ['strawson-62', 'sep-skeptic'],
  },
]
