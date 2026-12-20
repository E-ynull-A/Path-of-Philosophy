import { IEP, SEP, type GlossSource } from './glossaryEntries/types'
import type { Text } from './types'

/*
 * Study notes for the thought experiments — shown on an experiment's own page
 * (#/play/experiments/<id>) once the reader has made their decision there.
 * The scenario and the readings of each choice live with the scene (problems.ts);
 * here: where the experiment comes from, why it matters, how it is criticised, and where to go next.
 */

export type ExperimentNote = {
  /** One line for the shelf: the area of philosophy. */
  field: Text
  origin: Text[]
  matters: Text
  critique: { point: Text; text: Text }[]
  /** Philosopher ids with pages in Learn. */
  people: string[]
  /** Glossary concept ids. */
  concepts: string[]
  sources: GlossSource[]
}

export const experimentNotes: Record<string, ExperimentNote> = {
  'p-trolley': {
    field: { az: 'Etika', en: 'Ethics' },
    origin: [
      {
        az: 'Problemi 1967-ci ildə ingilis filosofu Filippa Fut ikiqat nəticə doktrinasını müzakirə edən məqaləsində irəli sürdü. Onun nümunəsində tramvay sürücüsü beş nəfərin, yoxsa bir nəfərin olduğu relsi seçməli idi.',
        en: 'The problem was introduced in 1967 by the English philosopher Philippa Foot, in a paper discussing the doctrine of double effect. In her example a tram driver has to choose between a track with five people and a track with one.',
      },
      {
        az: '“Trolley problem” adını və ən məşhur variantları Cudit Jarvis Tomson verdi (1976, 1985): dəyişdiricinin yanındakı yoldan keçən və körpüdən bir adamı itələmək halı. Çoxları birincidə “çevirərəm”, ikincidə “itələmərəm” deyir — nəticə eyni olsa da. Problem məhz bu fərqi izah etməkdir.',
        en: 'Judith Jarvis Thomson gave it the name “trolley problem” and its best-known variants (1976, 1985): the bystander at the switch, and the case of pushing a man off a footbridge. Many people say “I would turn it” in the first and “I would not push” in the second — though the outcome is the same. Explaining that difference is the problem.',
      },
    ],
    matters: {
      az: 'Təcrübə iki böyük etik baxışı toqquşdurur: nəticələri sayan utilitarizm və bəzi hərəkətləri nəticədən asılı olmayaraq qadağan sayan deontologiya. Bu gün o, tibb etikasında və özü idarə olunan maşınlar haqqında müzakirələrdə də xatırlanır.',
      en: 'The experiment sets two great ethical views against each other: utilitarianism, which counts outcomes, and deontology, which holds some acts forbidden whatever the outcome. Today it is also invoked in medical ethics and in debates about self-driving cars.',
    },
    critique: [
      {
        point: { az: 'Süni dəqiqlik', en: 'Artificial certainty' },
        text: {
          az: 'Real həyatda nəticəni heç vaxt bu qədər dəqiq bilmirik və seçimlər iki ilə məhdudlaşmır. Tənqidçilər deyir ki, belə steril hallar əxlaqi həyatın əsl çətinliyini — qeyri-müəyyənliyi — kənarda qoyur.',
          en: 'In real life we never know the outcomes so exactly, and options are not limited to two. Critics say such sterile cases leave out the real difficulty of moral life — uncertainty.',
        },
      },
      {
        point: { az: 'İntuisiyalara nə qədər güvənmək olar?', en: 'How far can intuitions be trusted?' },
        text: {
          az: 'İnsanların cavabları halın necə təsvir olunmasından və suallarının sırasından asılı olaraq dəyişir. Bəziləri bundan nəticə çıxarır ki, bu intuisiyalar etik nəzəriyyə üçün zəif dəlildir; digərləri isə onları ciddi qəbul etməyin vacib olduğunu deyir.',
          en: 'People’s answers shift with how the case is described and the order of the questions. Some conclude that these intuitions are weak evidence for ethical theory; others insist they must be taken seriously.',
        },
      },
    ],
    people: ['bentham', 'mill', 'kant', 'aquinas'],
    concepts: ['trolley', 'utilitarianism', 'deontology', 'double-effect'],
    sources: [SEP('Doing vs. Allowing Harm', 'doing-allowing'), SEP('Doctrine of Double Effect', 'double-effect')],
  },

  'p-theseus': {
    field: { az: 'Metafizika · eynilik', en: 'Metaphysics · identity' },
    origin: [
      {
        az: 'Hekayəni Plutarx “Teseyin həyatı”nda nəql edir: afinalılar qəhrəmanın gəmisini əsrlərlə saxlayır, çürüyən taxtaları yenisi ilə əvəz edirdilər. Plutarxa görə gəmi filosoflar üçün “böyüyən şeylər” haqqında mübahisənin nümunəsinə çevrilmişdi — bəziləri onun eyni qaldığını, bəziləri qalmadığını deyirdi.',
        en: 'Plutarch tells the story in his Life of Theseus: the Athenians kept the hero’s ship for centuries, replacing rotten planks with new ones. According to Plutarch the ship became the philosophers’ example in the debate about “things that grow” — some said it stayed the same, others that it did not.',
      },
      {
        az: 'XVII əsrdə Tomas Hobbs tapmacanı kəskinləşdirdi (“De Corpore”, 1655): tutaq ki, kimsə çıxarılan köhnə taxtaları yığıb onlardan yenidən gəmi qurur. İndi iki gəmi var. Hansı Teseyin gəmisidir?',
        en: 'In the 17th century Thomas Hobbes sharpened the puzzle (De Corpore, 1655): suppose someone collects the old planks as they are removed and rebuilds a ship from them. Now there are two ships. Which one is Theseus’s?',
      },
    ],
    matters: {
      az: 'Sual gəmi haqqında deyil: dəyişən hər şey haqqındadır — çaylar, şəhərlər, qurumlar və sən özün. Bədəninin hüceyrələri və xatirələrin dəyişirsə, səni “eyni adam” edən nədir? Buradan şəxsiyyətin eyniliyi və məsuliyyət suallarına yol açılır.',
      en: 'The question is not about a ship: it is about everything that changes — rivers, cities, institutions and you. If your cells and memories change, what makes you “the same person”? From here the road leads to personal identity and responsibility.',
    },
    critique: [
      {
        point: { az: 'Bəlkə sual sözlər haqqındadır', en: 'Perhaps the question is about words' },
        text: {
          az: 'Bəzi filosoflara görə burada kəşf ediləcək dərin fakt yoxdur: “eyni gəmi” deyəndə nəyi nəzərdə tutduğumuzdan — materialı, formanı, yoxsa tarixi — asılı olaraq cavab dəyişir. Başqaları isə bunun həqiqi metafizik sual olduğunu müdafiə edir.',
          en: 'For some philosophers there is no deep fact to discover here: the answer changes with what we mean by “the same ship” — its matter, its form or its history. Others defend it as a genuine metaphysical question.',
        },
      },
      {
        point: { az: 'Əşyadan insana keçid', en: 'From artefacts to persons' },
        text: {
          az: 'Gəmi insan əli ilə düzəldilmiş əşyadır; onun eyniliyi bizim razılaşmalarımızdan asılı ola bilər. İnsanın isə daxili həyatı var. Ona görə gəmi haqqında cavabın şəxsiyyət haqqında nə dediyi mübahisəlidir.',
          en: 'A ship is an artefact; its identity may depend on our conventions. A person has an inner life. So it is disputed how much an answer about the ship tells us about persons.',
        },
      },
    ],
    people: ['hobbes', 'hume', 'buddha'],
    concepts: ['identity', 'anatta', 'thought-experiment'],
    sources: [SEP('Identity Over Time', 'identity-time'), SEP('Material Constitution', 'material-constitution'), SEP('Personal Identity', 'identity-personal')],
  },

  'p-cave': {
    field: { az: 'Bilik və gerçəklik', en: 'Knowledge and reality' },
    origin: [
      {
        az: 'Mağara bənzətməsi Platonun “Dövlət” əsərinin VII kitabındadır. Sokrat onu Qlaukona danışır: uşaqlıqdan zəncirlənmiş insanlar yalnız divardakı kölgələri görür və onları gerçəklik sanır. Biri azad olub günəşə çıxır, sonra geri qayıdır — və ona inanmırlar.',
        en: 'The allegory of the cave is in Book VII of Plato’s Republic. Socrates tells it to Glaucon: people chained since childhood see only shadows on a wall and take them for reality. One is freed, climbs out into the sun, then returns — and is not believed.',
      },
      {
        az: 'Platon bənzətməni təhsilin təbiətini göstərmək üçün qurur: öyrənmək boş qaba bilik tökmək deyil, bütün ruhu kölgələrdən həqiqətə tərəf çevirməkdir. Mağaradan çıxış onun ideyalar nəzəriyyəsi ilə bağlıdır; günəş ən ali ideyanı — Xeyri təmsil edir.',
        en: 'Plato builds the allegory to show the nature of education: learning is not pouring knowledge into an empty vessel but turning the whole soul from shadows towards truth. The ascent is tied to his theory of Forms; the sun stands for the highest Form — the Good.',
      },
    ],
    matters: {
      az: 'Bənzətmə hər dövrdə yenidən oxunur: gördüyümüzün nə qədəri birbaşa gerçəklikdir, nə qədəri bizə göstərilən kölgə? O, həm bilik nəzəriyyəsinin, həm də təhsil və siyasət fəlsəfəsinin başlanğıc mətnlərindəndir.',
      en: 'Every age rereads the allegory: how much of what we see is reality itself, and how much a shadow shown to us? It is a founding text for the theory of knowledge and for the philosophy of education and politics.',
    },
    critique: [
      {
        point: { az: 'Bənzətmə sübut deyil', en: 'An allegory is not a proof' },
        text: {
          az: 'Mağara təsirli obrazdır, amma kölgələrin arxasında daha həqiqi bir dünyanın olduğunu sübut etmir — bunu fərz edir. İdeyalar nəzəriyyəsini hələ Aristotel tənqid edirdi.',
          en: 'The cave is a powerful image, but it does not prove there is a truer world behind the shadows — it assumes one. The theory of Forms was criticised already by Aristotle.',
        },
      },
      {
        point: { az: 'Kim mağaradan çıxıb?', en: 'Who has left the cave?' },
        text: {
          az: 'Platon bənzətmədən siyasi nəticə çıxarır: həqiqəti görənlər idarə etməlidir. Karl Popper “Açıq cəmiyyət və onun düşmənləri”ndə (1945) bunu kəskin tənqid etdi: “mən günəşi görmüşəm” iddiası tənqiddən kənar hakimiyyətə bəraət ola bilər.',
          en: 'Plato draws a political conclusion from the allegory: those who have seen the truth should rule. Karl Popper attacked this sharply in The Open Society and Its Enemies (1945): the claim “I have seen the sun” can excuse power that is beyond criticism.',
        },
      },
    ],
    people: ['plato', 'socrates', 'aristotle'],
    concepts: ['thought-experiment'],
    sources: [SEP('Plato’s Myths', 'plato-myths'), IEP('Plato: The Republic', 'republic'), SEP('Plato’s Ethics and Politics in The Republic', 'plato-ethics-politics')],
  },

  'p-gyges': {
    field: { az: 'Etika · ədalət', en: 'Ethics · justice' },
    origin: [
      {
        az: 'Hekayə Platonun “Dövlət” əsərinin II kitabındadır. Onu Sokrat yox, Qlaukon danışır — Sokrata meydan oxumaq üçün. Çoban Giqes onu görünməz edən üzük tapır, onun köməyi ilə kraliçanı yoldan çıxarır, kralı öldürür və taxta keçir.',
        en: 'The story is in Book II of Plato’s Republic. It is told not by Socrates but by Glaucon — as a challenge to him. The shepherd Gyges finds a ring that makes him invisible, uses it to seduce the queen, kill the king and take the throne.',
      },
      {
        az: 'Qlaukonun iddiası: belə üzüyü ədalətli adama da, ədalətsizə də versək, ikisi də eyni cür davranacaq. Deməli, insanlar ədalətli olmağı özü üçün yox, yalnız tutulmaq qorxusundan seçirlər. “Dövlət”in qalan hissəsi Sokratın buna cavabıdır.',
        en: 'Glaucon’s claim: give such a ring to a just man and an unjust one, and both will behave the same. So people choose justice not for itself but only from fear of being caught. The rest of the Republic is Socrates’ answer.',
      },
    ],
    matters: {
      az: 'Təcrübə əxlaqı cəzadan və reputasiyadan ayırır və çılpaq sual qoyur: yaxşı olmağın özü insana lazımdırmı? Bu, etik eqoizm, ictimai müqavilə və xarakter haqqında müzakirələrin başlanğıc nöqtəsidir.',
      en: 'The experiment separates morality from punishment and reputation and asks the bare question: is being good itself good for a person? It is a starting point for debates on egoism, the social contract and character.',
    },
    critique: [
      {
        point: { az: 'Platonun cavabı', en: 'Plato’s reply' },
        text: {
          az: 'Sokrata görə ədalətsizlik ruhun daxili nizamını pozur: üzüyü sui-istifadə edən istəklərinin quluna çevrilir. Tənqidçilər soruşur: bu, ədalətin faydalı olduğunu göstərir, yoxsa sadəcə “ədalət”i yenidən tərif edir?',
          en: 'For Socrates injustice wrecks the inner order of the soul: whoever abuses the ring becomes the slave of his desires. Critics ask: does this show that justice pays, or merely redefine “justice”?',
        },
      },
      {
        point: { az: 'Təcrübə nəyi ölçür?', en: 'What does the test measure?' },
        text: {
          az: 'Görünməzlik insanı bütün münasibətlərdən qoparır. Ola bilər ki, təcrübə əxlaqın əsassız olduğunu yox, onun mahiyyətcə başqaları ilə birgə yaşamaqla bağlı olduğunu göstərir.',
          en: 'Invisibility cuts a person off from every relationship. Perhaps the experiment shows not that morality is groundless but that it is essentially bound up with living among others.',
        },
      },
    ],
    people: ['plato', 'socrates', 'hobbes', 'aristotle'],
    concepts: ['virtue', 'eudaimonia'],
    sources: [SEP('Plato’s Ethics and Politics in The Republic', 'plato-ethics-politics'), SEP('Egoism', 'egoism'), IEP('Egoism', 'egoism')],
  },

  'p-machine': {
    field: { az: 'Etika · yaxşı həyat', en: 'Ethics · the good life' },
    origin: [
      {
        az: 'Təcrübəni amerikalı filosof Robert Nozik “Anarxiya, dövlət və utopiya” (1974) kitabında təklif etdi. Təsəvvür et ki, neyropsixoloqlar sənə istədiyin hər təcrübəni yaşadan maşın qurublar: roman yazmaq, dost qazanmaq, sevilmək. İçəridə olanda hər şeyin gerçək olduğunu düşünəcəksən. Ömürlük qoşularsanmı?',
        en: 'The American philosopher Robert Nozick proposed the experiment in Anarchy, State, and Utopia (1974). Imagine neuropsychologists have built a machine that gives you any experience you want: writing a novel, making friends, being loved. Inside, you will think it is all real. Would you plug in for life?',
      },
      {
        az: 'Nozikin gözlədiyi cavab “yox”dur. Onun fikrincə biz təkcə hiss etmək yox, həqiqətən etmək, müəyyən cür insan olmaq və gerçəkliklə təmasda qalmaq istəyirik.',
        en: 'Nozick expected the answer “no”. On his view we want not only to feel but actually to do things, to be a certain kind of person, and to stay in contact with reality.',
      },
    ],
    matters: {
      az: 'Təcrübə hedonizmə — yaxşı həyatın yalnız xoş hisslərdən ibarət olduğu fikrinə — qarşı ən məşhur arqumentdir və klassik utilitarizmin əsasını sınağa çəkir. Virtual gerçəklik inkişaf etdikcə sual daha az xəyali görünür.',
      en: 'The experiment is the best-known argument against hedonism — the view that a good life consists only of pleasant feelings — and it tests the foundation of classical utilitarianism. As virtual reality develops the question looks less imaginary.',
    },
    critique: [
      {
        point: { az: 'Status-kvo meyli', en: 'Status quo bias' },
        text: {
          az: 'Felipe De Briqard (2010) sualı tərsinə çevirdi: sənə deyirlər ki, onsuz da maşındasan — çıxmaq istəyərsənmi? Çoxları qalmağı seçir. Bu onu göstərə bilər ki, ilkin “yox” cavabı gerçəkliyə dəyər verməkdən yox, vərdiş etdiyimiz həyata bağlılıqdan gəlir.',
          en: 'Felipe De Brigard (2010) reversed the question: you are told you are already in a machine — would you leave? Many choose to stay. This may show that the original “no” comes not from valuing reality but from attachment to the life we are used to.',
        },
      },
      {
        point: { az: 'Hedonistin cavabı', en: 'The hedonist’s reply' },
        text: {
          az: 'Hedonistlər deyir ki, maşından çəkinməyimiz onun pis olduğunu sübut etmir: intuisiyamız texnikaya inamsızlıqdan, yaxınlarımızı tərk etmək fikrindən və ya təsəvvürün çətinliyindən qaynaqlana bilər.',
          en: 'Hedonists reply that our reluctance does not prove the machine is bad: the intuition may come from distrust of the technology, the thought of abandoning loved ones, or the difficulty of imagining the case.',
        },
      },
    ],
    people: ['bentham', 'mill', 'epictetus', 'aristotle'],
    concepts: ['utilitarianism', 'eudaimonia', 'thought-experiment'],
    sources: [IEP('The Experience Machine', 'experience-machine'), SEP('Hedonism', 'hedonism'), SEP('Well-Being', 'well-being')],
  },

  'p-veil': {
    field: { az: 'Siyasi fəlsəfə · ədalət', en: 'Political philosophy · justice' },
    origin: [
      {
        az: '“Cəhalət pərdəsi” Con Roulsun “Ədalət nəzəriyyəsi” (1971) kitabının mərkəzi ideyasıdır. Rouls “ilkin vəziyyət” təsvir edir: insanlar cəmiyyətin əsas qaydalarını seçir, amma orada kim olacaqlarını — varlı ya kasıb, sağlam ya xəstə, hansı istedadla — bilmirlər.',
        en: 'The “veil of ignorance” is the central idea of John Rawls’s A Theory of Justice (1971). Rawls describes an “original position”: people choose the basic rules of society without knowing who they will be in it — rich or poor, healthy or sick, with which talents.',
      },
      {
        az: 'Roulsa görə belə şəraitdə insanlar iki prinsip seçərdi: hamı üçün bərabər əsas azadlıqlar və yalnız ən pis vəziyyətdə olanların xeyrinə işləyən bərabərsizliklər (“fərq prinsipi”). İdeya ictimai müqavilə ənənəsini — Lokku, Russonu, Kantı — davam etdirir.',
        en: 'Rawls argues that in such conditions people would choose two principles: equal basic liberties for all, and only those inequalities that work to the benefit of the worst off (the “difference principle”). The idea continues the social contract tradition of Locke, Rousseau and Kant.',
      },
    ],
    matters: {
      az: 'Pərdə ədalət haqqında düşünməyin üsuludur: öz mənafeyini bilməyən adam qaydanı özünə uyğun əyə bilməz. Kitab XX əsr siyasi fəlsəfəsinin ən çox müzakirə olunan əsəri oldu və vergi, səhiyyə, təhsil mübahisələrində hələ də istinad nöqtəsidir.',
      en: 'The veil is a method for thinking about justice: someone who does not know their own interest cannot bend the rule in their favour. The book became the most discussed work of 20th-century political philosophy and is still a reference point in arguments about tax, health care and education.',
    },
    critique: [
      {
        point: { az: 'Niyə məhz ən pis hal?', en: 'Why the worst case?' },
        text: {
          az: 'İqtisadçı Con Harsanyi oxşar pərdəni Roulsdan əvvəl təklif etmiş və başqa nəticəyə gəlmişdi: rasional insan ən pis halı yox, orta rifahı artırmağa çalışar — bu isə utilitarizmə aparır. Mübahisə risklə necə davranmalı olduğumuz haqqındadır.',
          en: 'The economist John Harsanyi proposed a similar veil before Rawls and reached a different result: a rational chooser would maximise not the worst case but average welfare — which leads to utilitarianism. The dispute is about how to deal with risk.',
        },
      },
      {
        point: { az: 'Pərdə arxasındakı “mən” kimdir?', en: 'Who is the “self” behind the veil?' },
        text: {
          az: 'Maykl Sandel kimi kommunitar tənqidçilərə görə bütün bağlılıqlarından soyulmuş insan artıq heç kim deyil: dəyərlərimiz icmamızdan gəlir. Robert Nozik isə başqa tərəfdən etiraz etdi: ədalət bölgünün son şəklinə yox, mülkiyyətin necə əldə edildiyinə baxmalıdır.',
          en: 'For communitarian critics such as Michael Sandel, a person stripped of every attachment is no one at all: our values come from our communities. Robert Nozick objected from another side: justice should look not at the final pattern of distribution but at how holdings were acquired.',
        },
      },
    ],
    people: ['rawls', 'kant', 'hobbes', 'mill'],
    concepts: ['utilitarianism', 'deontology', 'pluralism'],
    sources: [SEP('Original Position', 'original-position'), SEP('John Rawls', 'rawls'), IEP('Rawls, John', 'rawls')],
  },

  'p-pond': {
    field: { az: 'Etika · başqalarına borc', en: 'Ethics · duties to others' },
    origin: [
      {
        az: 'Nümunəni avstraliyalı filosof Piter Singer 1972-ci ildə “Aclıq, bolluq və əxlaq” məqaləsində verdi. Dayaz gölməçədə boğulan uşağın yanından keçirsən; onu xilas etmək yalnız paltarını korlayacaq. Demək olar ki, hamı razıdır: xilas etməlisən.',
        en: 'The Australian philosopher Peter Singer gave the example in his 1972 paper “Famine, Affluence, and Morality”. You walk past a child drowning in a shallow pond; saving the child will only ruin your clothes. Almost everyone agrees: you must save the child.',
      },
      {
        az: 'Singer buradan prinsip çıxarır: əgər mühüm bir şeyi qurban vermədən çox pis bir hadisənin qarşısını ala biliriksə, bunu etməliyik. Sonra soruşur: uzaqda aclıqdan ölən uşaqla gölməçədəki uşağın nə fərqi var? Məsafə əxlaqi fərq yaradırmı?',
        en: 'From this Singer draws a principle: if we can prevent something very bad without sacrificing anything of comparable importance, we ought to do it. Then he asks: what is the difference between the child in the pond and a child dying of hunger far away? Does distance make a moral difference?',
      },
    ],
    matters: {
      az: 'Arqument adi əxlaqi xəritəni dəyişir: xeyriyyə “əlavə yaxşılıq” yox, borc olur. O, qlobal yoxsulluq haqqında müzakirələrə və “effektiv altruizm” hərəkatına güclü təsir göstərib.',
      en: 'The argument redraws the ordinary moral map: charity becomes not an “extra kindness” but a duty. It has strongly influenced debates on global poverty and the “effective altruism” movement.',
    },
    critique: [
      {
        point: { az: 'Həddən artıq tələbkarlıq', en: 'Demandingness' },
        text: {
          az: 'Prinsipi ardıcıl tətbiq etsək, demək olar ki, bütün rahatlığımızdan keçməliyik. Bir çox filosof bunu arqumentin səhv olduğuna işarə sayır: əxlaq insanın öz həyatına və layihələrinə yer qoymalıdır. Singer isə nəticəni qəbul edir.',
          en: 'Applied consistently, the principle asks us to give up nearly all our comforts. Many philosophers take this as a sign the argument has gone wrong: morality must leave room for a person’s own life and projects. Singer accepts the conclusion.',
        },
      },
      {
        point: { az: 'İki hal doğrudanmı eynidir?', en: 'Are the two cases really alike?' },
        text: {
          az: 'Gölməçədə yeganə köməkçi sənsən və nəticə göz qabağındadır. Uzaq yardımda isə milyonlarla başqa adam da kömək edə bilər, yardımın təsiri qeyri-müəyyəndir və problem çox vaxt qurumlarla bağlıdır. Tənqidçilər bu fərqlərin əxlaqi çəkisi olduğunu deyir.',
          en: 'At the pond you are the only helper and the result is in plain view. With distant aid millions of others could help too, the effect of aid is uncertain, and the problem is often institutional. Critics say these differences carry moral weight.',
        },
      },
    ],
    people: ['singer', 'bentham', 'mill', 'kant'],
    concepts: ['utilitarianism', 'deontology'],
    sources: [SEP('Consequentialism', 'consequentialism'), IEP('Utilitarianism, Act and Rule', 'util-a-r')],
  },

  'p-promise': {
    field: { az: 'Etika · vədlər', en: 'Ethics · promises' },
    origin: [
      {
        az: 'Ölüm yatağında verilən gizli vəd əxlaq fəlsəfəsində utilitarizmə qarşı işlədilən klassik nümunədir. Hal elə qurulur ki, vədi pozmağın bütün adi zərərləri yox olsun: heç kim bilməyəcək, etimad sarsılmayacaq, vəd verilən adam artıq yoxdur.',
        en: 'The secret deathbed promise is a classic example in moral philosophy, used against utilitarianism. The case is built so that all the usual harms of breaking a promise disappear: nobody will know, no trust will be shaken, and the person promised is gone.',
      },
      {
        az: 'XX əsrdə V. D. Ross kimi filosoflar belə hallara əsaslanaraq deyirdilər: vədin bağlayıcı gücü təkcə nəticələrdən gəlmir. Söz vermək özü keçmişdə yaranmış bir borcdur — və bu borc yalnız daha ağır bir borc qarşısında geri çəkilə bilər.',
        en: 'In the 20th century philosophers such as W. D. Ross relied on cases like this to argue that a promise’s binding force does not come from consequences alone. Giving your word creates a duty rooted in the past — one that yields only to a weightier duty.',
      },
    ],
    matters: {
      az: 'Təcrübə soruşur: əxlaq yalnız gələcəyə — nəticələrə — baxır, yoxsa keçmişdə verdiyimiz söz də bizi bağlayır? Cavab vədlərin, müqavilələrin və vəsiyyətlərin niyə hörmətə layiq olduğunu izah etməlidir.',
      en: 'The experiment asks: does morality look only forward — to outcomes — or does a word given in the past also bind us? The answer has to explain why promises, contracts and wills deserve respect.',
    },
    critique: [
      {
        point: { az: 'Qayda utilitarizminin cavabı', en: 'The rule-utilitarian reply' },
        text: {
          az: 'Qayda utilitaristləri deyir ki, onlar da sözü tutmağı tələb edir: “faydalı görünəndə gizli vədləri poz” qaydasını hamı qəbul etsə, ölüm yatağındakı vədlərə heç kim güvənə bilməz. Tənqidçilər isə soruşur: bu konkret halda qaydaya əməl etmək üçün səbəb nədir?',
          en: 'Rule utilitarians say they too require keeping one’s word: if everyone accepted the rule “break secret promises when it looks useful”, no one could rely on a deathbed promise. Critics ask: what reason is there to follow the rule in this particular case?',
        },
      },
      {
        point: { az: 'Ölülərə borclu ola bilərikmi?', en: 'Can we owe anything to the dead?' },
        text: {
          az: 'Bəzilərinə görə artıq mövcud olmayan adama zərər vurmaq mümkün deyil, deməli, vəd öz gücünü itirib. Başqaları deyir ki, insanın həyatı boyu qurduğu planlar ölümündən sonra da pozula bilər və bu, ona edilən haqsızlıqdır.',
          en: 'Some hold that a person who no longer exists cannot be wronged, so the promise has lost its force. Others say the plans a person built during life can still be defeated after death, and that this wrongs them.',
        },
      },
    ],
    people: ['kant', 'bentham', 'mill', 'aristotle'],
    concepts: ['deontology', 'utilitarianism', 'pluralism'],
    sources: [SEP('Promises', 'promises'), SEP('Consequentialism', 'consequentialism'), IEP('Utilitarianism, Act and Rule', 'util-a-r')],
  },

  'p-sisyphus': {
    field: { az: 'Ekzistensializm · məna', en: 'Existentialism · meaning' },
    origin: [
      {
        az: 'Yunan mifində tanrılar Sizifi əbədi cəzaya məhkum edir: daşı dağın zirvəsinə qaldırmaq, onun geri yuvarlanmasını görmək və yenidən başlamaq. Mifi fəlsəfi obraza Alber Kamyu çevirdi — “Sizif haqqında mif” (1942) essesində.',
        en: 'In the Greek myth the gods condemn Sisyphus to an eternal punishment: to push a rock to the top of a mountain, watch it roll back, and begin again. Albert Camus turned the myth into a philosophical image in his essay The Myth of Sisyphus (1942).',
      },
      {
        az: 'Kamyu üçün Sizif absurd qəhrəmandır. Absurd — insanın məna tələbi ilə dünyanın susqunluğu arasındakı uyğunsuzluqdur. Sizif vəziyyətini tam dərk edir və yenə də daşa qayıdır; Kamyu esseni onu xoşbəxt təsəvvür etməyə çağırışla bitirir.',
        en: 'For Camus Sisyphus is the absurd hero. The absurd is the mismatch between our demand for meaning and the world’s silence. Sisyphus fully understands his condition and still returns to the rock; Camus ends the essay by inviting us to imagine him happy.',
      },
    ],
    matters: {
      az: 'Sizif təkrarlanan işin, bitməyən borcların, hər gün eyni yolun obrazıdır. Sual budur: son məqsəd yoxdursa, həyat yaşamağa dəyərmi — və dəyərsə, bu dəyər haradan gəlir?',
      en: 'Sisyphus is the image of repetitive work, endless obligations, the same road every day. The question is: if there is no final purpose, is life worth living — and if it is, where does that worth come from?',
    },
    critique: [
      {
        point: { az: 'Üsyan yox, ironiya', en: 'Irony, not defiance' },
        text: {
          az: 'Tomas Neygel “Absurd” (1971) məqaləsində Kamyu ilə razılaşmır: absurd dünyanın susqunluğundan yox, öz həyatımıza kənardan baxa bilməyimizdən doğur. Ona görə dramatik üsyana ehtiyac yoxdur — vəziyyətimizə bir qədər ironiya ilə yanaşmaq bəsdir.',
          en: 'Thomas Nagel, in “The Absurd” (1971), disagrees with Camus: the absurd arises not from the world’s silence but from our ability to view our own lives from outside. So dramatic defiance is not called for — a little irony about our situation is enough.',
        },
      },
      {
        point: { az: 'Məna içəridən gələ bilər', en: 'Meaning may come from within' },
        text: {
          az: 'Riçard Teylor təklif edir: təsəvvür et ki, tanrılar Sizifə daş qaldırmaq arzusunu da veriblər. Onda cəza arzunun yerinə yetməsinə çevrilir. Bəlkə məna işin nəticəsində yox, ona olan bağlılıqdadır. Tənqidçilər isə soruşur: hər bağlılıq həyatı mənalı edirmi?',
          en: 'Richard Taylor suggests: imagine the gods also gave Sisyphus the desire to roll stones. Then the punishment becomes the fulfilment of a desire. Perhaps meaning lies not in the result of the work but in our attachment to it. Critics ask: does any attachment whatever make a life meaningful?',
        },
      },
    ],
    people: ['camus', 'sartre', 'kierkegaard', 'marcus'],
    concepts: ['absurd', 'existentialism', 'stoicism'],
    sources: [SEP('Albert Camus', 'camus'), IEP('Camus, Albert', 'camus')],
  },

  'p-demon': {
    field: { az: 'Metafizika · azad iradə', en: 'Metaphysics · free will' },
    origin: [
      {
        az: 'Pyer-Simon Laplas “Ehtimallar haqqında fəlsəfi esse”də (1814) bir zəka təsvir edir: o, təbiətdəki bütün qüvvələri və hər cismin vəziyyətini bilir və bu məlumatı təhlil edə bilir. Belə zəka üçün gələcək də keçmiş kimi aydın olardı. Sonralar bu obraza “Laplasın cini” adı verildi.',
        en: 'In his Philosophical Essay on Probabilities (1814) Pierre-Simon Laplace describes an intellect that knows all the forces in nature and the state of every body, and can analyse the data. For such an intellect the future would be as clear as the past. The image later came to be called “Laplace’s demon”.',
      },
      {
        az: 'Laplasın məqsədi azad iradəni inkar etmək deyildi — o, Nyuton mexanikasının uğurundan ilhamlanaraq dünyanın qanunlara tabe olduğunu və ehtimalın sadəcə bizim biliksizliyimizin ölçüsü olduğunu göstərmək istəyirdi. Amma obraz determinizmin ən yaddaqalan ifadəsinə çevrildi.',
        en: 'Laplace was not out to deny free will — inspired by the success of Newtonian mechanics, he wanted to show that the world obeys laws and that probability merely measures our ignorance. But the image became the most memorable statement of determinism.',
      },
    ],
    matters: {
      az: 'Əgər gələcək indidən müəyyəndirsə, seçimlərimiz həqiqətən bizimdirmi? Buradan azad iradə, məsuliyyət, tərif və cəza haqqında suallar başlayır — və üç böyük cavab: sərt determinizm, libertarizm və kompatibilizm.',
      en: 'If the future is fixed from now, are our choices really ours? Here begin the questions of free will, responsibility, praise and punishment — and the three great answers: hard determinism, libertarianism and compatibilism.',
    },
    critique: [
      {
        point: { az: 'Fizika dəyişib', en: 'Physics has changed' },
        text: {
          az: 'Kvant mexanikasının geniş yayılmış şərhlərinə görə təbiətdə həqiqi təsadüf var, xaos nəzəriyyəsi isə göstərir ki, deterministik sistemləri belə praktikada proqnozlaşdırmaq olmaya bilər. Amma təsadüfün azad iradəyə kömək edib-etmədiyi ayrıca sualdır: təsadüfi hərəkət də “mənim” seçimim deyil.',
          en: 'On widely held interpretations of quantum mechanics there is genuine chance in nature, and chaos theory shows that even deterministic systems may be unpredictable in practice. But whether chance helps free will is a separate question: a random act is not “my” choice either.',
        },
      },
      {
        point: { az: 'Proqnoz və azadlıq ayrı şeylərdir', en: 'Prediction and freedom are different things' },
        text: {
          az: 'Kompatibilistlər deyir ki, zərf təhlükə deyil: dostun səni yaxşı tanıyıb seçimini qabaqcadan deyə bilirsə, bu, seçimi səndən almır. Azadlıq proqnozlaşdırılmamaqda yox, öz səbəblərinlə hərəkət etməkdədir. Tənqidçilər bunun kifayət etdiyinə şübhə edir.',
          en: 'Compatibilists say the envelope is no threat: if a friend who knows you well can tell in advance what you will choose, that does not take the choice from you. Freedom lies not in being unpredictable but in acting from your own reasons. Critics doubt that this is enough.',
        },
      },
    ],
    people: ['hobbes', 'hume', 'kant', 'sartre'],
    concepts: ['determinism', 'free-will', 'compatibilism'],
    sources: [SEP('Causal Determinism', 'determinism-causal'), SEP('Free Will', 'freewill'), SEP('Compatibilism', 'compatibilism')],
  },
}
