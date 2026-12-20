import { IEP, SEP, type GlossEntry } from './types'

/* Metaphysics: the multiverse, the anthropic principle, free will, determinism, compatibilism. */

export const nature: Record<string, GlossEntry> = {
  multiverse: {
    category: 'metaphysics',
    detail: [
      {
        az: 'Multiversum (çoxlu kainat) fərziyyəsinə görə bizim kainat çoxlu — bəlkə də sonsuz sayda — kainatdan biridir. Bəzi kosmoloji modellərdə (məsələn, xaotik inflyasiya) başqa kainatlar fərqli fiziki sabitlərə malik ola bilər.',
        en: 'The multiverse hypothesis says our universe is one of many — perhaps infinitely many — universes. In some cosmological models (chaotic inflation, for example) other universes may have different physical constants.',
      },
      {
        az: 'Fəlsəfədə multiversum tez-tez “incə tənzimləmə” probleminə cavab kimi müzakirə olunur: kainatların sayı çox olsa, onlardan birinin həyata uyğun sabitlərə malik olması təəccüblü deyil. Tənqidçilər isə başqa kainatların müşahidə oluna bilmədiyini və fərziyyənin yoxlanılmasının çətin olduğunu deyir.',
        en: 'In philosophy the multiverse is often discussed as a reply to the “fine-tuning” problem: if there are very many universes, it is no surprise that one has life-friendly constants. Critics point out that other universes cannot be observed and the hypothesis is hard to test.',
      },
    ],
    example: {
      az: 'Lotereyada müəyyən bir adamın qalib gəlməsi təəccüblüdür; amma milyonlarla bilet satılıbsa, kiminsə qalib gəlməsi gözləniləndir. Multiversum incə tənzimlənmiş kainatı “qalib bilet” kimi izah edir.',
      en: 'It is surprising that one particular person wins the lottery; but if millions of tickets are sold, someone winning is expected. The multiverse explains a finely tuned universe as a “winning ticket”.',
    },
    history: [
      {
        az: 'Fikir XX əsr fizikasında bir neçə yoldan gəldi: Hyu Everettin kvant mexanikasının “çox dünyalar” şərhi (1957) və 1980-ci illərin inflyasiya kosmologiyası. Fəlsəfi müzakirədə o, xüsusən incə tənzimləmə və antrop prinsipi ilə bağlı aparılır.',
        en: 'The idea came into 20th-century physics by several routes: Hugh Everett’s “many-worlds” interpretation of quantum mechanics (1957) and the inflationary cosmology of the 1980s. In philosophy it is discussed above all in connection with fine-tuning and the anthropic principle.',
      },
    ],
    significance: {
      az: 'Elmi nəzəriyyənin nə vaxt “elmi” sayıldığı, müşahidə olunmayan şeylərə inanmağın nə dərəcədə əsaslı olduğu suallarını kəskinləşdirir.',
      en: 'It sharpens the questions of when a theory counts as “scientific” and how far belief in unobservable things can be justified.',
    },
    distinctions: [
      { term: { az: 'Mümkün dünyalar', en: 'Possible worlds' }, text: { az: 'məntiqdə şeylərin necə ola biləcəyini təsvir edən alətdir; multiversum isə real mövcud olan fiziki kainatlar haqqında fərziyyədir.', en: 'are a tool of logic for describing how things could be; the multiverse is a hypothesis about physically real universes.' } },
    ],
    related: ['anthropic', 'kalam'],
    people: [],
    sources: [SEP('Fine-Tuning', 'fine-tuning')],
  },

  anthropic: {
    category: 'metaphysics',
    detail: [
      {
        az: 'Antrop prinsipi deyir ki, kainat haqqında müşahidələrimiz bizim mövcudluğumuzla məhdudlaşır: biz yalnız müşahidəçilərin yaranmasına imkan verən kainatı müşahidə edə bilərik.',
        en: 'The anthropic principle says our observations of the universe are limited by our existence: we can only observe a universe that allows observers to arise.',
      },
      {
        az: '“Zəif” forma demək olar ki, mübahisəsizdir — bu, müşahidə seçiminin xatırlatmasıdır. “Güclü” forma isə kainatın müşahidəçilər yaratmalı olduğunu iddia edir və çox mübahisəlidir. Prinsip incə tənzimləmə müzakirəsində həm multiversum, həm də dizayn arqumentləri ilə birlikdə işlənir.',
        en: 'The “weak” form is hardly disputed — it is a reminder of observation selection. The “strong” form claims the universe must produce observers, and it is highly contested. The principle is used in the fine-tuning debate alongside both multiverse and design arguments.',
      },
    ],
    example: {
      az: 'Balıq dəryanın niyə məhz su ilə dolu olduğuna təəccüblənsə, cavab sadədir: susuz yerdə balıq olmazdı ki, bu sualı versin.',
      en: 'If a fish wondered why its world is filled with water, the answer is simple: where there is no water, there would be no fish to ask.',
    },
    history: [
      {
        az: 'Termini fizik Brandon Karter 1973-cü ildə Kopernikin 500 illik yubileyinə həsr olunmuş konfransda təklif etdi. Con Barrou və Frank Tiplerin “Antrop kosmoloji prinsipi” (1986) kitabı mövzunu geniş yaydı.',
        en: 'The physicist Brandon Carter proposed the term in 1973 at a conference marking Copernicus’s 500th birthday. John Barrow and Frank Tipler’s The Anthropic Cosmological Principle (1986) spread the topic widely.',
      },
    ],
    significance: {
      az: 'Müşahidə edənin özünün sübutlara necə təsir etdiyini — “müşahidə seçimi effektini” — düşünməyə məcbur edir.',
      en: 'It forces us to think about how the observer itself shapes the evidence — the “observation selection effect”.',
    },
    distinctions: [
      { term: { az: 'Dizayn arqumenti', en: 'Design argument' }, text: { az: 'incə tənzimləməni yaradıcıya sübut kimi görür; zəif antrop prinsipi isə izah tələb olunmadığını iddia edə bilər.', en: 'sees fine-tuning as evidence of a creator; the weak anthropic principle may claim no explanation is needed.' } },
    ],
    related: ['multiverse', 'theism'],
    people: [],
    sources: [SEP('Fine-Tuning', 'fine-tuning'), IEP('Design Arguments for the Existence of God', 'design')],
  },

  'free-will': {
    category: 'metaphysics',
    detail: [
      {
        az: 'Azad iradə insanın öz hərəkətlərini həqiqətən özünün seçməsi qabiliyyətidir — elə ki, o hərəkətlərə görə tərif və ya qınaq almağa layiq olsun. Sual budur: bu qabiliyyət həqiqətənmi var?',
        en: 'Free will is a person’s capacity to genuinely choose their own actions — in a way that makes them deserve praise or blame for those actions. The question is whether this capacity really exists.',
      },
      {
        az: 'Əsas mövqelər: libertarizm (azad iradə var və determinizmlə uyğun gəlmir), sərt determinizm (determinizm doğrudur, ona görə də azad iradə yoxdur) və kompatibilizm (azad iradə determinizmlə uyğundur). Fəlsəfədə “azadlıq” çox vaxt “başqa cür edə bilmək” və ya “hərəkətin mənbəyi olmaq” kimi başa düşülür.',
        en: 'The main positions: libertarianism (free will exists and is incompatible with determinism), hard determinism (determinism is true, so there is no free will) and compatibilism (free will is compatible with determinism). In philosophy “freedom” is often read as “being able to do otherwise” or “being the source of one’s action”.',
      },
    ],
    example: {
      az: 'Səhər çay yerinə qəhvə seçdin. Bu seçim beyin vəziyyətin, vərdişlərin və ətrafla tam müəyyən olunmuşdusa, sən həqiqətən “başqa cür edə bilərdin”mi?',
      en: 'This morning you chose coffee over tea. If that choice was fully fixed by your brain state, habits and surroundings, could you really “have done otherwise”?',
    },
    history: [
      {
        az: 'Problem stoiklərdə (tale və məsuliyyət), Avqustində (Tanrının əzəli biliyi və insan azadlığı) və islam kəlamında (qədər məsələsi) müzakirə olunub. Yeni dövrdə Hobbs və Hyum kompatibilist mövqe işləyib hazırladılar; Kant isə əxlaqın azadlığı tələb etdiyini vurğuladı.',
        en: 'The problem was discussed by the Stoics (fate and responsibility), by Augustine (God’s foreknowledge and human freedom) and in Islamic kalām (the question of predestination). In the modern period Hobbes and Hume developed compatibilist views, while Kant stressed that morality requires freedom.',
      },
    ],
    significance: {
      az: 'Məsuliyyət, cəza, tərif və peşmançılıq kimi gündəlik anlayışlarımız azad iradəni nəzərdə tutur; ona görə bu, sırf nəzəri sual deyil.',
      en: 'Our everyday ideas of responsibility, punishment, praise and regret presuppose free will, so this is not a purely theoretical question.',
    },
    distinctions: [
      { term: { az: 'Hərəkət azadlığı', en: 'Freedom of action' }, text: { az: 'istədiyini etməyə mane olmamaqdır; iradə azadlığı isə nə istədiyinin özünə nəzarət etməkdir.', en: 'is not being stopped from doing what you want; freedom of will is control over what you want in the first place.' } },
    ],
    related: ['determinism', 'compatibilism', 'evil', 'stoicism'],
    people: ['hobbes', 'hume', 'kant'],
    sources: [SEP('Free Will', 'freewill'), IEP('Free Will', 'freewill')],
  },

  determinism: {
    category: 'metaphysics',
    detail: [
      {
        az: 'Səbəbi determinizmə görə hər hadisə əvvəlki vəziyyət və təbiət qanunları ilə tam müəyyən olunur. Dünyanın bir anındakı vəziyyət və qanunlar məlumdursa, gələcəkdə baş verəcək hər şey prinsipcə yeganə bir yolla müəyyəndir.',
        en: 'Causal determinism holds that every event is fully fixed by prior states and the laws of nature. Given the state of the world at one moment and the laws, everything that will happen is in principle fixed along a single path.',
      },
      {
        az: 'Determinizm proqnoz verə bilmək demək deyil: dünya deterministik olsa da, onu proqnozlaşdırmaq praktikada mümkün olmaya bilər. Kvant mexanikasının bəzi şərhləri təbiətdə həqiqi təsadüfün olduğunu deyir, amma bunun azad iradəyə kömək edib-etmədiyi ayrıca sualdır.',
        en: 'Determinism is not the same as predictability: the world could be deterministic yet impossible to predict in practice. Some interpretations of quantum mechanics say there is genuine chance in nature, but whether that helps free will is a separate question.',
      },
    ],
    example: {
      az: 'Bilyard topları: zərbənin gücünü, bucağı, masanın sürtünməsini dəqiq bilsən, topların hara gedəcəyini hesablaya bilərsən. Determinist bütün dünyanı — beynimiz də daxil — belə təsəvvür edir.',
      en: 'Billiard balls: if you knew the exact force, angle and table friction, you could calculate where every ball will go. The determinist pictures the whole world — our brains included — this way.',
    },
    history: [
      {
        az: 'Stoiklər hər şeyin səbəblər zənciri ilə müəyyən olduğunu qəbul edirdilər. Ən məşhur formulu Pyer-Simon Laplasındır (1814): kainatın indiki vəziyyətini və bütün qüvvələri bilən bir ağıl üçün gələcək də, keçmiş də aydın olardı.',
        en: 'The Stoics held that everything is fixed by a chain of causes. The most famous formulation is Pierre-Simon Laplace’s (1814): for an intellect that knew the present state of the universe and all its forces, the future and the past would be equally clear.',
      },
    ],
    significance: {
      az: 'Azad iradə və məsuliyyət müzakirəsinin əsas fonudur; həm də elmin dünyanı necə təsvir etdiyi ilə bağlıdır.',
      en: 'It is the main backdrop to the free-will and responsibility debate, and it is tied to how science describes the world.',
    },
    distinctions: [
      { term: { az: 'Fatalizm', en: 'Fatalism' }, text: { az: 'nə etsən də müəyyən nəticənin gələcəyini deyir; determinizmdə isə nəticə məhz sənin seçimlərin vasitəsilə gəlir.', en: 'says a certain outcome will come whatever you do; under determinism the outcome comes precisely through your choices.' } },
    ],
    related: ['free-will', 'compatibilism', 'stoicism'],
    people: [],
    sources: [SEP('Causal Determinism', 'determinism-causal')],
  },

  compatibilism: {
    category: 'metaphysics',
    detail: [
      {
        az: 'Kompatibilizm azad iradə ilə determinizmin bir-birinə zidd olmadığını deyir. Azadlıq səbəbsiz hərəkət etmək deyil; öz istəklərinə, dəyərlərinə və mühakiməyə uyğun, kənar məcburiyyət olmadan hərəkət etməkdir.',
        en: 'Compatibilism holds that free will and determinism do not conflict. Freedom is not acting without causes; it is acting in line with your own desires, values and judgement, without outside compulsion.',
      },
      {
        az: 'Müasir versiyalar daha incədir: Harri Frankfurta görə azad insan öz istəklərini “ikinci dərəcəli” istəklə təsdiqləyən insandır. Tənqidçilər isə soruşur: istəklərimizin özü də əvvəlki səbəblərlə müəyyən olunubsa, onlar həqiqətən “bizimdir”mi?',
        en: 'Modern versions are subtler: for Harry Frankfurt a free person is one who endorses their desires with a “second-order” desire. Critics ask: if our desires were themselves fixed by earlier causes, are they really “ours”?',
      },
    ],
    example: {
      az: 'Biri pulu silah gücü ilə verir, digəri isə xeyriyyəyə öz istəyi ilə. Hər iki hərəkətin səbəbi var, amma kompatibilistə görə yalnız ikincisi azaddır — çünki o, adamın öz dəyərlərindən çıxır.',
      en: 'One person hands over money at gunpoint; another gives it to charity of their own accord. Both acts have causes, but for the compatibilist only the second is free — because it flows from the person’s own values.',
    },
    history: [
      {
        az: 'Kökləri stoiklərə gedib çıxır. Klassik formasını Hobbs və Hyum verdi: azadlıq maneəsiz hərəkət etməkdir. Hyum bunu “azadlıq və zərurət” problemini həll edən “barışıq layihəsi” kimi təqdim edirdi. XX əsrdə Frankfurt və başqaları bu xətti davam etdirdi.',
        en: 'Its roots go back to the Stoics. Hobbes and Hume gave it its classic form: freedom is acting without hindrance. Hume presented this as a “reconciling project” that resolves the problem of liberty and necessity. In the 20th century Frankfurt and others carried the line forward.',
      },
    ],
    significance: {
      az: 'Bu gün peşəkar filosoflar arasında azad iradə haqqında ən geniş yayılmış mövqe sayılır.',
      en: 'Today it is regarded as the most widely held view on free will among professional philosophers.',
    },
    distinctions: [
      { term: { az: 'Sərt determinizm', en: 'Hard determinism' }, text: { az: 'determinizmin azad iradəni istisna etdiyini deyir; kompatibilizm etmədiyini.', en: 'says determinism rules out free will; compatibilism says it does not.' } },
      { term: { az: 'Libertarizm', en: 'Libertarianism' }, text: { az: 'azad iradənin determinizmlə uyğunsuz olduğunu, amma real olduğunu deyir.', en: 'says free will is incompatible with determinism but real.' } },
    ],
    related: ['free-will', 'determinism', 'stoicism'],
    people: ['hobbes', 'hume'],
    sources: [SEP('Compatibilism', 'compatibilism')],
  },
}
