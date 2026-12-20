import type { Text } from './types'

/*
 * The big questions — the connective layer of the app.
 *
 * Every question links existing material by id: thought experiments
 * (problems.ts), arguments and views about God (godData.ts), schools and
 * philosophers (libraryData.ts), glossary concepts (glossary.ts), a
 * "Challenge my thinking" exercise (src/challenges/) and related questions.
 * `npm run check` verifies that every id exists.
 *
 * Writing rules: positions are described the way their best defenders would
 * describe them; no verdicts; historical claims stay at the level of
 * well-established facts (who argued what, in which work).
 */

export type QuestionId = 'ethics' | 'god' | 'self' | 'freedom' | 'knowledge' | 'justice' | 'meaning'

export type Position = {
  name: Text
  text: Text
  /** Thinkers who defended it (library ids, when they have a page). */
  people?: string[]
}

export type Question = {
  id: QuestionId
  title: Text
  /** One short line for lists. */
  short: Text
  /** Why the question matters — 2–4 sentences. */
  lede: Text
  positions: Position[]
  /** A suggested first step, in plain words. */
  start: Text
  experiments: string[]
  challenge?: string
  godArgs?: string[]
  godViews?: string[]
  schools: string[]
  people: string[]
  concepts: string[]
  related: QuestionId[]
}

