import { T } from '../../profiles/text'
import type { PositionEntry } from '../types'

export const positions: PositionEntry[] = [
  {
    id: 'compatibilism',
    name: T('Kompatibilizm', 'Compatibilism'),
    thesis: T('Azad iradə determinizmlə uyuşur: azadlıq səbəbsizlik deyil, insanın öz səbəbləri ilə hərəkət etməsidir.', 'Free will is compatible with determinism: freedom is not the absence of causes but acting from one’s own reasons.'),
    intro: T(
      'Kompatibilistlər üçün azadlığın əksi səbəbiyyət yox, məcburiyyət, manipulyasiya və ya ağıl qabiliyyətinin olmamasıdır. Kimsə səni silah gücü ilə məcbur edirsə, azad deyilsən; öz dəyərlərinə və mülahizələrinə əsasən qərar verirsənsə, azadsan — bu dəyərlərin özünün səbəbləri olsa belə. Bu, bu gün filosoflar arasında ən geniş yayılmış mövqedir, lakin onun müxtəlif formaları bir-birindən ciddi fərqlənir.',
      'For compatibilists the opposite of freedom is not causation but compulsion, manipulation, or a lack of rational capacity. If someone forces you at gunpoint, you are not free; if you decide from your own values and reasoning, you are — even if those values have causes. It is the most widespread position among philosophers today, but its forms differ considerably.',
    ),
    assumptions: [
      T('Azadlıq üçün vacib olan hərəkətin necə doğulduğudur, onun səbəbsiz olması deyil.', 'What matters for freedom is how an act comes about, not whether it is uncaused.'),
      T('“Başqa cür edə bilmək” determinizmlə uyuşan mənada başa düşülə bilər — və ya məsuliyyət üçün ümumiyyətlə lazım deyil.', '“Being able to do otherwise” can be understood in a sense compatible with determinism — or is not needed for responsibility at all.'),
      T('Məsuliyyət praktikalarımız (tərif, qınaq, bağışlama) metafizik bir kəşfdən asılı olmamalıdır.', 'Our practices of responsibility (praise, blame, forgiveness) should not hang on a metaphysical discovery.'),
    ],
    people: ['hobbes', 'hume', 'epictetus'],
    detail: [
      {
        id: 'definition',
        title: T('Tam tərif', 'Full definition'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Kompatibilizm iki iddiadan ibarətdir. Birincisi konseptual iddiadır: determinizmin doğru olması azad iradənin və mənəvi məsuliyyətin mövcudluğunu istisna etmir. İkincisi, əksər kompatibilistlərin əlavə etdiyi faktik iddiadır: insanların çoxu, çox vaxt, azad hərəkət edir. Kompatibilizm determinizmin doğru olduğunu iddia etmək məcburiyyətində deyil — o, yalnız determinizm doğru olsa belə azadlığın itməyəcəyini deyir.',
              'Compatibilism consists of two claims. The first is conceptual: the truth of determinism does not rule out free will and moral responsibility. The second, which most compatibilists add, is factual: most people, much of the time, act freely. Compatibilism need not claim that determinism is true — only that freedom would survive if it were.',
            ),
            cite: ['sep-compat'],
          },
        ],
      },
      {
        id: 'development',
        title: T('Tarixi inkişaf', 'Historical development'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Stoiklər hər şeyin səbəbli olduğunu qəbul edib, hərəkətin insanın öz mühakiməsindən çıxmasını azadlıq üçün kifayət saydılar. Hobbs azadlığı xarici maneələrin olmaması kimi, Hyum isə iradəyə uyğun hərəkət etmək gücü kimi təyin etdi. Bu “klassik kompatibilizm” XX əsrin ortalarında ciddi tənqidlə qarşılaşdı: əgər insan başqa cür istəyə bilmirsə, “istəsəydi, başqa cür edərdi” cümləsi onun azad olduğunu göstərmir.',
              'The Stoics accepted that everything is caused and held that an act’s coming from the agent’s own judgement is enough for freedom. Hobbes defined liberty as the absence of external impediments, Hume as the power to act according to the will. This “classical compatibilism” met serious criticism in the mid-twentieth century: if a person cannot want otherwise, “had they wanted to, they would have done otherwise” does not show that they are free.',
            ),
            cite: ['sep-freewill', 'sep-compat'],
          },
          {
            type: 'p',
            text: T(
              'Müasir kompatibilizm bu tənqidə üç yolla cavab verdi. Stroson məsuliyyəti reaktiv münasibətlərə əsaslandırdı. Frankfurt alternativ imkanların məsuliyyət üçün lazım olmadığını iddia etdi və azadlığı istəklərin iyerarxiyası ilə izah etdi. Fişer və Revizza isə azadlığı hərəkəti doğuran mexanizmin səbəblərə həssaslığı ilə əlaqələndirdilər.',
              'Contemporary compatibilism answered this criticism in three ways. Strawson grounded responsibility in the reactive attitudes. Frankfurt argued that alternative possibilities are not needed for responsibility and explained freedom by a hierarchy of desires. Fischer and Ravizza tied freedom to the reasons-responsiveness of the mechanism that produces the act.',
            ),
            cite: ['strawson-62', 'frankfurt-69', 'frankfurt-71', 'fischer-ravizza'],
          },
        ],
      },
      {
        id: 'variants',
        title: T('Əsas variantlar', 'Important variants'),
        blocks: [
          {
            type: 'table',
            caption: T('Kompatibilizmin əsas formaları', 'The main forms of compatibilism'),
            head: [T('Variant', 'Variant'), T('Azadlıq nədir?', 'What is freedom?'), T('Əsas çətinlik', 'Main difficulty')],
            rows: [
              [T('Klassik (Hobbs, Hyum)', 'Classical (Hobbes, Hume)'), T('İstədiyini etməyə mane olunmamaq', 'Not being prevented from doing what one wants'), T('İstəyin özü manipulyasiya və ya xəstəlik nəticəsi ola bilər', 'The wanting itself may come from manipulation or illness')],
              [T('İyerarxik (Frankfurt)', 'Hierarchical (Frankfurt)'), T('Hərəkətə gətirən istəyin ikinci dərəcəli iradəyə uyğun olması', 'The moving desire matching one’s second-order volition'), T('Niyə məhz ikinci dərəcə həlledicidir; regress', 'Why the second order is decisive; regress')],
              [T('Səbəblərə həssaslıq (Fişer, Revizza)', 'Reasons-responsiveness (Fischer, Ravizza)'), T('Hərəkəti doğuran mexanizmin səbəblərə həssas və insana məxsus olması', 'The act-producing mechanism being responsive to reasons and the agent’s own'), T('“Məxsusluq” şərtinin manipulyasiyanı necə istisna etdiyi', 'How the “ownership” condition rules out manipulation')],
              [T('Reaktiv münasibətlər (Stroson)', 'Reactive attitudes (Strawson)'), T('Məsuliyyət insanlararası praktikada formalaşır', 'Responsibility is constituted in interpersonal practice'), T('Praktikanın özünün haqlı olub-olmadığını necə bilək', 'How we know the practice itself is justified')],
            ],
            cite: ['sep-compat'],
          },
        ],
      },
      {
        id: 'implications',
        title: T('Fəlsəfi nəticələr', 'Philosophical implications'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Kompatibilizm doğrudursa, fizika determinizmi təsdiq etsə belə, hüquq və əxlaq praktikalarımızın əsası dəyişmir. Məhkəmənin soruşduğu suallar — insan bilirdimi, məcbur idimi, hərəkətinə nəzarət edə bilirdimi — azadlıq haqqında düzgün suallar olaraq qalır. Bu mövqe həm də elmi dünyagörüşü ilə insanın özünü fəal agent kimi görməsini barışdırmağa çalışır.',
              'If compatibilism is true, our legal and moral practices keep their basis even if physics confirms determinism. The questions a court asks — did the person know, were they forced, could they control their action — remain the right questions about freedom. The position also tries to reconcile a scientific picture of the world with our seeing ourselves as active agents.',
            ),
          },
        ],
      },
      {
        id: 'objections',
        title: T('Əsas etirazlar və mümkün cavablar', 'Main objections and possible replies'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Ən güclü etirazlar Nəticə arqumenti və manipulyasiya arqumentidir. Birincisi deyir ki, keçmiş və qanunlar bizdən asılı deyilsə, onların nəticələri də bizdən asılı deyil. İkincisi deyir ki, kompatibilistin bütün şərtlərini ödəyən, amma neyroloqlar tərəfindən proqramlaşdırılmış insan məsul deyil, adi determinə olunmuş insan isə ondan prinsipial olaraq fərqlənmir. Kompatibilistlər ya manipulyasiya olunmuş insanın da məsul olduğunu (“sərt” cavab), ya da onun tarixində məsuliyyəti pozan bir fərq olduğunu (“yumşaq” cavab) deyirlər.',
              'The strongest objections are the Consequence Argument and the manipulation argument. The first says that if the past and the laws are not up to us, neither are their consequences. The second says that someone who meets all the compatibilist’s conditions but was programmed by neuroscientists is not responsible, and an ordinary determined person does not differ from them in principle. Compatibilists reply either that the manipulated person is responsible too (a “hard-line” reply) or that their history contains a difference that undermines responsibility (a “soft-line” reply).',
            ),
            cite: ['sep-compat', 'sep-skeptic'],
          },
        ],
      },
    ],
    academic: [
      {
        type: 'p',
        text: T(
          'Müasir ədəbiyyatda “tənzimləyici nəzarət” (alternativ yollar arasında seçmək) ilə “istiqamətləndirici nəzarət” (faktiki yolu öz səbəbləri ilə idarə etmək) arasındakı fərq həlledici rol oynayır. Fişer kompatibilizmini bəzən “yarı-kompatibilizm” adlandırır: determinizm tənzimləyici nəzarəti istisna edə bilər, amma məsuliyyət üçün lazım olan istiqamətləndirici nəzarəti yox.',
          'In the contemporary literature the distinction between “regulative control” (choosing between alternative paths) and “guidance control” (steering the actual path by one’s own reasons) is decisive. Fischer sometimes calls his view “semicompatibilism”: determinism may rule out regulative control, but not the guidance control responsibility needs.',
        ),
        cite: ['sep-compat', 'fischer-ravizza'],
      },
      {
        type: 'p',
        text: T(
          'Deniel Dennet (“Dirsək yeri”, 1984) bir qədər fərqli istiqamətdə arqumentləşdirir ki, inkompatibilistlərin tələb etdiyi azadlıq heç kimin həqiqətən istəməyə dəyər bir şey deyil; əhəmiyyətli olan, ağıllı varlıqların düşünüb-daşınma və özünü idarə etmə qabiliyyətidir.',
          'Daniel Dennett (*Elbow Room*, 1984) argues in a somewhat different direction that the freedom incompatibilists demand is not something anyone really has reason to want; what matters is the capacity of rational beings for deliberation and self-control.',
        ),
        cite: ['dennett-84', 'sep-compat'],
      },
    ],
    cite: ['sep-compat'],
  },
  {
    id: 'libertarianism',
    name: T('Libertar azad iradə', 'Libertarian free will'),
    thesis: T('Azad iradə determinizmlə uyuşmur, amma bizim azad iradəmiz var; deməli, bəzi seçimlər əvvəlki səbəblərlə tam müəyyən olunmur.', 'Free will is incompatible with determinism, but we have it; so some choices are not fully fixed by earlier causes.'),
    intro: T(
      'Libertarlar azadlıq təcrübəmizi ciddi qəbul edir: qarşımızda həqiqətən bir neçə yol açıqdır və hansının seçiləcəyi əvvəlcədən müəyyən olunmayıb. Onlar həm alternativ imkanları, həm də insanın öz hərəkətinin son mənbəyi olmasını qorumaq istəyir. Bunun qiyməti ondadır ki, libertar nəzəriyyə determinə olunmamış seçimin təsadüfdən necə fərqləndiyini izah etməlidir.',
      'Libertarians take our experience of freedom seriously: several paths really are open, and which will be taken is not settled in advance. They want to keep both alternative possibilities and the agent’s being the ultimate source of the act. The price is that a libertarian theory must explain how an undetermined choice differs from chance.',
    ),
    assumptions: [
      T('Azadlıq və məsuliyyət determinizmlə uyuşmur (inkompatibilizm).', 'Freedom and responsibility are incompatible with determinism (incompatibilism).'),
      T('Ən azı bəzi seçimlərimiz azaddır.', 'At least some of our choices are free.'),
      T('Determinə olunmamışlıq nəzarəti azaltmadan seçim prosesinin uyğun yerində ola bilər.', 'Indeterminism can be located at the right place in the choice process without reducing control.'),
    ],
    people: ['kant', 'sartre'],
    detail: [
      {
        id: 'definition',
        title: T('Tam tərif', 'Full definition'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Libertarizm inkompatibilizmi azad iradənin mövcudluğu ilə birləşdirir. Buradan məntiqi olaraq çıxır ki, dünya ən azı insanların bəzi seçimlərində determinə olunmamışdır. Libertarlar arasındakı əsas fərq determinə olunmamışlığın harada yerləşdiyi və seçimi kimin və ya nəyin doğurduğu sualındadır.',
              'Libertarianism combines incompatibilism with the existence of free will. It follows logically that the world is undetermined at least in some human choices. The main differences among libertarians concern where the indeterminism is located and who or what brings the choice about.',
            ),
            cite: ['sep-incompat'],
          },
        ],
      },
      {
        id: 'variants',
        title: T('Üç əsas nəzəriyyə', 'Three main theories'),
        blocks: [
          {
            type: 'table',
            caption: T('Libertar nəzəriyyələr', 'Libertarian theories'),
            head: [T('Nəzəriyyə', 'Theory'), T('Əsas fikir', 'Core idea'), T('Nümayəndələr', 'Representatives'), T('Əsas çətinlik', 'Main difficulty')],
            rows: [
              [T('Qeyri-səbəbi', 'Non-causal'), T('Azad hərəkətin heç bir səbəbi olmamalıdır; nəzarət hərəkətin öz daxili keyfiyyətindədir.', 'A free act need not be caused at all; control lies in an intrinsic feature of the act.'), T('Karl Cinet, Hyu Makken', 'Carl Ginet, Hugh McCann'), T('Səbəb olmadan nəzarəti və səbəblərlə izahı necə anlamalı', 'How to make sense of control and reasons-explanation without causation')],
              [T('Hadisə-səbəbi', 'Event-causal'), T('Agentin istəkləri və inancları hərəkəti doğurur, amma determinə olunmamış şəkildə.', 'The agent’s desires and beliefs cause the act, but indeterministically.'), T('Robert Keyn; deliberativ variantlar: Alfred Meli, Laura Ekstrom', 'Robert Kane; deliberative variants: Alfred Mele, Laura Ekstrom'), T('Təsadüf etirazı', 'The luck objection')],
              [T('Agent-səbəbi', 'Agent-causal'), T('Seçimi hadisə yox, davamlı bir varlıq kimi agentin özü doğurur.', 'The agent, as a persisting substance, not an event, brings about the choice.'), T('Tomas Reid, Roderik Çizholm, Timoti O’Konnor, Rendolf Klark', 'Thomas Reid, Roderick Chisholm, Timothy O’Connor, Randolph Clarke'), T('Agent-səbəbiyyətin anlaşıqlığı və fizika ilə uyğunluğu', 'The intelligibility of agent causation and its fit with physics')],
            ],
            cite: ['sep-incompat'],
          },
        ],
      },
      {
        id: 'explanation',
        title: T('Nəzəri izah: Keynin modeli', 'Theoretical explanation: Kane’s model'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Keynin hadisə-səbəbi nəzəriyyəsi indeterminizmi hər seçimə yox, “özünü formalaşdıran” anlara yerləşdirir: insan mənəvi münaqişədə, məsələn vəzifə ilə şəxsi maraq arasında qaldıqda, iki yöndə də səy göstərir və hansı səyin uğur qazanacağı determinə olunmayıb. Hansı nəticə baş versə də, insan onu öz səbəbləri ilə və öz səyi ilə əldə edib, ona görə Keyn bunu “plüral könüllü nəzarət” adlandırır. Belə anlarda formalaşan xarakter sonrakı, determinə olunmuş seçimləri də insanın özününkü edir.',
              'Kane’s event-causal theory places indeterminism not in every choice but in “self-forming” moments: when a person is in moral conflict, say between duty and self-interest, they make efforts in both directions, and which effort succeeds is not determined. Whichever outcome occurs, the person has brought it about through their own reasons and their own effort, which Kane calls “plural voluntary control”. The character formed in such moments makes later, determined choices the person’s own as well.',
            ),
            cite: ['kane-96', 'sep-incompat'],
          },
        ],
      },
      {
        id: 'objections',
        title: T('Əsas etirazlar və mümkün cavablar', 'Main objections and possible replies'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Təsadüf etirazı deyir: əgər seçimdən əvvəlki heç nə A-nın yox, B-nin baş verməsini izah etmirsə, onda nəticə şans məsələsidir və insan ona görə məsul ola bilməz. Bununla bağlı “artırılmış nəzarət” etirazı da var: determinə olunmamışlıq nəzarətə heç nə əlavə etmir. Libertarlar cavab verir ki, nəticənin agentin öz səbəblərindən və səylərindən çıxması kifayətdir (Keyn), və ya agentin özünün səbəb kimi iştirakı fərqi yaradır (agent-səbəbiyyət). Tənqidçilər isə agent-səbəbiyyətin anlaşıqlığını və müasir fizika ilə uyğunluğunu şübhə altına alır.',
              'The luck objection says: if nothing before the choice explains why A rather than B happened, the outcome is a matter of chance and the person cannot be responsible for it. Closely related is the “enhanced control” objection: indeterminism adds nothing to control. Libertarians reply that it is enough that the outcome comes from the agent’s own reasons and efforts (Kane), or that the agent’s own participation as a cause makes the difference (agent causation). Critics question whether agent causation is intelligible and whether it fits with modern physics.',
            ),
            cite: ['sep-incompat', 'mele-06', 'sep-skeptic'],
          },
        ],
      },
    ],
    academic: [
      {
        type: 'p',
        text: T(
          'Meli “Azad iradə və təsadüf” (2006) əsərində təsadüf probleminin ən dəqiq formalarından birini verir: eyni keçmişə malik iki mümkün dünyada agent fərqli seçim edirsə, bu fərqi agentin heç bir xüsusiyyəti izah etmir. Libertar cavabların bir qismi bu “dünyalar arası” izah tələbinin özünü rədd edir.',
          'In *Free Will and Luck* (2006) Mele gives one of the most precise forms of the luck problem: if in two possible worlds with the same past the agent chooses differently, no feature of the agent explains the difference. Some libertarian replies reject this demand for “cross-world” explanation itself.',
        ),
        cite: ['mele-06'],
      },
    ],
    cite: ['sep-incompat'],
  },
  {
    id: 'hard-determinism',
    name: T('Sərt determinizm', 'Hard determinism'),
    thesis: T('Determinizm doğrudur və azad iradə ilə uyuşmur; deməli, dərin mənada azad iradə yoxdur.', 'Determinism is true and incompatible with free will; so there is no free will in the deep sense.'),
    intro: T(
      'Sərt determinist libertarla bir məsələdə razılaşır: azadlıq determinizmlə uyuşmur. Lakin o, determinizmin doğru olduğunu qəbul edir və buradan azad iradənin olmadığı nəticəsini çıxarır. Tarixən bu mövqe Spinoza və bəzən XVIII–XIX əsr materialistləri ilə əlaqələndirilir; bu gün isə onun yerini çox vaxt daha ehtiyatlı “sərt inkompatibilizm” tutur, çünki fizika determinizmin doğru olduğunu təsdiq etməyib.',
      'The hard determinist agrees with the libertarian on one point: freedom is incompatible with determinism. But he accepts that determinism is true and concludes that there is no free will. Historically the view is associated with Spinoza and sometimes with eighteenth- and nineteenth-century materialists; today its place is often taken by the more cautious “hard incompatibilism”, because physics has not confirmed that determinism is true.',
    ),
    assumptions: [
      T('Hər hadisə, o cümlədən hər seçim, əvvəlki vəziyyət və təbiət qanunları ilə müəyyən olunur.', 'Every event, including every choice, is fixed by the earlier state and the laws of nature.'),
      T('Azadlıq ya alternativ imkanlar, ya da son mənbəlik tələb edir və determinizm hər ikisini istisna edir.', 'Freedom requires either alternative possibilities or ultimate sourcehood, and determinism rules out both.'),
    ],
    people: ['spinoza'],
    detail: [
      {
        id: 'explanation',
        title: T('Nəzəri izah', 'Theoretical explanation'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Sərt determinizmin arqumenti iki addımdan ibarətdir: inkompatibilizm üçün arqument (məsələn, Nəticə arqumenti) və determinizmin doğruluğu üçün arqument. İkinci addım müasir fizikada problemlidir: Hoferin qeyd etdiyi kimi, kvant mexanikasının indeterminist olduğu haqqında geniş yayılmış fikir qismən yanıltıcıdır — Şrödinger tənliyi determinist təkamül verir, qeyri-müəyyənlik isə ölçmə zamanı “kollaps” postulatından gəlir, və kvant nəzəriyyəsinin determinist şərhləri də var. Deməli, determinizmin doğru olub-olmaması açıq sualdır.',
              'The argument for hard determinism has two steps: an argument for incompatibilism (such as the Consequence Argument) and an argument that determinism is true. The second step is problematic in modern physics: as Hoefer notes, the widespread view that quantum mechanics is indeterministic is partly misleading — the Schrödinger equation gives deterministic evolution, the indeterminism comes from the postulated “collapse” on measurement, and there are deterministic interpretations of quantum theory. So whether determinism is true is an open question.',
            ),
            cite: ['sep-determinism'],
          },
        ],
      },
      {
        id: 'implications',
        title: T('Fəlsəfi nəticələr', 'Philosophical implications'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Sərt determinizm ümidsizliyə aparmalı deyil. Spinoza üçün azad olmadığımızı dərk etmək ehtirasların səbəblərini anlamağın və onlardan qismən azad olmağın yoludur. Müasir müdafiəçilər bu mövqenin qəzəbi və qisası azaldacağını, cəzaya isə qoruma və islah baxımından yanaşmağı tələb edəcəyini deyirlər.',
              'Hard determinism need not lead to despair. For Spinoza, recognising that we are not free is the way to understand the causes of the passions and be partly released from them. Contemporary defenders say the view would reduce anger and revenge and require us to see punishment in terms of protection and reform.',
            ),
            cite: ['spinoza-ethics', 'sep-skeptic'],
          },
        ],
      },
    ],
    cite: ['sep-freewill', 'sep-determinism'],
  },
  {
    id: 'hard-incompatibilism',
    name: T('Sərt inkompatibilizm (məsuliyyət skeptisizmi)', 'Hard incompatibilism (responsibility scepticism)'),
    thesis: T('Dünya determinə olunsa da, olunmasa da, əsaslı layiqlik mənasında mənəvi məsuliyyət yoxdur.', 'Whether or not the world is determined, there is no moral responsibility in the basic-desert sense.'),
    intro: T(
      'Bu mövqe determinizm sualını açıq saxlayır və iki istiqamətdə arqumentləşdirir. Determinizm doğrudursa, manipulyasiya arqumenti göstərir ki, məsuliyyət yoxdur. Determinizm doğru deyilsə, təsadüf problemi göstərir ki, determinə olunmamış seçimlər də nəzarət vermir. Qalen Strosonun Əsas arqumenti isə hər iki halda eyni nəticəyə gəlir. Skeptiklər bu nəticəni əxlaqın sonu kimi yox, onun yenidən qurulması kimi təqdim edir.',
      'This position leaves the question of determinism open and argues in two directions. If determinism is true, the manipulation argument shows there is no responsibility. If it is false, the luck problem shows that undetermined choices give no control either. Galen Strawson’s Basic Argument reaches the same result in both cases. Sceptics present the conclusion not as the end of morality but as its rebuilding.',
    ),
    assumptions: [
      T('Kompatibilist şərtlər manipulyasiya hallarında ödənir, amma məsuliyyət yoxdur.', 'Compatibilist conditions are met in manipulation cases, yet there is no responsibility.'),
      T('Determinə olunmamışlıq təsadüf əlavə edir, nəzarət yox.', 'Indeterminism adds chance, not control.'),
      T('Mənəvi praktikalarımızın çoxu əsaslı layiqlik olmadan da əsaslandırıla bilər.', 'Much of our moral practice can be justified without basic desert.'),
    ],
    detail: [
      {
        id: 'explanation',
        title: T('Nəzəri izah', 'Theoretical explanation'),
        blocks: [
          {
            type: 'p',
            text: T(
              'Perebum məsuliyyətin iki mənasını ayırır. Əsaslı layiqlik mənasında məsul olmaq insanın sırf etdiyinə görə — nəticələrdən asılı olmayaraq — qınağa və ya cəzaya layiq olması deməkdir. Skeptik məhz bunu inkar edir. Gələcəyə yönəlmiş məsuliyyət isə qalır: insandan hərəkətinin səbəblərini soruşmaq, onu xəbərdar etmək, barışıq və mənəvi inkişaf məqsədi ilə qınamaq mümkündür.',
              'Pereboom distinguishes two senses of responsibility. To be responsible in the basic-desert sense is to deserve blame or punishment simply because of what one did — independently of consequences. That is what the sceptic denies. Forward-looking responsibility remains: we can ask people for the reasons behind their acts, warn them, and blame them for the sake of reconciliation and moral formation.',
            ),
            cite: ['sep-skeptic', 'pereboom-14'],
          },
        ],
      },
      {
        id: 'implications',
        title: T('Praktik nəticələr: karantin modeli', 'Practical consequences: the quarantine model'),
        blocks: [
          {
            type: 'list',
            items: [
              T('Cinayətkarlar əsaslı layiqlik mənasında məsul deyil.', 'Criminals are not responsible in the basic-desert sense.'),
              T('Təhlükəli xəstəlik daşıyıcılarının çoxu da xəstəliyə yoluxmağa görə məsul deyil.', 'Many carriers of dangerous diseases are not responsible for being infected either.'),
              T('Buna baxmayaraq, onları özünü və başqalarını qorumaq hüququ əsasında bəzən karantinə almaq olar.', 'Even so, they may sometimes be quarantined on the basis of the right to protect oneself and others.'),
              T('Deməli, təhlükəli cinayətkarları da oxşar əsasla təcrid etmək olar — təhlükəyə mütənasib şəkildə, islah səyi ilə və günahsızları heç vaxt təcrid etmədən.', 'So dangerous criminals may be confined on similar grounds — in proportion to the danger, with efforts at rehabilitation, and never confining the innocent.'),
            ],
            cite: ['sep-skeptic'],
          },
          {
            type: 'note',
            tone: 'caution',
            title: T('Tənqid', 'Criticism'),
            text: T(
              'Tənqidçilər soruşur: əsaslı layiqlik olmadan cəzanın həddi necə müəyyən olunacaq və bu model insanları həddən artıq uzun təcrid etməyə yol açmazmı? Model tərəfdarları mütənasiblik və ədalət məhdudiyyətlərinin modelin özünə daxil olduğunu deyirlər.',
              'Critics ask: without basic desert, how is the limit of punishment set, and might this model open the way to confining people too long? Its defenders say that proportionality and fairness constraints are built into the model itself.',
            ),
          },
        ],
      },
    ],
    academic: [
      {
        type: 'p',
        text: T(
          'Skeptisizmə qarşı Stroson ənənəsindən gələn əsas etiraz budur ki, reaktiv münasibətlərdən imtina etmək həm psixoloji olaraq mümkün deyil, həm də insan münasibətlərini yoxsullaşdırar. Perebum cavab verir ki, inciklik və qəzəbdən fərqli olaraq sevgi, minnətdarlıq, kədər və mənəvi narahatlıq əsaslı layiqlik fərziyyəsindən asılı deyil və qala bilər.',
          'The main objection to scepticism from the Strawsonian tradition is that giving up the reactive attitudes is psychologically impossible and would impoverish human relationships. Pereboom replies that, unlike resentment and indignation, love, gratitude, sorrow and moral concern do not depend on the assumption of basic desert and can remain.',
        ),
        cite: ['sep-skeptic', 'pereboom-14'],
      },
    ],
    cite: ['sep-skeptic', 'pereboom-01'],
  },
]
