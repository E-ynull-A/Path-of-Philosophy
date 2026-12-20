import { T } from '../../profiles/text'
import type { Moment } from '../types'

export const history: Moment[] = [
  {
    id: 'aristotle',
    when: T('e.ə. IV əsr', '4th c. BCE'),
    year: -340,
    title: T('Aristotel: könüllü hərəkət və xarakter', 'Aristotle: voluntary action and character'),
    person: 'aristotle',
    short: T('Tərif və qınaq könüllü hərəkətlərə aiddir; xarakterimiz də qismən öz seçimlərimizin məhsuludur.', 'Praise and blame belong to voluntary acts; our character is partly the product of our own choices.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Aristotel “Nikomax etikası”nın III kitabında determinizm probleminə birbaşa yox, məsuliyyət sualına yanaşır: hansı hərəkətlər tərifə və qınağa layiqdir? Onun cavabı budur ki, könüllü hərəkətlər — başlanğıcı insanın özündə olan və insanın şəraiti bilərək etdiyi hərəkətlər — məsuliyyət daşıyır. Məcburiyyət (başlanğıcı kənarda olan) və cəhalət hərəkəti qeyri-könüllü edə bilər.',
          'In Book III of the *Nicomachean Ethics* Aristotle approaches not determinism directly but the question of responsibility: which acts deserve praise and blame? His answer is that voluntary acts — those whose origin is in the agent and done with knowledge of the circumstances — carry responsibility. Force (an origin outside the agent) and ignorance can make an act involuntary.',
        ),
        cite: ['aristotle-ne'],
      },
      {
        type: 'p',
        text: T(
          'Aristotel çətinliyi görürdü: insanın xarakteri onun seçimini məhdudlaşdırır, yəni pis xarakterli insan seçim anında yaxşını seçə bilməyə bilər. Onun cavabı ondan ibarət idi ki, indiki xarakter qismən əvvəlki təkrar seçimlərin məhsuludur və biz vərdişlərimizə görə də cavabdehik. Sonrakı müzakirələr göstərdi ki, bu cavab sualı bir addım geri çəkir: bəs ilk seçimlər haradan gəlirdi?',
          'Aristotle saw the difficulty: character limits choice, so a person of bad character may be unable, at the moment of choice, to choose well. His answer was that present character is partly the product of earlier repeated choices, and we are responsible for our habits too. Later discussion noted that this moves the question back a step: where did the first choices come from?',
        ),
        cite: ['sep-freewill'],
      },
    ],
    cite: ['aristotle-ne', 'sep-freewill'],
  },
  {
    id: 'epicurus',
    when: T('e.ə. III–I əsrlər', '3rd–1st c. BCE'),
    year: -300,
    title: T('Epikür və Lukretsi: atomların meyli', 'Epicurus and Lucretius: the swerve of the atoms'),
    short: T('Atomlar bəzən gözlənilmədən yolundan azca sapır; bu, bəzən azad iradənin əsası kimi oxunur.', 'Atoms sometimes swerve slightly and unpredictably; this is sometimes read as the basis of free will.'),
    uncertain: true,
    detail: [
      {
        type: 'p',
        text: T(
          'Epikürçü fizikaya görə dünya boşluqda hərəkət edən atomlardan ibarətdir. Lukretsinin “Şeylərin təbiəti haqqında” poemasında atomların bəzən qabaqcadan müəyyən olunmayan bir anda və yerdə azca yolundan sapdığı deyilir. Mətn bu meyli taleyin zəncirini qıran və canlıların iradəsini mümkün edən bir şey kimi təqdim edir.',
          'On Epicurean physics the world consists of atoms moving through the void. Lucretius’ poem *On the Nature of Things* says that atoms sometimes swerve slightly, at no fixed time or place. The text presents the swerve as something that breaks the chain of fate and makes the will of living beings possible.',
        ),
        cite: ['lucretius'],
      },
      {
        type: 'p',
        text: T(
          'Meylin azadlığı necə təmin etdiyi aydın deyil və bu, alimlər arasında mübahisəlidir: təsadüfi bir sapma insanın seçiminə necə nəzarət verə bilər? Bu sual sonralar bütün libertar nəzəriyyələrə qarşı irəli sürülən “təsadüf etirazı”nın erkən formasına bənzəyir.',
          'How the swerve is supposed to secure freedom is unclear, and scholars disagree about it: how could a random deviation give a person control over a choice? The question resembles an early form of the “luck objection” later raised against every libertarian theory.',
        ),
        cite: ['sep-freewill'],
      },
    ],
    cite: ['lucretius', 'sep-freewill'],
  },
  {
    id: 'stoics',
    when: T('e.ə. III əsr', '3rd c. BCE'),
    year: -250,
    title: T('Stoiklər: hər şey səbəblidir, amma “bizdən asılı” olan var', 'The Stoics: everything is caused, yet some things are “up to us”'),
    person: 'epictetus',
    short: T('Xrisipp determinizmi qəbul edir, amma hərəkətin insanın öz mühakiməsindən çıxmasını azadlıq üçün kifayət sayır.', 'Chrysippus accepts determinism but holds that an act coming from the agent’s own judgement is enough for freedom.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Stoiklər bütün hadisələrin səbəblər zənciri ilə müəyyən olunduğunu qəbul edirdi. Buna baxmayaraq, onlar hərəkətin bizdən asılı ola biləcəyini deyirdi: əgər o, kənar məcburiyyətdən yox, insanın öz mühakiməsindən və razılığından çıxırsa. Ciceronun “Tale haqqında” əsəri Xrisippin bu fərqi izah etmək üçün işlətdiyi bənzətməni nəql edir: silindri itələmək onun hərəkətinin başlanğıcıdır, amma onun diyirlənməsi silindrin öz formasından asılıdır.',
          'The Stoics held that every event is fixed by a chain of causes. Even so, they said an act can be up to us — if it comes not from outside compulsion but from the agent’s own judgement and assent. Cicero’s *On Fate* reports the analogy Chrysippus used for this distinction: a push starts a cylinder moving, but its rolling depends on its own shape.',
        ),
        cite: ['cicero-fato', 'sep-freewill'],
      },
      {
        type: 'p',
        text: T(
          'Bu, tarixdə kompatibilizmin ən erkən aydın formalarından biri sayılır: vacib olan bizim determinə olunub-olunmamağımız deyil, necə determinə olunmağımızdır. Sonrakı stoik Epiktet “Kitabça”nı bizdən asılı olanla (mühakimə, istək, rədd) asılı olmayanı (bədən, mülk, şöhrət) ayırmaqla açır və həyat sənətini bu fərqə əsaslandırır.',
          'This is counted among the earliest clear forms of compatibilism: what matters is not whether we are determined but how. The later Stoic Epictetus opens the *Handbook* by separating what is up to us (judgement, desire, aversion) from what is not (body, property, reputation), and builds the art of living on that distinction.',
        ),
        cite: ['sep-freewill', 'epictetus-ench'],
      },
    ],
    cite: ['cicero-fato', 'epictetus-ench', 'sep-freewill'],
  },
  {
    id: 'augustine',
    when: T('IV–V əsrlər', '4th–5th c.'),
    year: 395,
    title: T('Avqustin: iradə, pislik və lütf', 'Augustine: will, evil and grace'),
    short: T('İradə özünü müəyyən edir, amma pis yönəlmiş istəklər insanı yaxşını istəməkdən saxlaya bilər.', 'The will determines itself, yet disordered desires can keep a person from willing the good.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Avqustin “İradənin azad seçimi haqqında” əsərində pisliyin mənbəyini Tanrıda yox, insanın iradəsində axtarır. Azad iradə onun üçün həm mənəvi məsuliyyətin, həm də pisliyin mümkünlüyünün şərtidir. Sonrakı əsərlərində o, insan iradəsinin günah ucbatından zəiflədiyini və həqiqi azadlığın ilahi lütf tələb etdiyini vurğulayır.',
          'In *On the Free Choice of the Will* Augustine looks for the source of evil not in God but in the human will. Free will is for him the condition both of moral responsibility and of the possibility of evil. In later works he stresses that the human will is weakened by sin and that true freedom requires divine grace.',
        ),
        cite: ['augustine-lib', 'sep-freewill'],
      },
      {
        type: 'p',
        text: T(
          'Avqustinin libertar, yoxsa kompatibilist olduğu tədqiqatçılar arasında mübahisəlidir. Onun irsi orta əsr xristian düşüncəsində iki sualı bir-birinə bağladı: insan azadlığı ilə ilahi qabaqcadan bilik və ilahi qüdrət necə uyuşur?',
          'Whether Augustine was a libertarian or a compatibilist is disputed among scholars. His legacy tied two questions together in medieval Christian thought: how does human freedom fit with divine foreknowledge and divine power?',
        ),
        cite: ['sep-freewill'],
      },
    ],
    cite: ['augustine-lib', 'sep-freewill'],
  },
  {
    id: 'kalam',
    when: T('IX–XII əsrlər', '9th–12th c.'),
    year: 1095,
    title: T('Kəlam mübahisəsi və Qəzali', 'The kalām debate and al-Ghazali'),
    person: 'ghazali',
    short: T('Mötəzilə insanı öz əməllərinin yaradıcısı sayır; Qəzali ilahi qüdrəti qorumaq üçün insan iradəsinin səbəbli olduğunu vurğulayır.', 'The Muʿtazila took humans to create their own acts; al-Ghazali, to safeguard divine power, stressed that human volition is caused.'),
    detail: [
      {
        type: 'p',
        text: T(
          'İslam ilahiyyatında (kəlamda) azadlıq sualı ilahi ədalət və ilahi qüdrət sualları ilə birlikdə müzakirə olunurdu. Mötəzilə alimləri insanın öz əməllərinin və onların bilavasitə nəticələrinin yeganə yaradıcısı olduğunu deyirdi: yalnız belə olduqda insanı əməllərinə görə mükafatlandırmaq və cəzalandırmaq ədalətli olar. Əşərilər isə hər şeyin Tanrının qüdrəti ilə baş verdiyini vurğulayırdı.',
          'In Islamic theology (kalām) the question of freedom was argued together with questions of divine justice and divine power. Muʿtazilite theologians held that humans are the sole creators of their own acts and their immediate effects: only then would it be just to reward and punish people for them. The Ashʿarites stressed that everything happens through God’s power.',
        ),
        cite: ['sep-ghazali'],
      },
      {
        type: 'p',
        text: T(
          'Qəzali “Filosofların təhafütü”nün 17-ci müzakirəsində odla pambığın yanması arasında zəruri əlaqəni inkar edir və yanmanın əsl fail səbəbinin Tanrı olduğunu deyir. Frenk Qriffelin oxunuşuna görə, Qəzalinin hədəfi səbəbiyyətin özü yox, zərurətdir. İnsan iradəsinə gəlincə, Qəzaliyə görə insan istəkləri, motivləri və inancları səbəblidir və insan ən yaxşı saydığını seçməyə məcburdur; azad seçim insanda yalnız bir təəssüratdır, Tanrının iradəsi isə həqiqətən azaddır. Qriffel bu mövqenin çətinliyini də qeyd edir: insan öz əməllərinin səbəbi deyilsə, Tanrının onu məsul tutması necə başa düşülməlidir?',
          'In the 17th discussion of *The Incoherence of the Philosophers* al-Ghazali denies a necessary connection between fire and the burning of cotton and says that God is the real efficient cause of the burning. On Frank Griffel’s reading, al-Ghazali’s target is necessity, not causation itself. As for the human will, al-Ghazali holds that human volitions, motives and beliefs are caused and that one is compelled to choose what one judges best; free choice is in humans only an impression, whereas God’s will is truly free. Griffel also notes the difficulty of this position: if humans do not cause their acts, how are we to understand God’s holding them responsible?',
        ),
        cite: ['sep-ghazali'],
      },
    ],
    cite: ['sep-ghazali'],
  },
  {
    id: 'aquinas',
    when: T('XIII əsr', '13th c.'),
    year: 1270,
    title: T('Tomas Akvinalı: iradə — rasional istək', 'Thomas Aquinas: the will as rational desire'),
    person: 'aquinas',
    short: T('İradə ümumi yaxşılığa yönəlib, amma konkret vasitələrə bağlı deyil; bəzi tədqiqatçılar onu kompatibilist kimi oxuyur.', 'The will aims at the good in general but is not fixed on particular means; some scholars read him as a compatibilist.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Akvinalıya görə iradə rasional istəkdir: o, ağlın yaxşı kimi təqdim etdiyinə yönəlir. İnsan xoşbəxtliyi zəruri olaraq istəyir, amma ona aparan konkret vasitələri zəruri olaraq istəmir — burada seçim üçün yer qalır.',
          'For Aquinas the will is rational desire: it tends towards what the intellect presents as good. A person necessarily wills happiness but does not necessarily will any particular means to it — and there lies the room for choice.',
        ),
        cite: ['sep-freewill'],
      },
      {
        type: 'p',
        text: T(
          'Lakin bütün şərait verildikdə insanın necə istədiyi müəyyən olunur kimi görünür, və bu, bəzi tədqiqatçıları Akvinalını kompatibilist kimi oxumağa sövq edir. Bu, sonrakı oxunuşdur; Akvinalının özü bu müasir terminlərdən istifadə etmirdi.',
          'Yet given the total circumstances, how one wills seems to be settled, and this leads some scholars to read Aquinas as a compatibilist. That is a later reading; Aquinas himself did not use these modern terms.',
        ),
        cite: ['sep-freewill'],
      },
    ],
    cite: ['sep-freewill'],
  },
  {
    id: 'hobbes',
    when: T('1651', '1651'),
    year: 1651,
    title: T('Hobbs: azadlıq — maneənin olmaması', 'Hobbes: liberty as the absence of impediments'),
    person: 'hobbes',
    short: T('Azad insan istədiyini etməyə heç nə ilə mane olunmayan insandır; istəyin özünün səbəbli olması buna zidd deyil.', 'A free person is one not hindered from doing what they will; that the will itself is caused does not conflict with this.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Hobbs “Leviafan”da azadlığı hərəkətə xarici maneələrin olmaması kimi müəyyənləşdirir. Su kanalda axır, çünki onu heç nə saxlamır; insan da istədiyini etməyə mane olunmadıqda azaddır. Bu tərifdə istəyin haradan gəldiyi azadlıq üçün əhəmiyyət daşımır.',
          'In *Leviathan* Hobbes defines liberty as the absence of external impediments to motion. Water flows down a channel because nothing stops it; a person is free when nothing prevents them from doing what they will. On this definition, where the will comes from does not matter for freedom.',
        ),
        cite: ['hobbes-lev', 'sep-compat'],
      },
      {
        type: 'p',
        text: T(
          'Hobbs tərif və cəzanı onların çəkindirici və islahedici təsiri ilə əsaslandırırdı. Bu xətt — “klassik kompatibilizm” — azadlığı məcburiyyətlə qarşılaşdırır, determinizmlə yox. Tənqidçilər sonralar soruşacaqdılar: bəs insanın istədiyi özü onun nəzarətindən kənar səbəblərin nəticəsidirsə?',
          'Hobbes justified praise and punishment by their deterrent and reforming effects. This line — “classical compatibilism” — contrasts freedom with compulsion, not with determinism. Critics would later ask: what if what a person wants is itself the result of causes beyond their control?',
        ),
        cite: ['sep-freewill', 'sep-compat'],
      },
    ],
    cite: ['hobbes-lev', 'sep-compat', 'sep-freewill'],
  },
  {
    id: 'spinoza',
    when: T('1677', '1677'),
    year: 1677,
    title: T('Spinoza: azadlıq təəssüratı', 'Spinoza: the impression of freedom'),
    person: 'spinoza',
    short: T('İnsanlar istəklərini bilir, onların səbəblərini isə bilmir — ona görə özlərini azad sanırlar.', 'People know their desires but not their causes — so they think themselves free.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Spinoza “Etika”da hər şeyin Tanrının (və ya təbiətin) zəruri təbiətindən çıxdığını müdafiə edir. Birinci hissənin Əlavəsində o, iradə azadlığı inamını bir cəhalətin nəticəsi kimi izah edir: insanlar istəklərinin fərqindədir, amma onları belə istəməyə sövq edən səbəbləri bilmirlər.',
          'In the *Ethics* Spinoza argues that everything follows from the necessary nature of God (or nature). In the Appendix to Part I he explains belief in free will as the result of ignorance: people are aware of their desires but do not know the causes that lead them to desire as they do.',
        ),
        cite: ['spinoza-ethics'],
      },
      {
        type: 'p',
        text: T(
          'Spinoza üçün bu, ümidsizlik deyil: həqiqi azadlıq səbəbsizlikdə yox, ehtirasların səbəblərini dərk etməkdə və ağıla uyğun yaşamaqdadır. Ona görə Spinozanı həm sərt determinizmin, həm də özünəməxsus bir kompatibilizmin sələfi kimi oxuyurlar.',
          'For Spinoza this is not despair: true freedom lies not in causelessness but in understanding the causes of the passions and living by reason. He is therefore read both as a forerunner of hard determinism and of a compatibilism of his own kind.',
        ),
        cite: ['spinoza-ethics'],
      },
    ],
    cite: ['spinoza-ethics'],
  },
  {
    id: 'hume',
    when: T('1748', '1748'),
    year: 1748,
    title: T('Hyum: azadlıq və zərurətin barışığı', 'Hume: reconciling liberty and necessity'),
    person: 'hume',
    short: T('Azadlıq istəsək hərəkət etmək, istəməsək etməmək gücüdür; bu, zərurətlə uyuşur.', 'Liberty is the power of acting or not acting according to the determinations of the will; it fits with necessity.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Hyum “İnsan idrakı haqqında tədqiqat”ın VIII bölməsində mübahisənin böyük ölçüdə sözlər üstündə getdiyini iddia edir. “Zərurət” dedikdə o, motivlər və hərəkətlər arasında müşahidə etdiyimiz müntəzəm əlaqəni nəzərdə tutur; “azadlıq” dedikdə isə iradənin qərarına uyğun hərəkət etmək və ya etməmək gücünü. Belə başa düşüldükdə, iki anlayış bir-birinə zidd deyil.',
          'In Section VIII of the *Enquiry Concerning Human Understanding* Hume argues that the dispute is largely verbal. By “necessity” he means the regular connection we observe between motives and actions; by “liberty”, a power of acting or not acting according to the determinations of the will. Understood this way, the two do not conflict.',
        ),
        cite: ['hume-enq'],
      },
      {
        type: 'p',
        text: T(
          'Hyumun yanaşması “başqa cür edə bilərdim” ifadəsinin şərti təhlilinə yol açdı: “istəsəydim, başqa cür edərdim”. Tənqidçilər bu təhlilə qarşı nümunələr gətirdilər: insan psixoloji səbəbdən başqa cür istəyə bilmirsə, şərti cümlə doğru qalsa da, o, həqiqətən başqa cür edə bilərdimi?',
          'Hume’s approach opened the way to a conditional analysis of “could have done otherwise”: “had I wanted to, I would have done otherwise”. Critics gave counterexamples: if a person is psychologically unable to want otherwise, could they really have done otherwise, even though the conditional is true?',
        ),
        cite: ['sep-compat'],
      },
    ],
    cite: ['hume-enq', 'sep-compat'],
  },
  {
    id: 'reid-kant',
    when: T('1781–1788', '1781–1788'),
    year: 1785,
    title: T('Reid və Kant: kompatibilizmə etiraz', 'Reid and Kant: objecting to compatibilism'),
    person: 'kant',
    short: T('Reid azad hərəkətin səbəbini agentin özündə görür; Kanta görə həqiqi azadlıq başqa cür iradə edə bilməyi tələb edir.', 'Reid locates the cause of a free act in the agent; for Kant, real freedom requires being able to will otherwise.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Şotland filosofu Tomas Reid “İnsan ağlının fəal gücləri haqqında oçerklər”də (1788) azad hərəkətin səbəbinin hadisələr deyil, agentin özü olduğunu müdafiə etdi. Bu, sonralar “agent-səbəbiyyət” adlanan libertar nəzəriyyənin klassik mənbəyidir.',
          'The Scottish philosopher Thomas Reid argued in his *Essays on the Active Powers of the Human Mind* (1788) that the cause of a free act is not an event but the agent. This is the classic source of the libertarian theory later called “agent causation”.',
        ),
        cite: ['reid-active', 'sep-incompat'],
      },
      {
        type: 'p',
        text: T(
          'Kant həqiqi azadlığın insanın sadəcə istədiyini etməsindən daha çoxunu tələb etdiyini düşünürdü: insan başqa cür iradə edə bilməlidir. Ona görə Kant kompatibilist təhlilləri yetərsiz saydı. “Praktik ağlın tənqidi”ndə o, azadlığı mənəvi qanunun şərti kimi təqdim edir: mənəvi borcu dərk etməyimiz azad olduğumuzu fərz etməyi tələb edir, hətta azadlığı nəzəri olaraq sübut edə bilməsək də.',
          'Kant thought that real freedom requires more than doing what one wants: one must be able to will otherwise. So he judged compatibilist analyses inadequate. In the *Critique of Practical Reason* he presents freedom as the condition of the moral law: our awareness of moral obligation requires us to take ourselves to be free, even though freedom cannot be proved theoretically.',
        ),
        cite: ['sep-freewill', 'kant-kpv'],
      },
    ],
    cite: ['reid-active', 'kant-kpv', 'sep-freewill', 'sep-incompat'],
  },
  {
    id: 'laplace',
    when: T('1814', '1814'),
    year: 1814,
    title: T('Laplasın cini', 'Laplace’s demon'),
    short: T('Bir anda bütün qüvvələri və mövqeləri bilən zəka üçün gələcək də keçmiş kimi aydın olardı.', 'For an intellect knowing every force and position at one instant, the future would be as clear as the past.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Laplas “Ehtimallar haqqında fəlsəfi oçerk”in girişində təbiəti hərəkətə gətirən bütün qüvvələri və bütün varlıqların vəziyyətini bir anda bilən və bu məlumatı təhlil edə bilən bir zəka təsəvvür edir: belə bir zəka üçün heç nə qeyri-müəyyən olmazdı. Bu obraz sonralar “Laplasın cini” adlandı və klassik mexanikanın determinizminin simvoluna çevrildi.',
          'In the introduction to his *Philosophical Essay on Probabilities* Laplace imagines an intellect that at one instant knows all the forces that move nature and the state of every being, and can analyse that data: for it, nothing would be uncertain. The image was later called “Laplace’s demon” and became a symbol of the determinism of classical mechanics.',
        ),
        cite: ['laplace', 'sep-determinism'],
      },
      {
        type: 'p',
        text: T(
          'Karl Hofer qeyd edir ki, azadlıq üçün əsl narahatlıq kiminsə hərəkətlərimizi qabaqcadan hesablaya bilməsi deyil, uzaq keçmişin vəziyyətlərini indiki seçimlərimizlə birləşdirən fiziki zərurətin mövcud olmasıdır. Proqnoz bilik məsələsidir; determinizm dünyanın quruluşu məsələsi.',
          'Carl Hoefer notes that the real worry for freedom is not that someone could calculate our actions in advance but that physical necessity links far-past states to our present choices. Prediction is a matter of knowledge; determinism is a matter of how the world is.',
        ),
        cite: ['sep-determinism'],
      },
    ],
    cite: ['laplace', 'sep-determinism'],
  },
  {
    id: 'sartre',
    when: T('1946', '1946'),
    year: 1946,
    title: T('Sartr: azad olmağa məhkumuq', 'Sartre: condemned to be free'),
    person: 'sartre',
    short: T('İnsanın əvvəlcədən verilmiş mahiyyəti yoxdur; o, seçimləri ilə özünü yaradır və bunun məsuliyyətini daşıyır.', 'There is no human essence given in advance; a person makes themselves through their choices and bears the responsibility for it.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Sartr “Ekzistensializm humanizmdir” mühazirəsində insan üçün “varlığın mahiyyətdən əvvəl gəldiyini” deyir: insan əvvəlcə mövcuddur, sonra öz seçimləri ilə nə olacağını müəyyən edir. Bu səbəbdən o, öz seçimlərinə görə tam məsuliyyət daşıyır və bu məsuliyyətdən qaça bilməz — Sartrın ifadəsi ilə, azad olmağa məhkumdur.',
          'In the lecture *Existentialism Is a Humanism* Sartre says that for humans “existence precedes essence”: a person first exists and then defines what they will be through their choices. For that reason they bear full responsibility for those choices and cannot escape it — in Sartre’s phrase, they are condemned to be free.',
        ),
        cite: ['sartre-eh'],
      },
      {
        type: 'p',
        text: T(
          'Sartrın mövqeyi çox vaxt libertar azadlığın ən radikal ifadəsi kimi oxunur, amma onun məqsədi təbiət qanunları haqqında metafizik nəzəriyyə qurmaq deyil, insan varlığının təcrübəsini təsvir etmək idi. Bu səbəbdən onu analitik fəlsəfənin terminləri ilə təsnif etmək ehtiyat tələb edir.',
          'Sartre’s position is often read as the most radical statement of libertarian freedom, but his aim was not a metaphysical theory about the laws of nature; it was to describe the experience of human existence. Classifying him in the terms of analytic philosophy therefore calls for care.',
        ),
      },
    ],
    cite: ['sartre-eh'],
  },
  {
    id: 'strawson',
    when: T('1962', '1962'),
    year: 1962,
    title: T('P. F. Stroson: “Azadlıq və inciklik”', 'P. F. Strawson: “Freedom and Resentment”'),
    short: T('Məsuliyyət metafizikada yox, insanlararası həyatın reaktiv münasibətlərində kök salıb.', 'Responsibility is rooted not in metaphysics but in the reactive attitudes of interpersonal life.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Stroson mübahisənin istiqamətini dəyişdi. O, soruşmağı təklif etdi: determinizm haqqında nəzəri bir kəşf həqiqətən incikliyi, minnətdarlığı, bağışlamağı tərk etməyimizi tələb edərdimi? Onun cavabı ondan ibarət idi ki, bu münasibətlər insanlar arasındakı həyata o qədər dərindən hörülüb ki, onları ümumi bir nəzəriyyə naminə tərk etmək praktik olaraq ağlasığmazdır.',
          'Strawson changed the direction of the debate. He asked: would a theoretical discovery about determinism really require us to give up resentment, gratitude and forgiveness? His answer was that these attitudes are so deeply woven into life among people that giving them up for the sake of a general theory is practically inconceivable.',
        ),
        cite: ['strawson-62', 'sep-compat'],
      },
      {
        type: 'p',
        text: T(
          'Strosona görə biz konkret hallarda reaktiv münasibətləri dayandırırıq — məsələn, insan bilmədən zərər vurduqda və ya ağır xəstə olduqda. Amma bu istisnalar determinizmin ümumi doğruluğundan çıxmır. Onun məqaləsi müasir kompatibilizmin ən təsirli mətnlərindən biridir.',
          'For Strawson we do suspend reactive attitudes in particular cases — when someone causes harm unknowingly, or is seriously ill. But those exceptions do not follow from the general truth of determinism. His paper is among the most influential texts of contemporary compatibilism.',
        ),
        cite: ['strawson-62', 'iep-freewill'],
      },
    ],
    cite: ['strawson-62', 'sep-compat', 'iep-freewill'],
  },
  {
    id: 'frankfurt',
    when: T('1969–1971', '1969–1971'),
    year: 1969,
    title: T('Frankfurt: alternativ imkanlar və ikinci dərəcəli istəklər', 'Frankfurt: alternative possibilities and second-order desires'),
    short: T('Başqa cür edə bilməyən insan da məsul ola bilər; azadlıq istəklərimizlə özümüzü eyniləşdirməyimizdədir.', 'Someone who could not have done otherwise may still be responsible; freedom lies in identifying with our desires.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Harri Frankfurt 1969-cu il məqaləsində alternativ imkanlar prinsipinə qarşı əks-nümunə təklif etdi: gizli bir mexanizm insanın başqa cür seçməsinin qarşısını alardı, amma insan öz səbəbləri ilə həmin seçimi özü etdiyi üçün mexanizm heç vaxt işə düşmür. İnsan başqa cür edə bilməzdi, amma intuisiyamız onu məsul sayır.',
          'In his 1969 paper Harry Frankfurt offered a counterexample to the principle of alternative possibilities: a hidden mechanism would have prevented the person from choosing otherwise, but since the person makes that very choice for their own reasons, the mechanism never acts. The person could not have done otherwise, yet intuitively they are responsible.',
        ),
        cite: ['frankfurt-69', 'iep-freewill'],
      },
      {
        type: 'p',
        text: T(
          '1971-ci il məqaləsində Frankfurt iyerarxik nəzəriyyə irəli sürdü: insan azad hərəkət edir, əgər onu hərəkətə gətirən istək onun ikinci dərəcəli iradəsi ilə — hansı istəklə hərəkət etmək istədiyi ilə — üst-üstə düşürsə. Narkotikdən asılı olmaq istəməyən asılı insan azad deyil, öz asılılığını qəbul edən isə azaddır. Tənqidçilər iki problem göstərdi: niyə ikinci dərəcəli istəklərin özü xüsusi səlahiyyətə malik olmalıdır, və bu istəklər manipulyasiya ilə yaradılıbsa nə olacaq?',
          'In his 1971 paper Frankfurt proposed a hierarchical theory: a person acts freely when the desire that moves them matches their second-order volition — the desire they want to act on. The unwilling addict is not free; the willing addict is. Critics raised two problems: why should second-order desires have special authority, and what if they were produced by manipulation?',
        ),
        cite: ['frankfurt-71', 'sep-compat'],
      },
    ],
    cite: ['frankfurt-69', 'frankfurt-71', 'sep-compat'],
  },
  {
    id: 'consequence',
    when: T('1966–1983', '1966–1983'),
    year: 1983,
    title: T('Nəticə arqumenti', 'The Consequence Argument'),
    short: T('Keçmiş və təbiət qanunları bizdən asılı deyilsə, onların nəticələri də bizdən asılı deyil.', 'If the past and the laws of nature are not up to us, neither are their consequences.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Karl Cinet (1966) və daha sonra Piter van İnvagen (“Azad iradə haqqında esse”, 1983) inkompatibilizmin ən təsirli arqumentini formalaşdırdılar. Arqumentin gücü onun sadəliyindədir: determinizm doğrudursa, hərəkətlərimiz təbiət qanunlarının və uzaq keçmiş hadisələrin nəticəsidir, onlar isə bizdən asılı deyil.',
          'Carl Ginet (1966) and later Peter van Inwagen (*An Essay on Free Will*, 1983) formulated the most influential argument for incompatibilism. Its force lies in its simplicity: if determinism is true, our acts are consequences of the laws of nature and of events in the remote past, and these are not up to us.',
        ),
        cite: ['sep-compat', 'vaninwagen'],
      },
      {
        type: 'p',
        text: T(
          'Arqument kompatibilistləri “başqa cür edə bilmək” imkanının determinizmlə necə uyuşduğunu daha dəqiq izah etməyə məcbur etdi. Onun müzakirəsi əsasən bir məntiqi qayda — “seçimsizliyin ötürülməsi” prinsipi — ətrafında gedir; bax: Arqumentlər bölməsi.',
          'The argument forced compatibilists to explain more precisely how the ability to do otherwise fits with determinism. Its discussion turns mainly on one logical rule — the principle that “no choice” is transferred; see the Arguments section.',
        ),
        cite: ['iep-freewill'],
      },
    ],
    cite: ['vaninwagen', 'sep-compat', 'iep-freewill'],
  },
  {
    id: 'libet',
    when: T('1983', '1983'),
    year: 1984,
    title: T('Libet təcrübələri', 'The Libet experiments'),
    short: T('Hazırlıq potensialı şüurlu niyyətdən əvvəl başlayır kimi görünür; nəticənin şərhi mübahisəlidir.', 'The readiness potential seems to begin before conscious intention; how to interpret this is disputed.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Benjamin Libet və həmkarları iştirakçılardan istədikləri anda biləklərini hərəkət etdirmələrini və hərəkət etmək istəyini ilk dəfə hiss etdikləri anı xüsusi saata görə qeyd etmələrini xahiş etdilər. Bildirilən şüurlu niyyət hərəkətdən təxminən 200 millisaniyə əvvəl, ölçülən hazırlıq potensialının başlanğıcından isə təxminən 350–400 millisaniyə sonra gəlirdi.',
          'Benjamin Libet and colleagues asked participants to move their wrist whenever they wished and to note, by a special clock, the moment they first felt the urge to move. The reported conscious intention came about 200 milliseconds before the movement, but about 350–400 milliseconds after the onset of the measured readiness potential.',
        ),
        cite: ['libet-83', 'sep-skeptic'],
      },
      {
        type: 'p',
        text: T(
          'Bəziləri buradan şüurlu niyyətin hərəkətin əsl səbəbi ola bilmədiyi nəticəsini çıxardı. Lakin hazırlıq potensialının nəyi əks etdirdiyi, saat metodunun etibarlılığı və laboratoriya şəraitində barmaq hərəkətinin mənəvi seçimlərə aid olub-olmaması ciddi tənqid olundu; bax: Elmi perspektivlər bölməsi.',
          'Some concluded that conscious intention cannot be the real cause of action. But what the readiness potential reflects, the reliability of the clock method, and whether a finger movement in a laboratory bears on moral choices were all seriously criticised; see the Scientific perspectives section.',
        ),
        cite: ['sep-skeptic'],
      },
    ],
    cite: ['libet-83', 'sep-skeptic'],
  },
  {
    id: 'basic',
    when: T('1994', '1994'),
    year: 1994,
    title: T('Qalen Stroson: Əsas arqument', 'Galen Strawson: the Basic Argument'),
    short: T('Məsuliyyət özünün səbəbi olmağı tələb edir; heç kim özünün səbəbi ola bilməz.', 'Responsibility would require being the cause of oneself; no one can be.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Qalen Stroson (P. F. Strosonun oğlu) determinizmin doğru olub-olmamasından asılı olmayan bir arqument təklif etdi. İnsan necə hərəkət etdiyinə görə həqiqətən məsul olmaq üçün öz psixi quruluşuna görə də məsul olmalıdır; bunun üçün isə o, bu quruluşu özü seçməli idi, seçmək üçün isə artıq müəyyən seçim prinsiplərinə malik olmalı idi və s. Sonsuz geriləmə yaranır.',
          'Galen Strawson (the son of P. F. Strawson) offered an argument that does not depend on whether determinism is true. To be truly responsible for how one acts, one would have to be responsible for how one is mentally; for that, one would have had to choose it, and to choose it one would already need principles of choice, and so on. An infinite regress opens up.',
        ),
        cite: ['gstrawson-94', 'sep-skeptic'],
      },
      {
        type: 'p',
        text: T(
          'Arqument kompatibilizmə də, libertarizmə də eyni dərəcədə yönəlib və müasir məsuliyyət skeptisizminin əsas mətnlərindən biridir.',
          'The argument is aimed equally at compatibilism and libertarianism and is one of the key texts of contemporary scepticism about responsibility.',
        ),
        cite: ['sep-skeptic'],
      },
    ],
    cite: ['gstrawson-94', 'sep-skeptic'],
  },
  {
    id: 'kane',
    when: T('1996–1998', '1996–1998'),
    year: 1997,
    title: T('Keyn, Fişer və Revizza: iki yeni nəzəriyyə', 'Kane, Fischer and Ravizza: two new theories'),
    short: T('Keyn hadisə-səbəbi libertarizm, Fişer və Revizza isə səbəblərə həssaslıq kompatibilizmi təklif edir.', 'Kane proposes event-causal libertarianism; Fischer and Ravizza a reasons-responsiveness compatibilism.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Robert Keyn “Azad iradənin əhəmiyyəti”ndə (1996) indeterminizmi mənəvi münaqişə anlarına yerləşdirdi: insan bir-birinə zidd motivlər arasında qaldıqda onun “iradə səyləri” qeyri-müəyyən olur, və hansı nəticə baş versə də, o, insanın öz səyinin nəticəsidir. Keyn bu yolla həm alternativ imkanları, həm də nəzarəti qorumağa çalışır.',
          'In *The Significance of Free Will* (1996) Robert Kane placed indeterminism in moments of moral conflict: when a person is torn between competing motives, their “efforts of will” are indeterminate, and whichever outcome occurs is the result of the person’s own effort. In this way Kane tries to keep both alternative possibilities and control.',
        ),
        cite: ['kane-96', 'sep-incompat'],
      },
      {
        type: 'p',
        text: T(
          'Con Martin Fişer və Mark Revizza (“Məsuliyyət və nəzarət”, 1998) isə məsuliyyət üçün başqa cür etmək imkanının (tənzimləyici nəzarətin) yox, “istiqamətləndirici nəzarətin” lazım olduğunu müdafiə etdilər: hərəkəti doğuran mexanizm səbəblərə həssas olmalı və insanın özünə məxsus olmalıdır. Bu nəzarət determinizmlə uyuşur.',
          'John Martin Fischer and Mark Ravizza (*Responsibility and Control*, 1998) argued that responsibility requires not the ability to do otherwise (regulative control) but “guidance control”: the mechanism that produces the act must be responsive to reasons and the agent’s own. This control fits with determinism.',
        ),
        cite: ['fischer-ravizza', 'sep-compat'],
      },
    ],
    cite: ['kane-96', 'fischer-ravizza', 'sep-incompat', 'sep-compat'],
  },
  {
    id: 'pereboom',
    when: T('2001–2014', '2001–2014'),
    year: 2005,
    title: T('Perebum: sərt inkompatibilizm', 'Pereboom: hard incompatibilism'),
    short: T('Dünya determinə olunsa da, olunmasa da, əsaslı layiqlik mənasında məsuliyyət yoxdur — və həyat bunsuz da mənalı ola bilər.', 'Whether or not the world is determined, there is no basic-desert responsibility — and life can be meaningful without it.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Derk Perebum “Azad iradəsiz yaşamaq”da (2001) dörd hal arqumentini təklif etdi: manipulyasiya olunmuş insan məsul deyilsə, adi determinə olunmuş insan da məsul deyil, çünki aralarında prinsipial fərq yoxdur. O, libertarizmi də rədd edir: hadisə-səbəbi variantlar təsadüf problemi ilə, agent-səbəbi variantlar isə fizika ilə çətinlik yaşayır.',
          'In *Living Without Free Will* (2001) Derk Pereboom offered the four-case argument: if a manipulated person is not responsible, an ordinary determined person is not either, because there is no principled difference between them. He rejects libertarianism too: event-causal versions face the problem of luck, agent-causal versions difficulties with physics.',
        ),
        cite: ['pereboom-01', 'sep-skeptic'],
      },
      {
        type: 'p',
        text: T(
          'Perebum skeptisizmin praktik nəticələrini də işləyib hazırladı: əsaslı layiqlik olmadan da qınaq gələcəyə yönəlmiş məqsədlərlə (xəbərdarlıq, barışıq, mənəvi inkişaf) əsaslandırıla bilər, və təhlükəli insanların təcrid olunması karantin modelinə uyğun şəkildə qoruma hüququna söykənə bilər. “Azad iradə, agentlik və həyatın mənası”nda (2014) o, bu baxışın həyatın mənasını məhv etmədiyini müdafiə edir.',
          'Pereboom also worked out the practical consequences of scepticism: without basic desert, blame can still be justified by forward-looking aims (warning, reconciliation, moral formation), and the confinement of dangerous people can rest on the right of protection, on the quarantine model. In *Free Will, Agency, and Meaning in Life* (2014) he argues that this view does not destroy the meaning of life.',
        ),
        cite: ['sep-skeptic', 'pereboom-14'],
      },
    ],
    cite: ['pereboom-01', 'pereboom-14', 'sep-skeptic'],
  },
  {
    id: 'neuro',
    when: T('2008–2012', '2008–2012'),
    year: 2010,
    title: T('Yeni neyroelm: proqnoz və onun tənqidi', 'New neuroscience: prediction and its critics'),
    short: T('Beyin fəallığı seçimi şanstan yaxşı proqnozlaşdırır; başqa bir model isə hazırlıq potensialını təsadüfi dalğalanmaların cəmi kimi izah edir.', 'Brain activity predicts a choice better than chance; another model explains the readiness potential as an accumulation of random fluctuations.'),
    detail: [
      {
        type: 'p',
        text: T(
          'Sun, Brass, Hayntse və Haynes (2008) funksional MRT ilə göstərdilər ki, iştirakçının iki düymədən hansını seçəcəyi onun qərarı şüurlu bildirməsindən bir neçə saniyə əvvəl beyin fəallığından şansdan bir qədər yüksək dəqiqliklə proqnozlaşdırıla bilir. Şurqer, Sitt və Dehaene (2012) isə hazırlıq potensialının hərəkətə qabaqcadan hazırlığı yox, sinir fəallığının təsadüfi dalğalanmalarının hədd səviyyəyə çatmasını əks etdirə biləcəyini göstərən model təklif etdilər.',
          'Soon, Brass, Heinze and Haynes (2008) used functional MRI to show that which of two buttons a participant would choose could be predicted from brain activity, somewhat better than chance, several seconds before the participant consciously reported the decision. Schurger, Sitt and Dehaene (2012) proposed a model on which the readiness potential may reflect not advance preparation for movement but random fluctuations of neural activity crossing a threshold.',
        ),
        cite: ['soon-08', 'schurger-12'],
      },
      {
        type: 'p',
        text: T(
          'Bu nəticələr fəlsəfi mübahisəni bağlamadı, əksinə, empirik faktla fəlsəfi nəticə arasındakı fərqi daha aydın etdi; bax: Elmi perspektivlər bölməsi.',
          'These results did not close the philosophical debate; rather, they made the gap between empirical fact and philosophical conclusion clearer; see the Scientific perspectives section.',
        ),
      },
    ],
    cite: ['soon-08', 'schurger-12'],
  },
]