export const questions: Question[] = [
  {
    id: 'ethics',
    title: { az: 'Nə etməliyəm?', en: 'What should I do?' },
    short: {
      az: 'Hərəkəti doğru edən nədir: nəticəsi, qaydası, yoxsa bizi necə insan etdiyi?',
      en: 'What makes an act right: its results, its rule, or the person it makes us?',
    },
    lede: {
      az: 'Hər gün seçim edirik və bəzi seçimlər başqa insanlara dərindən toxunur. Etika soruşur: bir hərəkəti doğru edən nədir? Onun nəticələri, tabe olduğu qayda, yoxsa bizi necə insan etdiyi? Bu cavablar çox vaxt eyni nöqtəyə gəlir — maraqlı olan onların ayrıldığı yerlərdir.',
      en: 'We choose every day, and some choices reach deep into other people’s lives. Ethics asks what makes an act right: its results, the rule it follows, or the kind of person it makes us. These answers often agree — the interesting cases are where they part.',
    },
    positions: [
      {
        name: { az: 'Nəticəçilik (utilitarizm)', en: 'Consequentialism (utilitarianism)' },
        text: {
          az: 'Doğru hərəkət, təsirlənən hər kəs üçün ən yaxşı nəticəni verəndir. Hər insanın xoşbəxtliyi və əzabı bərabər sayılır.',
          en: 'The right act is the one with the best results for everyone affected. Each person’s happiness and suffering counts equally.',
        },
        people: ['bentham', 'mill', 'singer'],
      },
      {
        name: { az: 'Deontologiya (vəzifə etikası)', en: 'Deontology (duty ethics)' },
        text: {
          az: 'Bəzi hərəkətlər nəticədən asılı olmayaraq vacib və ya qadağandır. İnsana heç vaxt sadəcə vasitə kimi yanaşmaq olmaz.',
          en: 'Some acts are required or forbidden whatever the results. A person must never be treated merely as a means.',
        },
        people: ['kant'],
      },
      {
        name: { az: 'Fəzilət etikası', en: 'Virtue ethics' },
        text: {
          az: 'Əsas sual “nə etməli?” yox, “necə insan olmalı?” sualıdır. Cəsarət, ədalət, mərhəmət kimi fəzilətlər təcrübə ilə qazanılır.',
          en: 'The key question is not only “what should I do?” but “who should I be?” Virtues such as courage, justice and compassion are learned by practice.',
        },
        people: ['aristotle', 'confucius', 'tusi'],
      },
      {
        name: { az: 'Daxili mövqe: stoisizm və buddizm', en: 'The inner stance: Stoicism and Buddhism' },
        text: {
          az: 'Stoiklər səndən asılı olanla (mühakimən, niyyətin) asılı olmayanı ayırmağı öyrədir. Buddizm əzabın kökünü yapışmaqda görür və mərhəməti yol kimi təklif edir.',
          en: 'The Stoics teach us to separate what depends on us (our judgements, intentions) from what does not. Buddhism locates the root of suffering in clinging and offers compassion as a path.',
        },
        people: ['epictetus', 'marcus', 'buddha'],
      },
    ],
    start: {
      az: '“İdarəsiz vaqon” təcrübəsi ilə başla, sonra “Məqsəd vasitəni doğruldurmu?” çağırışında öz cavabını sına.',
      en: 'Start with “The runaway wagon”, then test your answer in the “Does the end justify the means?” challenge.',
    },
    experiments: ['p-trolley', 'p-pond', 'p-promise', 'p-gyges'],
    challenge: 'harm',
    schools: ['utilitarian', 'kantian', 'virtue', 'stoic', 'buddhist', 'existential'],
    people: ['bentham', 'mill', 'kant', 'aristotle', 'confucius', 'tusi', 'singer', 'epictetus', 'buddha'],
    concepts: ['utilitarianism', 'deontology', 'categorical', 'virtue', 'golden-mean', 'trolley', 'double-effect'],
    related: ['justice', 'freedom', 'meaning'],
  },
  {
    id: 'god',
    title: { az: 'Tanrı varmı?', en: 'Does God exist?' },
    short: {
      az: 'Tanrının varlığı lehinə və əleyhinə ən güclü arqumentlər hansılardır?',
      en: 'What are the strongest arguments for and against the existence of God?',
    },
    lede: {
      az: 'Bu, insanlığın ən qədim suallarındandır. Fəlsəfə burada inancı ələ salmır və ya təbliğ etmir — səbəbləri soruşur: kainatın başlanğıcı, nizamı, pislik, sükut. Hər arqumentin ciddi müdafiəçiləri və ciddi tənqidçiləri var.',
      en: 'This is one of humanity’s oldest questions. Philosophy here neither mocks nor preaches belief — it asks for reasons: the universe’s beginning, its order, evil, silence. Every argument has serious defenders and serious critics.',
    },
    positions: [
      {
        name: { az: 'Teizm', en: 'Theism' },
        text: {
          az: 'Dünyanı yaradan və onunla əlaqədə olan şəxsi bir Tanrı var.',
          en: 'There is a personal God who created the world and relates to it.',
        },
        people: ['avicenna', 'ghazali', 'anselm', 'aquinas'],
      },
      {
        name: { az: 'Ateizm', en: 'Atheism' },
        text: {
          az: 'Tanrının varlığına inanmaq üçün yetərli əsas yoxdur; güclü formada: Tanrı yoxdur.',
          en: 'There is not enough reason to believe God exists; in its strong form: there is no God.',
        },
      },
      {
        name: { az: 'Aqnostisizm', en: 'Agnosticism' },
        text: {
          az: 'Mövcud dəlillər məsələni həll etmir; qərarı təxirə salmaq ən dürüst mövqedir.',
          en: 'The available evidence does not settle the question; suspending judgement is the most honest stance.',
        },
      },
      {
        name: { az: 'Fideizm', en: 'Fideism' },
        text: {
          az: 'İman ağılın sübutlarına əsaslanmır və onlara ehtiyac duymur — o, başqa bir yoldur.',
          en: 'Faith does not rest on rational proofs and does not need them — it is a different path.',
        },
        people: ['pascal', 'kierkegaard'],
      },
    ],
    start: {
      az: '“Tanrı sualı” bölməsində mövqelərin xəritəsinə bax, sonra çağırışda öz mövqeyinin ən güclü tənqidi ilə qarşılaş.',
      en: 'Look at the map of views in “The question of God”, then meet the strongest criticism of your own view in the challenge.',
    },
    experiments: [],
    challenge: 'god',
    godArgs: ['kalam', 'contingency', 'design', 'moral', 'pascal', 'evil-logical', 'evil-evidential', 'hiddenness', 'parsimony'],
    godViews: ['theism', 'deism', 'pantheism', 'agnosticism', 'atheism', 'fideism'],
    schools: ['religion', 'eastern'],
    people: ['avicenna', 'ghazali', 'anselm', 'aquinas', 'spinoza', 'pascal', 'hume', 'kierkegaard'],
    concepts: ['theism', 'atheism', 'agnosticism', 'kalam', 'necessary', 'theodicy', 'occam'],
    related: ['meaning', 'knowledge', 'freedom'],
  },
  {
    id: 'self',
    title: { az: 'Mən kiməm?', en: 'Who am I?' },
    short: {
      az: 'Hüceyrələrin, xatirələrin, fikirlərin dəyişir. Səni zaman boyu “sən” edən nədir?',
      en: 'Your cells, memories and opinions change. What makes you “you” over time?',
    },
    lede: {
      az: 'Uşaqlıq şəklinə baxanda “bu mənəm” deyirik. Amma o uşağın bədəni də, düşüncələri də dəyişib. Şəxsi eynilik sualı soruşur: zaman keçdikcə eyni insan qalmağımızı təmin edən nədir — yaddaş, bədən, ruh, yoxsa heç nə?',
      en: 'Looking at a childhood photo we say “that’s me”. Yet that child’s body and thoughts have changed. The question of personal identity asks what makes us the same person over time — memory, body, soul, or nothing at all?',
    },
    positions: [
      {
        name: { az: 'Psixoloji davamlılıq', en: 'Psychological continuity' },
        text: {
          az: 'Sən yaddaş və xarakter zənciri ilə keçmişinə bağlı olduğun qədər eyni insansan. Bu fikri ilk ətraflı Con Lokk (XVII əsr) irəli sürüb.',
          en: 'You are the same person insofar as a chain of memory and character links you to your past. John Locke (17th century) first developed this view in detail.',
        },
      },
      {
        name: { az: 'Bədən və orqanizm baxışı', en: 'The bodily (organism) view' },
        text: {
          az: 'Sən canlı bir orqanizmsən. Eyni orqanizm yaşadıqca eyni insan da yaşayır — hətta yaddaş itsə belə.',
          en: 'You are a living organism. As long as the same organism lives, the same person lives — even if memory is lost.',
        },
      },
      {
        name: { az: 'Ruh və ya substansial mən', en: 'The soul or substantial self' },
        text: {
          az: 'Bədəndən fərqli, dəyişməyən bir “mən” var. İbn Sina “uçan insan” təcrübəsi ilə göstərməyə çalışıb ki, insan bədənini heç hiss etmədən də öz varlığını bilər.',
          en: 'There is a self distinct from the body that does not change. Ibn Sina’s “floating man” thought experiment aims to show that one could know one exists without sensing one’s body at all.',
        },
        people: ['avicenna', 'descartes'],
      },
      {
        name: { az: 'Mənsizlik və “dəstə” nəzəriyyəsi', en: 'No-self and the “bundle” view' },
        text: {
          az: 'Sabit bir mən yoxdur — yalnız dəyişən hisslər, düşüncələr axını var. Buddizmdə anatta (mənsizlik) təlimi və Hyumun “qavrayışlar dəstəsi” fikri bu xəttdədir.',
          en: 'There is no fixed self — only a changing stream of sensations and thoughts. The Buddhist teaching of anattā (no-self) and Hume’s “bundle of perceptions” lie along this line.',
        },
        people: ['buddha', 'hume'],
      },
    ],
    start: {
      az: '“Teseusun gəmisi” təcrübəsindən başla — gəmi haqqında sual əslində sənin haqqındadır.',
      en: 'Start with “The ship of Theseus” — the question about the ship is really about you.',
    },
    experiments: ['p-theseus'],
    challenge: 'self',
    schools: ['buddhist', 'knowledge', 'eastern'],
    people: ['buddha', 'avicenna', 'descartes', 'hume', 'bahmanyar'],
    concepts: ['identity', 'anatta', 'thought-experiment', 'heraclitus'],
    related: ['freedom', 'meaning', 'knowledge'],
  },
  {
    id: 'freedom',
    title: { az: 'Azadammı?', en: 'Am I free?' },
    short: {
      az: 'Hər şeyin səbəbi varsa, seçimlərin səndən əvvəl müəyyən olunubmu?',
      en: 'If everything has a cause, were your choices settled before you made them?',
    },
    lede: {
      az: 'Səhər çay yox, qəhvə seçdin. Başqa cür seçə bilərdinmi? Əgər beynindəki hər proses əvvəlki səbəblərdən irəli gəlirsə, seçim azadlığı illüziyadırmı? Bu sual tərif, qınaq və məsuliyyət anlayışlarımızın təməlinə toxunur.',
      en: 'This morning you chose coffee, not tea. Could you have chosen otherwise? If every process in your brain follows from earlier causes, is free choice an illusion? The question reaches the foundations of praise, blame and responsibility.',
    },
    positions: [
      {
        name: { az: 'Sərt determinizm', en: 'Hard determinism' },
        text: {
          az: 'Hər hadisə əvvəlki səbəblərlə müəyyən olunub, buna görə dərin mənada azad iradə yoxdur. Spinoza yazırdı ki, insanlar özlərini azad sanır, çünki istəklərini bilir, amma onların səbəblərini bilmir.',
          en: 'Every event is fixed by earlier causes, so there is no free will in the deep sense. Spinoza wrote that people think themselves free because they are aware of their desires but ignorant of their causes.',
        },
        people: ['spinoza'],
      },
      {
        name: { az: 'Kompatibilizm (uyuşmaçılıq)', en: 'Compatibilism' },
        text: {
          az: 'Azadlıq səbəbsizlik deyil, öz istək və düşüncənlə, məcburiyyətsiz hərəkət etməkdir. Belə azadlıq determinizmlə uyuşur. Hyum bu xətti müdafiə edib; stoiklər də oxşar fikirdə idi.',
          en: 'Freedom is not the absence of causes but acting from your own desires and reasons, without coercion. Freedom of this kind fits with determinism. Hume defended this line; the Stoics held a similar view.',
        },
        people: ['hume', 'epictetus'],
      },
      {
        name: { az: 'Libertar azad iradə', en: 'Libertarian free will' },
        text: {
          az: 'Bəzi seçimlər əvvəlki səbəblərlə tam müəyyən olunmur; seçimin mənbəyi agentin özüdür. Bu mövqe məsuliyyəti qorumaq istəyir, amma təsadüfdən necə fərqləndiyini izah etməlidir.',
          en: 'Some choices are not fully fixed by earlier causes; the agent is their source. This view wants to protect responsibility, but must explain how such choice differs from chance.',
        },
        people: ['kant', 'sartre'],
      },
    ],
    start: {
      az: '“Laplasın cini” təcrübəsi ilə başla, sonra “Seçimlərin həqiqətən sənindirmi?” çağırışında Frankfurtun məşhur nümunəsi ilə qarşılaş.',
      en: 'Start with “Laplace’s demon”, then meet Frankfurt’s famous case in the “Are your choices truly your own?” challenge.',
    },
    experiments: ['p-demon'],
    challenge: 'free-will',
    schools: ['existential', 'stoic', 'religion'],
    people: ['spinoza', 'hume', 'kant', 'sartre', 'epictetus', 'ghazali'],
    concepts: ['determinism', 'compatibilism', 'free-will'],
    related: ['self', 'ethics', 'god'],
  },
  {
    id: 'knowledge',
    title: { az: 'Nəyi bilə bilərəm?', en: 'What can I know?' },
    short: {
      az: 'Hisslər aldada bilir, yuxular real görünür. Nəyə əmin ola bilərik?',
      en: 'Senses can deceive and dreams feel real. What can we be sure of?',
    },
    lede: {
      az: 'Gözlərinə, müəllimlərinə, xəbərlərə güvənirsən. Amma hisslər aldada bilir, yuxu oyaqlıqdan seçilməyəcək qədər real ola bilər. Bilik nəzəriyyəsi soruşur: nəyi bilə bilərik və bunu necə bilirik?',
      en: 'You trust your eyes, your teachers, the news. But senses can deceive, and a dream can feel as real as waking. The theory of knowledge asks what we can know, and how we know it.',
    },
    positions: [
      {
        name: { az: 'Rasionalizm', en: 'Rationalism' },
        text: {
          az: 'Ən etibarlı bilik ağıldan gəlir. Dekart hər şeyə şübhə edib, şübhə edən “mən”in varlığına şübhə edə bilməyəcəyini tapdı.',
          en: 'The most reliable knowledge comes from reason. Descartes doubted everything and found he could not doubt the existence of the “I” who doubts.',
        },
        people: ['plato', 'descartes'],
      },
      {
        name: { az: 'Empirizm', en: 'Empiricism' },
        text: {
          az: 'Biliyin materialı təcrübədən gəlir. Hyum göstərdi ki, səbəb-nəticə əlaqəsini belə birbaşa görmürük — yalnız ardıcıllığa öyrəşirik.',
          en: 'The material of knowledge comes from experience. Hume argued that we never directly observe even cause and effect — we only grow used to sequences.',
        },
        people: ['hume'],
      },
      {
        name: { az: 'Şübhəçilik (skeptisizm)', en: 'Scepticism' },
        text: {
          az: 'Tam əminlik əlçatmaz ola bilər. Qəzali “Zəlalətdən xilas” əsərində hisslərə və ağıla güvənin necə sarsıldığını təsvir edir; Dekart şübhəni metod kimi işlədib.',
          en: 'Full certainty may be out of reach. In “Deliverance from Error” al-Ghazali describes how his trust in the senses and in reason was shaken; Descartes used doubt as a method.',
        },
        people: ['ghazali', 'descartes'],
      },
      {
        name: { az: 'Kantın sintezi', en: 'Kant’s synthesis' },
        text: {
          az: 'Təcrübə məzmunu verir, ağıl isə formanı — məkan, zaman, səbəbiyyət. Dünyanı yalnız bizə göründüyü kimi bilirik.',
          en: 'Experience supplies the content, the mind supplies the form — space, time, causality. We know the world only as it appears to us.',
        },
        people: ['kant'],
      },
    ],
    start: {
      az: '“Mağara” təcrübəsi ilə başla: kölgələri həyat sanmaq nə deməkdir?',
      en: 'Start with “The cave”: what would it mean to take shadows for life?',
    },
    experiments: ['p-cave', 'p-machine'],
    schools: ['knowledge', 'eastern'],
    people: ['plato', 'descartes', 'hume', 'kant', 'ghazali', 'avicenna', 'bahmanyar'],
    concepts: ['thought-experiment', 'plato'],
    related: ['self', 'god', 'meaning'],
  },
  {
    id: 'justice',
    title: { az: 'Ədalət nədir?', en: 'What is justice?' },
    short: {
      az: 'Kim nə almalıdır və bunu kim həll edir?',
      en: 'Who should get what — and who decides?',
    },
    lede: {
      az: 'Vergilər, maaşlar, hüquqlar, cəzalar — hamısı ədalət haqqında fikirlərə söykənir. Ədalət sualı soruşur: nemətləri, yükləri və hakimiyyəti necə ədalətli bölmək olar?',
      en: 'Taxes, wages, rights, punishments — all rest on ideas about justice. The question of justice asks how goods, burdens and power can be shared fairly.',
    },
    positions: [
      {
        name: { az: 'Ədalət — qərəzsizlik kimi', en: 'Justice as fairness' },
        text: {
          az: 'Qaydaları “cəhalət pərdəsi” arxasında, cəmiyyətdə kim olacağını bilmədən seç. Roulsa görə bərabərsizlik yalnız ən zəif vəziyyətdə olanlara da fayda verirsə qəbul olunandır.',
          en: 'Choose the rules behind a “veil of ignorance”, not knowing who you will be. For Rawls, inequality is acceptable only if it also benefits the worst off.',
        },
        people: ['rawls'],
      },
      {
        name: { az: 'Hüquqlar və azadlıq', en: 'Rights and liberty' },
        text: {
          az: 'Ədalət insanların hüquqlarına və könüllü mübadiləsinə hörmətdir. Robert Nozik kimi libertarlar zorla yenidən bölgünü azadlığın pozulması sayır.',
          en: 'Justice is respect for people’s rights and voluntary exchange. Libertarians such as Robert Nozick regard forced redistribution as a violation of liberty.',
        },
      },
      {
        name: { az: 'Ümumi rifah', en: 'The general welfare' },
        text: {
          az: 'Ədalətli cəmiyyət ümumi rifahı ən yüksək edən cəmiyyətdir. Mill ədaləti ümumi faydanın ən vacib hissəsi sayırdı.',
          en: 'A just society is one that maximises overall well-being. Mill treated justice as the most important part of general utility.',
        },
        people: ['mill'],
      },
      {
        name: { az: 'Fəzilətli şəhər və ictimai müqavilə', en: 'The virtuous city and the social contract' },
        text: {
          az: 'Platon və Fərabi ədaləti birgə xoşbəxtliyə yönəlmiş nizamda görürdü. Hobbs isə ümumi hakimiyyət olmadan həyatın “tənha, yoxsul, iyrənc, vəhşi və qısa” olacağını yazırdı.',
          en: 'Plato and al-Farabi saw justice in an order aimed at shared happiness. Hobbes wrote that without a common power, life would be “solitary, poor, nasty, brutish, and short”.',
        },
        people: ['plato', 'farabi', 'hobbes', 'nizami'],
      },
    ],
    start: {
      az: '“Pərdənin arxası” təcrübəsində cəmiyyətin qaydalarını özün yaz.',
      en: 'Write the rules of a society yourself in “Behind the veil”.',
    },
    experiments: ['p-veil', 'p-gyges'],
    schools: ['justice', 'eastern', 'utilitarian', 'kantian'],
    people: ['plato', 'farabi', 'hobbes', 'rawls', 'mill', 'arendt', 'nizami'],
    concepts: ['rawls', 'nozick', 'pluralism'],
    related: ['ethics', 'freedom'],
  },
  {
    id: 'meaning',
    title: { az: 'Həyatın mənası varmı?', en: 'Does life have meaning?' },
    short: {
      az: 'Məna bizə verilib, bizim tərəfimizdən yaradılır, yoxsa heç biri?',
      en: 'Is meaning given to us, made by us — or neither?',
    },
    lede: {
      az: 'İşləyirik, sevirik, itiririk və bir gün ölürük. Bütün bunların bir məqsədi varmı? Məna kənardan — Tanrıdan və ya təbiətdən — verilir, bizim seçimlərimizlə yaradılır, yoxsa bu sualın özü yanlış qurulub?',
      en: 'We work, love, lose, and one day die. Is there a purpose to it all? Is meaning given from outside — by God or by nature — made by our choices, or is the question itself badly framed?',
    },
    positions: [
      {
        name: { az: 'Verilmiş məna', en: 'Given meaning' },
        text: {
          az: 'Həyatın mənası Tanrının məqsədindən gəlir; insan bu məqsədə yönəldikcə mənalı yaşayır.',
          en: 'Life’s meaning comes from God’s purpose; a person lives meaningfully by turning towards that purpose.',
        },
        people: ['aquinas', 'ghazali', 'pascal'],
      },
      {
        name: { az: 'Yaradılmış məna', en: 'Created meaning' },
        text: {
          az: 'Əvvəlcədən verilmiş məna yoxdur; onu seçimlərimiz və öhdəliklərimizlə yaradırıq. Kamü üçün dünya ilə insanın məna axtarışı arasındakı uyğunsuzluq absurddur və cavab ona qarşı üsyandır.',
          en: 'No meaning is given in advance; we create it through our choices and commitments. For Camus, the mismatch between the world and our search for meaning is the absurd, and the answer is revolt against it.',
        },
        people: ['sartre', 'beauvoir', 'camus'],
      },
      {
        name: { az: 'Obyektiv dəyərlər', en: 'Objective goods' },
        text: {
          az: 'Bəzi şeylər — sevgi, bilik, yaradıcılıq, fəzilət — bizim istəyimizdən asılı olmayaraq dəyərlidir. Aristotel üçün xoşbəxtlik (evdaymoniya) yaxşı yaşanmış, çiçəklənən həyatdır.',
          en: 'Some things — love, knowledge, creativity, virtue — are valuable whether or not we want them. For Aristotle, happiness (eudaimonia) is a life lived well, a flourishing life.',
        },
        people: ['aristotle'],
      },
      {
        name: { az: 'Yapışmadan azad olmaq', en: 'Letting go of clinging' },
        text: {
          az: 'Buddizmə görə əzab arzuya və sabit “mən”ə yapışmaqdan doğur; sülh bu yapışmadan azad olmaqdadır. Stoiklər isə dəyişdirə bilmədiyini qəbul etməyi öyrədir.',
          en: 'For Buddhism, suffering arises from craving and clinging to a fixed self; peace lies in release from that clinging. The Stoics teach acceptance of what we cannot change.',
        },
        people: ['buddha', 'marcus'],
      },
    ],
    start: {
      az: '“Sizifin daşı” təcrübəsində sabah daşı yenidən itələyib-itələməyəcəyinə qərar ver.',
      en: 'In “The stone of Sisyphus”, decide whether you will push the stone again tomorrow.',
    },
    experiments: ['p-sisyphus', 'p-machine'],
    schools: ['existential', 'virtue', 'buddhist', 'stoic', 'religion'],
    people: ['camus', 'sartre', 'beauvoir', 'aristotle', 'buddha', 'marcus', 'kierkegaard', 'pascal'],
    concepts: ['absurd', 'existentialism', 'eudaimonia', 'buddhism'],
    related: ['god', 'ethics', 'self'],
  },
]

export function findQuestion(id: string): Question | undefined {
  return questions.find((question) => question.id === id)
}

/** Questions that mention a philosopher / school / thought experiment. */
export function questionsFor(kind: 'people' | 'schools' | 'experiments', id: string): Question[] {
  return questions.filter((question) => question[kind].includes(id))
}
