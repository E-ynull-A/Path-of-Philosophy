import { ACCESSED, T } from './text'
import type { Profile } from './types'

export const profile: Profile = {
  id: 'socrates',
  intro: T(
    'Heç nə yazmamış, lakin sual verməklə Qərb fəlsəfəsinin istiqamətini dəyişmiş Afina mütəfəkkiri. Onun sorğu-sual metodu, “bilmədiyini bilmək” iddiası və əxlaqi həyatı yoxlamaq çağırışı sonrakı bütün etika tarixinə təsir etdi.',
    'An Athenian thinker who wrote nothing yet changed the course of Western philosophy by asking questions. His method of questioning, his claim to know that he did not know, and his call to examine one’s moral life shaped the whole later history of ethics.',
  ),
  tradition: T('Klassik yunan fəlsəfəsi · etika', 'Classical Greek philosophy · ethics'),
  overview: [
    {
      type: 'p',
      text: T(
        'Sokrat e.ə. 469–399-cu illərdə Afinada yaşayıb. O, kitab yazmayıb, məktəb açmayıb, pul ilə dərs verməyib; şəhərin meydanlarında insanlarla — siyasətçilər, şairlər, sənətkarlar və gənclərlə — ədalət, cəsarət, dindarlıq kimi anlayışların nə olduğunu müzakirə edib. Onu tanıdığımız hər şey başqalarının yazılarından gəlir, ən çox da tələbəsi [[p:plato|Platonun]] dialoqlarından.',
        'Socrates lived in Athens from 469 to 399 BCE. He wrote no books, founded no school and took no fees; in the public places of the city he discussed with people — politicians, poets, craftsmen and the young — what things like justice, courage and piety are. Everything we know of him comes from others’ writings, above all the dialogues of his student [[p:plato|Plato]].',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun fəlsəfəsinin özəyi bir iddiadır: insan üçün ən vacib iş öz ruhunun qayğısına qalmaq, yəni düzgün yaşamağın nə olduğunu araşdırmaqdır. Platonun *Müdafiə* əsərində o, “yoxlanılmamış həyatın insan üçün yaşamağa dəyməz” olduğunu deyir (38a).',
        'At the core of his philosophy is one claim: a person’s most important task is to care for the soul, that is, to examine what it is to live rightly. In Plato’s *Apology* he says that the unexamined life is not worth living for a human being (38a).',
      ),
      cite: ['apology', 'sep'],
    },
    {
      type: 'note',
      tone: 'context',
      title: T('Niyə vacibdir', 'Why he matters'),
      text: T(
        'Sokrat edam edilməsi ilə fəlsəfə tarixində fikir azadlığının rəmzinə çevrildi. Onun dialoq metodu müəllimin hazır cavab vermədiyi, tələbəni öz fikrini yoxlamağa məcbur etdiyi təlim modelinin əsasıdır.',
        'Through his execution Socrates became a symbol of free inquiry in the history of philosophy. His method of dialogue underlies a model of teaching in which the teacher gives no ready answer but makes the student test their own view.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'note',
      tone: 'caution',
      title: T('“Sokrat problemi”', 'The “Socratic problem”'),
      text: T(
        'Sokrat heç nə yazmadığı üçün onun haqqında bütün məlumatlar ikinci əldir və bir-biri ilə ziddiyyət təşkil edir. Üç əsas qədim mənbə var: Aristofanın komediyası *Buludlar* (onu sofistə bənzər gülməli bir obraz kimi göstərir), Ksenofontun əsərləri (praktik məsləhətçi kimi) və Platonun dialoqları (dərin filosof kimi). Hər müəllif öz Sokratını yaradır; ona görə “tarixi Sokrat”ın nə düşündüyü bu gün də mübahisəlidir.',
        'Because Socrates wrote nothing, all our information about him is second-hand and conflicting. There are three main ancient sources: Aristophanes’ comedy *Clouds* (showing him as a comic, sophist-like figure), Xenophon’s works (a practical adviser) and Plato’s dialogues (a profound philosopher). Each author created his own Socrates; what the “historical Socrates” thought is therefore still debated.',
      ),
      cite: ['sep'],
    },
    {
      type: 'timeline',
      items: [
        {
          when: T('e.ə. 469', '469 BCE'),
          what: T(
            'Afinada doğulur. Platonun yazdığına görə atası Sofroniskos, anası mama Fenareta idi.',
            'Born in Athens. According to Plato his father was Sophroniscus and his mother Phaenarete, a midwife.',
          ),
          cite: ['sep'],
        },
        {
          when: T('Peloponnes müharibəsi', 'Peloponnesian War'),
          what: T(
            'Afina ordusunda ağır silahlı piyada kimi xidmət edir; Platon onu Potideya və Deliya döyüşlərində cəsarətli göstərir.',
            'Serves as a heavy-armed infantryman for Athens; Plato portrays his courage at Potidaea and Delium.',
          ),
          cite: ['apology', 'sep'],
        },
        {
          when: T('e.ə. 423', '423 BCE'),
          what: T(
            'Aristofanın *Buludlar* komediyası onu gülünc bir “təbiət və ritorika müəllimi” kimi səhnəyə çıxarır.',
            'Aristophanes’ comedy *Clouds* puts him on stage as a ridiculous teacher of natural science and rhetoric.',
          ),
          cite: ['sep'],
        },
        {
          when: T('e.ə. 406', '406 BCE'),
          what: T(
            'Şuranın növbətçi üzvü kimi Arginus döyüşündən sonra generalların qanunsuz toplu mühakiməsinə qarşı çıxır (Platon, *Müdafiə*).',
            'As a member of the presiding council he opposes the illegal collective trial of the generals after the battle of Arginusae (Plato, *Apology*).',
          ),
          cite: ['apology', 'sep'],
        },
        {
          when: T('e.ə. 404–403', '404–403 BCE'),
          what: T('“Otuz tiran” rejimi dövründə salamislı Leonu həbs etmək əmrinə tabe olmur.', 'Under the regime of the Thirty he refuses an order to arrest Leon of Salamis.'),
          cite: ['apology', 'sep'],
        },
        {
          when: T('e.ə. 399', '399 BCE'),
          what: T(
            'Meletos onu dindarsızlıq (*asebeia*) — şəhərin tanrılarını tanımamaq, yeni ilahi varlıqlar gətirmək — və gəncləri pozmaqda ittiham edir. Münsiflər onu günahkar sayır və ölüm hökmü çıxarır; zəhər (baldırğan) içərək ölür.',
            'Meletus charges him with impiety (*asebeia*) — not recognising the city’s gods and introducing new divinities — and with corrupting the young. The jury finds him guilty and sentences him to death; he dies by drinking hemlock.',
          ),
          cite: ['sep', 'apology'],
        },
      ],
    },
    {
      type: 'p',
      text: T(
        'Platonun *Kriton* dialoquna görə dostları ona həbsdən qaçmağı təklif etdilər, lakin o, qanunlara tabe olmağı vəd etdiyini əsas gətirərək imtina etdi; *Fedon* isə onun son gününü və ölümünü təsvir edir. Bu səhnələr Platonun ədəbi təsviridir və tarixi dəqiqliyi ayrıca müzakirə olunur.',
        'In Plato’s *Crito* his friends offer him a way to escape from prison, but he refuses, arguing that he had agreed to obey the laws; the *Phaedo* describes his last day and death. These scenes are Plato’s literary portrayal, and their historical accuracy is debated separately.',
      ),
      cite: ['sep'],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Sual vermək — metod kimi', 'Questioning as a method') },
    {
      type: 'p',
      text: T(
        'Platonun erkən dialoqlarında Sokrat həmsöhbətindən bir anlayışın tərifini istəyir (“Cəsarət nədir?”), sonra suallarla göstərir ki, verilən tərif həmsöhbətin başqa inancları ilə uyğun gəlmir. Nəticə çox vaxt cavabsız qalır (*aporia*), amma həmsöhbət artıq bildiyini düşündüyü şeyi bilmədiyini görür.',
        'In Plato’s early dialogues Socrates asks his partner for a definition (“What is courage?”), then shows by questions that the definition conflicts with the partner’s other beliefs. The discussion often ends without an answer (*aporia*), but the partner now sees that he did not know what he thought he knew.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Əxlaq və bilik', 'Morality and knowledge') },
    {
      type: 'p',
      text: T(
        'Platonun Sokratına görə fəzilət bir növ bilikdir: həqiqətən nəyin yaxşı olduğunu bilən insan pis iş görməz, heç kəs bilə-bilə pislik etməz. Bu “intellektualist” baxışa görə əxlaqi səhv biliksizlikdən doğur, ona görə də fəlsəfi araşdırma əxlaqi tərbiyənin yoludur.',
        'For Plato’s Socrates virtue is a kind of knowledge: someone who truly knows what is good will not do wrong, and no one does wrong willingly. On this “intellectualist” view moral error comes from ignorance, so philosophical inquiry is the path of moral education.',
      ),
      cite: ['sep', 'aristotle-ethics'],
    },
    { type: 'h', title: T('Ruhun qayğısı və şəhər', 'Care of the soul and the city') },
    {
      type: 'p',
      text: T(
        '*Müdafiə*də Sokrat özünü afinalıları yuxudan oyadan “at milçəyi”nə bənzədir: o, sərvət və şöhrətdən əvvəl ruhun qayğısına qalmağa çağırır. Eyni zamanda o, daxilindəki ilahi səs (*daimonion*) haqqında danışır — bu səs ona nə etməli olduğunu deyil, yalnız nəyi etməməli olduğunu bildirirdi.',
        'In the *Apology* Socrates compares himself to a gadfly that wakes the Athenians: he urges them to care for the soul before wealth and reputation. He also speaks of an inner divine sign (*daimonion*) — a voice that never told him what to do, only what not to do.',
      ),
      cite: ['apology', 'sep'],
    },
  ],
  ideas: [
    {
      id: 'elenchus',
      term: 'ἔλεγχος elenchos',
      name: T('Sorğu-sual (təkzib) metodu', 'Refutation by questioning'),
      short: T('Həmsöhbətin iddiasını onun öz inancları ilə yoxlayan sual-cavab üsulu.', 'A method of question and answer that tests a claim against the speaker’s own beliefs.'),
      detail: T(
        'Sokrat iddianı kənardan təkzib etmir; həmsöhbətdən onun qəbul etdiyi başqa fikirləri soruşur və sonra göstərir ki, bu fikirlər ilk iddia ilə birlikdə doğru ola bilməz. Beləliklə insan öz düşüncəsindəki ziddiyyəti özü görür.',
        'Socrates does not refute a claim from outside; he asks what else the speaker accepts and then shows that those beliefs cannot all be true together with the first claim. The person thus sees the contradiction in their own thinking.',
      ),
      context: T(
        'Sofistlər ritorika ilə inandırmağı öyrədirdi; Sokratın metodu isə inandırmaq yox, yoxlamaq məqsədi daşıyır.',
        'The sophists taught persuasion through rhetoric; Socrates’ method aims not to persuade but to test.',
      ),
      example: T(
        'Kimsə “cəsarət qorxmamaqdır” deyir; Sokrat soruşur: təhlükəni anlamadan uçuruma atılan da cəsurdurmu? Həmsöhbət “yox” deyəndə ilk tərif sarsılır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone says “courage is not being afraid”; Socrates asks: is someone who jumps off a cliff without grasping the danger courageous? When the answer is “no”, the first definition falls. (This example was written for this page.)',
      ),
      role: T(
        'Sokratın bütün fəlsəfəsinin işləmə tərzidir; “bilmədiyini bilmək” də bu yoxlamanın nəticəsidir.',
        'The way all his philosophy works; knowing that one does not know is the result of this testing.',
      ),
      related: ['ignorance', 'aporia'],
      cite: ['sep'],
    },
    {
      id: 'ignorance',
      term: 'Socratic ignorance',
      name: T('Sokratın “bilməməzliyi”', 'Socratic ignorance'),
      short: T('Bilmədiyini bilmək — biliyin başlanğıcı kimi.', 'Knowing that one does not know — as the start of knowledge.'),
      detail: T(
        '*Müdafiə*də Sokrat danışır ki, Delfi kahinəsi onu ən müdrik insan adlandırıb; o, bunun mənasını axtarır və görür ki, başqaları bilmədikləri şeyi bildiklərini zənn edir, o isə heç olmasa bilmədiyini bilir. Tədqiqatçılar bu iddianın nə qədər səmimi olduğunu müzakirə edir: Sokrat bəzən bəzi əxlaqi həqiqətləri çox əmin dilə gətirir.',
        'In the *Apology* Socrates says that the Delphic oracle called him the wisest of men; seeking its meaning, he found that others think they know what they do not, whereas he at least knows that he does not know. Scholars debate how sincere this disclaimer is, since he sometimes states moral truths with great confidence.',
      ),
      context: T(
        'Delfi kahinəsinə istinad Sokratın fəlsəfəni ilahi tapşırıq kimi təqdim etməsinin bir hissəsidir.',
        'The appeal to the Delphic oracle is part of how Socrates presents philosophy as a divine mission.',
      ),
      example: T(
        'Həkim xəstəliyi tanımadığını etiraf edib analiz istəyir — bu, səhv diaqnozla əminlikdən daha müdrikdir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A doctor admits not knowing the illness and orders tests — wiser than confidence in a wrong diagnosis. (This example was written for this page.)',
      ),
      role: T('Araşdırmanın şərtidir: bildiyini düşünən axtarmaz.', 'The condition of inquiry: whoever thinks they know will not search.'),
      related: ['elenchus'],
      cite: ['apology', 'sep'],
    },
    {
      id: 'virtue-knowledge',
      term: 'ἀρετή = ἐπιστήμη',
      name: T('Fəzilət bilikdir', 'Virtue is knowledge'),
      short: T('Yaxşını həqiqətən bilən onu edər; pislik biliksizlikdən doğur.', 'Whoever truly knows the good will do it; wrongdoing comes from ignorance.'),
      detail: T(
        'Platonun erkən dialoqlarında Sokrat bütün fəzilətləri (cəsarət, ədalət, mötədillik) əslində bir bilik — nəyin yaxşı, nəyin pis olduğunu bilmək — kimi görür. Buradan “heç kəs bilə-bilə pislik etmir” tezisi çıxır: zəiflik anı (*akrasia*) əslində bir anlıq biliksizlikdir.',
        'In Plato’s early dialogues Socrates sees all the virtues (courage, justice, temperance) as really one knowledge — knowing what is good and bad. From this follows the thesis that no one does wrong willingly: a moment of weakness (*akrasia*) is really momentary ignorance.',
      ),
      context: T(
        '[[p:aristotle|Aristotel]] bu baxışla qismən razılaşır, lakin hisslərin ağılla rəqabət apara bildiyini və zəiflik halının həqiqətən mövcud olduğunu iddia edir.',
        '[[p:aristotle|Aristotle]] partly agrees with this view but argues that emotions can compete with reason, so weakness of will does exist.',
      ),
      example: T(
        'Pəhriz saxlayan insan tortu yeyir; Sokrata görə o an “yemək daha yaxşıdır” deyə səhv mühakimə edir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone on a diet eats the cake; for Socrates he misjudges, in that moment, that eating it is better. (This example was written for this page.)',
      ),
      role: T('Sokratın əxlaq təliminin mərkəzi; fəlsəfəni əxlaq tərbiyəsinə çevirir.', 'The centre of his moral teaching; it makes philosophy a form of moral education.'),
      related: ['elenchus', 'g:virtue'],
      cite: ['sep', 'aristotle-ethics'],
    },
    {
      id: 'aporia',
      term: 'ἀπορία aporia',
      name: T('Çıxılmazlıq', 'Puzzlement'),
      short: T('Dialoqun cavabsız, amma daha dürüst bir sual ilə bitdiyi an.', 'The point where a dialogue ends without an answer, but with a more honest question.'),
      detail: T(
        'Platonun erkən dialoqlarının çoxu (*Lakhes*, *Evtifron*, *Xarmid*) tərif tapılmadan bitir. Bu, uğursuzluq deyil: yanlış əminlik aradan qalxır və araşdırma davam edə bilər.',
        'Many of Plato’s early dialogues (*Laches*, *Euthyphro*, *Charmides*) end without a definition. That is not a failure: false certainty is removed and inquiry can continue.',
      ),
      context: T('Sonrakı skeptiklər Sokratı öz sələfləri kimi görürdülər.', 'Later sceptics saw Socrates as one of their forerunners.'),
      example: T(
        'Uzun mübahisədən sonra iki dostun “dostluğun nə olduğunu hələ bilmirik, amma bilmədiyimiz şeyi daha aydın görürük” deməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Two friends who, after a long argument, say: “we still don’t know what friendship is, but we see more clearly what we don’t know.” (This example was written for this page.)',
      ),
      role: T('Metodun tipik nəticəsi.', 'The typical outcome of the method.'),
      related: ['elenchus', 'ignorance'],
      cite: ['sep'],
    },
  ],
  worksNote: T(
    'Sokrat heç nə yazmayıb. Aşağıdakılar onun haqqında başqalarının yazdığı əsərlərdir — onun öz kitabları deyil.',
    'Socrates wrote nothing. The works below were written about him by others — they are not his own books.',
  ),
  works: [
    {
      title: T('Platonun “Sokratik” dialoqları', 'Plato’s “Socratic” dialogues'),
      date: T('e.ə. 399-dan sonra', 'after 399 BCE'),
      kind: 'about',
      subject: T('Etika, təriflər, Sokratın mühakiməsi və ölümü', 'Ethics, definitions, the trial and death of Socrates'),
      about: T(
        '*Müdafiə*, *Kriton*, *Evtifron*, *Lakhes*, *Xarmid* və başqaları; Sokrat əsas danışan obrazdır. *Fedon* onun son gününü təsvir edir.',
        '*Apology*, *Crito*, *Euthyphro*, *Laches*, *Charmides* and others, with Socrates as the main speaker. The *Phaedo* describes his last day.',
      ),
      status: T(
        'Platonun ədəbi əsərləridir; hansı fikirlərin Sokrata, hansının Platona aid olduğu mübahisəlidir.',
        'Literary works by Plato; which views belong to Socrates and which to Plato is debated.',
      ),
      editions: T('Bütöv ingilis tərcüməsi: J. M. Cooper (red.), *Plato: Complete Works*, Hackett, 1997.', 'Complete English translation: J. M. Cooper (ed.), *Plato: Complete Works*, Hackett, 1997.'),
      cite: ['sep', 'cooper'],
    },
    {
      title: T('Ksenofont, “Xatirələr” və “Sokratın müdafiəsi”', 'Xenophon, Memorabilia and Apology'),
      original: 'Ἀπομνημονεύματα',
      kind: 'about',
      subject: T('Sokratın söhbətləri, praktik məsləhətləri', 'Socrates’ conversations and practical advice'),
      about: T('Ksenofontun Sokratı praktik məsləhətçidir.', 'Xenophon’s Socrates is a practical adviser.'),
      status: T(
        'Tarixi dəqiqliyi şübhəlidir; SEP onları başqa mənbələrlə uyğun gəlməyən “pastişlər” adlandırır.',
        'Historical accuracy doubtful; the SEP calls them pastiches that do not fit other evidence.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Aristofan, “Buludlar”', 'Aristophanes, Clouds'),
      original: 'Νεφέλαι',
      date: T('e.ə. 423', '423 BCE'),
      kind: 'about',
      subject: T('Komediya', 'Comedy'),
      about: T('Sokratı “düşüncə dükanı”nda təbiət və ritorika öyrədən gülünc bir müəllim kimi göstərir.', 'Shows Socrates as a comic teacher of natural science and rhetoric in a “thinkery”.'),
      status: T('Ən erkən mənbədir, lakin komediya etibarlı tarixi mənbə sayılmır.', 'The earliest source, but comedy is not a reliable historical source.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'student',
      person: 'plato',
      why: T(
        'Sokratın ən məşhur tələbəsi; onun obrazını dialoqlarında yaşadıb və Sokratı tanıdığımız əsas mənbədir.',
        'His most famous student; Plato kept him alive in the dialogues and is our main source for him.',
      ),
      cite: ['sep'],
    },
    {
      kind: 'student',
      name: T('Ksenofont', 'Xenophon'),
      why: T(
        'Afinalı tarixçi və əsgər; gəncliyində Sokratın ətrafında olub və onun haqqında bir neçə əsər yazıb.',
        'Athenian historian and soldier; in his youth he was among Socrates’ companions and wrote several works about him.',
      ),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      person: 'aristotle',
      why: T(
        'Platonun tələbəsi kimi Sokratı birbaşa tanımayıb; lakin onun “fəzilət bilikdir” tezisini tənqidi şəkildə müzakirə edir.',
        'As Plato’s student he never knew Socrates, but he discusses the thesis that virtue is knowledge critically.',
      ),
      cite: ['aristotle-ethics'],
    },
    {
      kind: 'influenced',
      person: 'nietzsche',
      why: T(
        '*Bütlərin qürubu*nda (“Sokrat problemi”) Sokratı ağlı instinktlərə qarşı qoyan bir “tənəzzül” simvolu kimi tənqid edir.',
        'In *Twilight of the Idols* (“The Problem of Socrates”) he attacks Socrates as a symptom of decline who set reason against instinct.',
      ),
      cite: ['nietzsche-src'],
    },
  ],
  critiques: [
    {
      title: T('Tarixi Sokratı bilmək mümkündürmü?', 'Can we know the historical Socrates?'),
      objection: T(
        'Mənbələr bir-birinə ziddir və hər müəllif Sokratı öz məqsədinə görə təsvir edir; ona görə “Sokratın fəlsəfəsi” əslində Platonun yaratdığı obrazın fəlsəfəsi ola bilər.',
        'The sources conflict and each author portrays Socrates for his own purposes; “Socrates’ philosophy” may really be the philosophy of a character Plato created.',
      ),
      reply: T(
        'Bir yanaşma (G. Vlastos-un ardınca) dialoqları yazılma sırasına görə ayırıb erkən dialoqlardakı Sokratı tarixi Sokrata yaxın sayır; digəri hər dialoqu müstəqil ədəbi bütöv kimi oxuyur. SEP qeyd edir ki, bu mübahisə bu gün bir qədər yumşalıb.',
        'One approach (following G. Vlastos) separates the dialogues by date and treats the Socrates of the early ones as close to the historical figure; another reads each dialogue as a literary whole. The SEP notes that the debate has eased somewhat.',
      ),
      cite: ['sep'],
    },
    {
      title: T('İradə zəifliyi', 'Weakness of will'),
      objection: T(
        'Aristotel iddia edir ki, insanlar bəzən nəyin yaxşı olduğunu bilə-bilə ondan uzaqlaşır — hisslər ağılla rəqabət apara bilər. Deməli, “heç kəs bilə-bilə pislik etmir” tezisi təcrübəyə zidddir.',
        'Aristotle argues that people sometimes act against what they know to be best — emotions can compete with reason. So the thesis that no one does wrong willingly conflicts with experience.',
      ),
      reply: T(
        'Aristotel özü də qəbul edir ki, zəiflik anında bilik tam “işlək” deyil — yəni Sokratla qismən razılaşır.',
        'Aristotle himself grants that in the moment of weakness knowledge is not fully active — so he partly agrees with Socrates.',
      ),
      cite: ['aristotle-ethics'],
    },
    {
      title: T('Nitsşenin tənqidi', 'Nietzsche’s critique'),
      objection: T(
        'Nitsşeyə görə Sokratın hər şeyi ağıl ilə əsaslandırmaq tələbi həyat instinktlərinə qarşı çıxan, yorğun bir mədəniyyətin əlamətidir.',
        'For Nietzsche, Socrates’ demand to justify everything by reason is a sign of a weary culture turning against life’s instincts.',
      ),
      cite: ['nietzsche-src'],
    },
  ],
  sources: [
    { id: 'apology', kind: 'primary', form: 'text', author: 'Plato', title: 'Apology of Socrates', locator: T('Stefanus səhifələri ilə (məs. 38a)', 'cited by Stephanus pages (e.g. 38a)') },
    { id: 'cooper', kind: 'primary', form: 'translation', author: 'John M. Cooper (ed.)', title: 'Plato: Complete Works', container: 'Hackett Publishing', date: '1997' },
    {
      id: 'nietzsche-src',
      kind: 'primary',
      form: 'text',
      author: 'Friedrich Nietzsche',
      title: 'Twilight of the Idols — “The Problem of Socrates”',
      container: 'Nietzsche Source, Digital Critical Edition (eKGWB)',
      url: 'https://www.nietzschesource.org/',
      accessed: ACCESSED,
    },
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'S. Sara Monoson',
      title: 'Socrates',
      container: 'Stanford Encyclopedia of Philosophy',
      date: '2005, rev. 2022',
      url: 'https://plato.stanford.edu/entries/socrates/',
      accessed: ACCESSED,
    },
    {
      id: 'aristotle-ethics',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Richard Kraut',
      title: 'Aristotle’s Ethics',
      container: 'Stanford Encyclopedia of Philosophy',
      url: 'https://plato.stanford.edu/entries/aristotle-ethics/',
      accessed: ACCESSED,
    },
  ],
}
