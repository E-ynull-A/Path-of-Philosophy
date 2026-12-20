import type { Ending } from './types'

export const endings: Ending[] = [
  {
    id: 'stoic',
    school: 'stoic',
    title: { az: 'Sakit dairə', en: 'The quiet circle' },
    body: {
      az: 'Bu yolda seçimlərin dəfələrlə eyni suala qayıtdı: nə səndən asılıdır, nə asılı deyil? Sən bütün dünyanı idarə etməyə çalışmadın. Sözünə, hərəkətinə, sakitliyinə sahib çıxdın. Stoiklər — Epiktet, Mark Avreli — azadlığı məhz burada görürdü: hadisəni yox, ona münasibətini seçməkdə.\n\nBu, soyuqluq demək deyil. Amma sərhədin qiyməti var: bəzən sərhədin o biri tərəfində bir insan qalır. Bir neçə seçim səni stoik etmir. Yalnız göstərir ki, bu hekayədə hansı suala daha çox söykəndin.',
      en: 'On this road your choices kept coming back to one question: what is up to you, and what is not? You didn’t try to control the whole world. You took charge of your words, your actions, your calm. The Stoics — Epictetus, Marcus Aurelius — located freedom exactly there: not in choosing what happens, but in choosing how you meet it.\n\nThat isn’t coldness. But a limit has a price: sometimes a person is left on the other side of it. A few choices don’t make you a Stoic. They only show which question you leaned on most in this story.',
    },
    question: {
      az: 'Dəyişə bilmədiyini qəbul etməklə, dəyişə biləcəyini etməmək arasındakı sərhəd haradadır?',
      en: 'Where is the line between accepting what you can’t change and not doing what you could?',
    },
    reading: [
      {
        work: { az: 'Epiktet — Təlimat kitabçası (Enxiridion)', en: 'Epictetus — Enchiridion (The Handbook)' },
        why: {
          az: 'Cəmi 50 səhifə. Qısa, aydın: nə səndən asılıdır, nə asılı deyil.',
          en: 'About 50 pages. Short and clear: what is up to you, and what is not.',
        },
      },
      {
        work: { az: 'Mark Avreli — Özümlə söhbət (Meditasiyalar)', en: 'Marcus Aurelius — Meditations' },
        why: {
          az: 'Bir imperatorun özü üçün yazdığı gündəlik. İstənilən səhifədən başlamaq olar.',
          en: 'An emperor’s private journal. You can open it on any page.',
        },
      },
    ],
  },
  {
    id: 'utilitarian',
    school: 'utilitarian',
    title: { az: 'Ən çoxun xeyri', en: 'The greatest number' },
    body: {
      az: 'Seçimlərin çox vaxt bir suala qayıtdı: bundan sonra ağrı azalır, yoxsa artır? Bentam və Mill bu sualı əxlaqın özəyi sayırdı. Sən onu soyuq hesab kimi yox, kiminsə qışı necə keçirəcəyi barədə sual kimi verdin.\n\nBu yolun kölgəsi də var: hesabın içində bir insanın üzü itə bilər, və nəticəni əvvəlcədən heç kim tam bilmir. Sənin yolunda da nəticələr həmişə gözlədiyin kimi çıxmadı. Bu, kim olduğunu yox, bu hekayədə nəyə daha çox baxdığını göstərir.',
      en: 'Your choices often came back to one question: after this, does pain go down or up? Bentham and Mill took that question to be the core of morality. You asked it not as cold arithmetic, but as a question about how someone would get through the winter.\n\nThis road has a shadow: inside the sum, one person’s face can disappear, and nobody knows the outcome fully in advance. On your road, too, results didn’t always turn out as you expected. This shows not who you are, but what you paid most attention to in this story.',
    },
    question: {
      az: 'Nəticəni bilmədən verdiyin qərarı nəyə görə qiymətləndirmək lazımdır — niyyətə, yoxsa sonra baş verənə?',
      en: 'When you decide without knowing the outcome, what should the decision be judged by — the intention, or what happens next?',
    },
    reading: [
      {
        work: { az: 'Con Stüart Mill — Utilitarizm', en: 'John Stuart Mill — Utilitarianism' },
        why: {
          az: 'Qısa kitab. “Ən böyük xoşbəxtlik” fikrini insan dilində izah edir.',
          en: 'A short book that explains “the greatest happiness” in a human voice.',
        },
      },
      {
        work: { az: 'Piter Singer — Xilas edə biləcəyin həyat', en: 'Peter Singer — The Life You Can Save' },
        why: {
          az: 'Müasir və praktik: bu fikir bu gün necə yaşanır?',
          en: 'Modern and practical: how does this idea work in real life today?',
        },
      },
    ],
  },
  {
    id: 'kantian',
    school: 'kantian',
    title: { az: 'Hamı üçün qayda', en: 'A rule for everyone' },
    body: {
      az: 'Sən “bircə dəfəlik istisna” sözünə çox inanmadın. Soruşdun: hamı belə etsə, nə olar? Kim olursa olsun, ölçü eyni qalsın. Bu, Kantın sualıdır: yalan, aldatma, insanı alət etmək yaxşı nəticə ilə təmizlənmir.\n\nBu yol sərtdir. Uşaq, dərman, aclıq istisna istəyəndə ürək titrəyir — sənin yolunda da titrədi. Kant özü də deyirdi ki, qayda insana hörmət üçündür. Sual açıq qalır: qayda hansı anda qarşısındakı insanı görməyi dayandırır?',
      en: 'You didn’t put much faith in “just this once”. You asked: what if everyone did this? Whoever it is, the measure should stay the same. That is Kant’s question: lying, deceiving, using a person as a tool are not washed clean by a good result.\n\nThis road is strict. When a child, medicine or hunger asks for an exception, the heart trembles — on your road it did too. Kant himself held that the rule exists out of respect for persons. The question stays open: at what point does a rule stop seeing the person in front of it?',
    },
    question: {
      az: 'Elə bir qayda varmı ki, onu sevdiyin insan üçün də pozmazsan? Niyə məhz o?',
      en: 'Is there a rule you wouldn’t break even for someone you love? Why that one?',
    },
    reading: [
      {
        work: { az: 'Kant — Əxlaq metafizikasının əsasları (qısa hissələr)', en: 'Kant — Groundwork of the Metaphysics of Morals (short sections)' },
        why: {
          az: 'Dili ağırdır, amma əsas fikir bir cümlədir. Əvvəl qısa xülasəsini oxu.',
          en: 'The prose is heavy, but the main idea fits in one sentence. Start with a summary.',
        },
      },
      {
        work: { az: 'Maykl Sendel — Ədalət (kitab və Harvard mühazirələri)', en: 'Michael Sandel — Justice (book and Harvard lectures)' },
        why: {
          az: 'Kantı və digərlərini canlı nümunələrlə izah edir. Mühazirələri YouTube-da var.',
          en: 'Explains Kant and others with lively examples. The lectures are on YouTube.',
        },
      },
    ],
  },
  {
    id: 'existential',
    school: 'existential',
    title: { az: 'Özünü yazan yol', en: 'The self-written road' },
    body: {
      az: 'Sən hazır cavab gözləmədin. Bir neçə dəfə qərarı başqasının yerinə verməkdən imtina etdin, ya da özünü açıq şəkildə qərarın müəllifi saydın. Sartr deyirdi: əvvəl varsan, sonra seçimlərinlə kim olduğunu qurursan. Bovuar əlavə edirdi: öz azadlığını istəmək başqalarının azadlığını da istəmək deməkdir.\n\nBu azadlıq yüngül deyil. Bəhanə azalır. Amma bir sual açıq qalır: qərarı başqasına qaytarmaq nə vaxt hörmətdir, nə vaxt yükdən qaçmaq?',
      en: 'You didn’t wait for a ready-made answer. Several times you refused to decide on someone else’s behalf, or openly counted yourself the author of a decision. Sartre said: first you exist, then you build who you are through your choices. Beauvoir added: to want your own freedom is also to want the freedom of others.\n\nThis freedom isn’t light. Excuses get thinner. But one question stays open: when is handing a decision back to others respect, and when is it escaping the weight?',
    },
    question: {
      az: 'Bu hekayədə hansı qərarı “bunu mən etdim” deyərək tam öz üzərinə götürə bilərsən?',
      en: 'Which decision in this story could you fully own, saying “I did that”?',
    },
    reading: [
      {
        work: { az: 'Sartre — Ekzistensializm humanizmdir', en: 'Sartre — Existentialism Is a Humanism' },
        why: {
          az: 'Bir mühazirədir, bir axşama oxunur. “Varlıq mahiyyətdən əvvəl gəlir” fikri buradadır.',
          en: 'A single lecture — one evening’s read. “Existence precedes essence” lives here.',
        },
      },
      {
        work: { az: 'Camus — Sizif mifi', en: 'Camus — The Myth of Sisyphus' },
        why: {
          az: 'Daşı yenə qaldırmaq. Və buna baxmayaraq Sizifi xoşbəxt təsəvvür etmək.',
          en: 'Lifting the stone again — and still imagining Sisyphus happy.',
        },
      },
    ],
  },
  {
    id: 'virtue',
    school: 'virtue',
    title: { az: 'Qızıl orta', en: 'The golden mean' },
    body: {
      az: 'Sən təkcə “indi nə edim?” yox, “bunu edən necə insan olur?” sualını da verdin. Çox vaxt iki ifrat arasında yol axtardın: nə satmaq, nə də susmaq; nə yalnız qayda, nə yalnız ürək. Aristotel buna qızıl orta deyirdi, və deyirdi ki, onu tapmaq nə hər kəsin işidir, nə də asandır.\n\nOrta yolun da riski var: üçüncü yol hər dəfə tapılmır, bəzən “ortada qalmaq” qərardan qaçmaq olur. Bir neçə seçim xarakter deyil. Amma xarakter belə seçimlərdən yığılır.',
      en: 'You asked not only “what do I do now?” but also “what kind of person does this?” Again and again you looked for a path between two extremes: neither betray nor stay silent; neither only the rule nor only the heart. Aristotle called it the golden mean, and said that finding it is neither everyone’s work nor easy.\n\nThe middle path has its risk: a third way can’t always be found, and sometimes “staying in the middle” is a way of avoiding a decision. A few choices aren’t a character. But character is built out of choices like these.',
    },
    question: {
      az: 'Bu yolda “ortanı tapdım” dediyin anlardan hansı əslində çətin seçimi təxirə salmaq idi?',
      en: 'Of the moments on this road when you felt you’d “found the middle”, was any of them really a way of putting off a hard choice?',
    },
    reading: [
      {
        work: { az: 'Aristotel — Nikomax etikası (II kitab)', en: 'Aristotle — Nicomachean Ethics (Book II)' },
        why: {
          az: 'Fəzilətin istedad yox, məşq olduğunu izah edir. II kitabdan başla.',
          en: 'Explains that virtue is practice, not talent. Start with Book II.',
        },
      },
    ],
  },
  {
    id: 'buddhist',
    school: 'buddhist',
    title: { az: 'Yüngül əl', en: 'The light hand' },
    body: {
      az: 'Sən çox vaxt kimin günahkar olduğundan əvvəl ağrının özünə baxdın. Qisasa, inada, “mən haqlıyam” cümləsinə yapışmamağa çalışdın. Buddist ənənədə mərhəmət zəiflik deyil: başqasının ağrısını kiminsə günahı kimi yox, insan halı kimi görməkdir.\n\nAmma ağrını azaltmaq istəyi bəzən çətin həqiqəti təxirə salır, və hər ağrıya eyni anda çatmaq olmur. Bu yol kim olduğunu yox, bu hekayədə nəyə daha çox həssas olduğunu göstərir.',
      en: 'You often looked at the pain itself before asking whose fault it was. You tried not to cling — to revenge, to stubbornness, to “I am right”. In the Buddhist tradition compassion isn’t weakness: it is seeing another person’s pain as a human condition, not just someone’s fault.\n\nBut the wish to ease pain sometimes puts off a hard truth, and nobody reaches every pain at once. This road shows not who you are, but what you were most sensitive to in this story.',
    },
    question: {
      az: 'Kiminsə ağrısını azaltmaq istəyi səni nə vaxt ona həqiqəti deməkdən saxlayıb?',
      en: 'When has wanting to ease someone’s pain kept you from telling them the truth?',
    },
    reading: [
      {
        work: { az: 'Dhammapada', en: 'The Dhammapada' },
        why: {
          az: 'Qısa misralar toplusu. Hər gün bir-iki misra oxumaq olar.',
          en: 'A collection of short verses. Read one or two a day.',
        },
      },
    ],
  },
  {
    id: 'fractured',
    school: 'fractured',
    title: { az: 'Çatlamış güzgü', en: 'The cracked mirror' },
    body: {
      az: 'Yol səni bir məktəbə yox, toqquşmaya gətirdi. Bəzən qaydanı, bəzən nəticəni, bəzən azadlığı, bəzən mərhəməti seçdin — və onlar bir-birinə qarşı çəkdi.\n\nBu, qarışıqlıq demək deyil. Ola bilər ki, sən hər vəziyyətə ayrıca baxdın: Muradın qarşısında bir şey, Raufun qarşısında başqa şey vacib idi. İsaya Berlin deyirdi: yaxşı dəyərlər də bir-biri ilə toqquşa bilər, və onları bir ölçüyə gətirmək mümkün olmaya bilər. Çatlamış güzgü də görür — sadəcə bir neçə bucaqdan.',
      en: 'The road didn’t lead you to one school but to a collision. Sometimes you chose the rule, sometimes the outcome, sometimes freedom, sometimes mercy — and they pulled against each other.\n\nThat doesn’t mean confusion. Perhaps you looked at each situation on its own terms: facing Murad one thing mattered, facing Rauf another. Isaiah Berlin said good values can clash, and may not be measurable on a single scale. A cracked mirror still sees — just from several angles at once.',
    },
    question: {
      az: 'Seçimlərini birləşdirən bir şey varmı — yoxsa onları birləşdirmək lazım deyil?',
      en: 'Is there something that ties your choices together — or do they not need to be tied together?',
    },
    reading: [
      {
        work: { az: 'Isaiah Berlin — Azadlığın iki anlayışı', en: 'Isaiah Berlin — Two Concepts of Liberty' },
        why: {
          az: 'İki yaxşı şeyin eyni anda sığmaya biləcəyini göstərir. Bu, bəhanə yox, xəritədir.',
          en: 'Shows that two good things may not fit together. A map, not an excuse.',
        },
      },
      {
        work: { az: 'Yostein Qorder — Sofinin dünyası', en: 'Jostein Gaarder — Sophie’s World' },
        why: {
          az: 'Roman şəklində bütün fəlsəfə tarixi. Hər məktəbə bir az baxmaq üçün ideal başlanğıc.',
          en: 'The whole history of philosophy as a novel. A perfect start for tasting every school.',
        },
      },
    ],
  },
]
