import { T } from '../../profiles/text'
import type { Chapter, ConceptEntry } from '../types'

export const intro = T(
  'Azad iradə problemi bu sualdan başlayır: seçimlərimiz həqiqətən bizdən asılıdırmı? Yoxsa onlar bizdən əvvəlki səbəblərin — təbiət qanunlarının, irsiyyətin, tərbiyənin, şəraitin — zəruri nəticəsidir? Sualın ağırlığı onun gündəlik həyatımıza toxunmasındadır. İnsanı tərifləyirik, qınayırıq, cəzalandırırıq, özümüzü günahkar sayırıq. Bütün bunlar insanın etdiyinə görə cavabdeh olduğunu fərz edir. Bu fərziyyənin dünya haqqında bildiklərimizlə uyuşub-uyuşmadığı fəlsəfənin ən köhnə və hələ də həll olunmamış mübahisələrindən biridir.',
  'The problem of free will begins with a simple question: are our choices really up to us, or are they the necessary result of causes that came before us — laws of nature, heredity, upbringing, circumstance? The question matters because it reaches into ordinary life. We praise and blame, we punish, we feel guilty, and all of this assumes that people answer for what they do. Whether that assumption fits with what we know about the world is one of the oldest debates in philosophy, and it is still open.',
)

export const summary = T(
  'Sual budur: insan seçimlərinə görə məsuliyyət daşımaq üçün lazım olan nəzarətə malikdirmi? Determinizm doğrudursa, hər seçim keçmişlə və təbiət qanunları ilə müəyyən olunur. Kompatibilistlər bunun azadlığa mane olmadığını deyir. İnkompatibilistlər isə mane olduğunu deyir: onların bir qismi (libertarlar) bəzi seçimlərimizin determinə olunmadığını, digər qismi isə məsuliyyətin ciddi formasının mümkün olmadığını müdafiə edir.',
  'The question: do people have the kind of control over their choices that responsibility requires? If determinism is true, every choice is fixed by the past and the laws of nature. Compatibilists say this does not rule out freedom. Incompatibilists say it does — some of them (libertarians) hold that some of our choices are not determined, others that responsibility in the strong sense is impossible.',
)

export const overview: Chapter[] = [
  {
    id: 'essence',
    title: T('Sualın mahiyyəti', 'What is being asked'),
    blocks: [
      {
        type: 'p',
        text: T(
          'Gündəlik dildə “azad” sözü çox şey bildirir: həbsdə olmamaq, kiminsə əmri altında olmamaq, istədiyini edə bilmək. Azad iradə problemi bunlardan daha dərin bir şeyi soruşur. Tutaq ki, heç kim səni məcbur etmir və sən istədiyini edirsən. Sual qalır: bu istəyin özü haradan gəlir? Əgər o, səndən əvvəl mövcud olmuş səbəblərin zəruri nəticəsidirsə, onu həqiqətən “sənin” seçimin adlandırmaq olarmı?',
          'In everyday speech “free” means many things: not being in prison, not being under someone’s orders, being able to do what you want. The problem of free will asks about something deeper. Suppose no one forces you and you do what you want. A question remains: where does the wanting itself come from? If it is the necessary result of causes that existed before you, can it really be called *your* choice?',
        ),
      },
      {
        type: 'p',
        text: T(
          'Müasir fəlsəfədə azad iradə çox vaxt mənəvi məsuliyyətlə birlikdə müəyyənləşdirilir: o, insanın etdiyinə görə həqiqətən tərifə və ya qınağa layiq olması üçün lazım olan nəzarət növüdür. Bu nəzarətin nədən ibarət olduğu haqqında iki əsas fikir var. Birincisi *alternativ imkanlar*dır: azad hərəkət edən insan başqa cür də edə bilərdi. İkincisi *mənbəlik*dir: hərəkətin əsl mənbəyi insanın özü olmalıdır, kənar qüvvələr deyil. Mübahisənin böyük hissəsi bu iki tələbdən hansının vacib olduğu və onların determinizmlə uyuşub-uyuşmadığı haqqındadır.',
          'In contemporary philosophy free will is usually defined together with moral responsibility: it is the kind of control a person needs in order really to deserve praise or blame for what they do. There are two main ideas of what that control consists in. The first is *alternative possibilities*: someone who acts freely could have done otherwise. The second is *sourcehood*: the agent, not outside forces, must be the real source of the act. Much of the debate is about which of these requirements matters and whether either fits with determinism.',
        ),
        cite: ['sep-freewill'],
      },
      {
        type: 'p',
        text: T(
          'Problemi bir neçə ayrı suala bölmək faydalıdır. Birincisi metafizik sualdır: dünya determinə olunubmu? İkincisi konseptual sualdır: əgər determinə olunubsa, bu, azadlığı istisna edirmi? Üçüncüsü praktik sualdır: məsuliyyət, cəza və mənəvi hisslərimiz bu suallara verilən cavabdan necə asılıdır? Bu bölmələr qarışdırılanda mübahisə dolaşıq görünür; ayrılanda isə hər mövqenin nəyi iddia etdiyi aydınlaşır.',
          'It helps to split the problem into separate questions. The first is metaphysical: is the world determined? The second is conceptual: if it is, does that rule out freedom? The third is practical: how do responsibility, punishment and our moral feelings depend on the answers? When these are mixed up the debate looks tangled; kept apart, it becomes clear what each position claims.',
        ),
      },
    ],
  },
  {
    id: 'why',
    title: T('Niyə bu sual mübahisəlidir?', 'Why is it controversial?'),
    blocks: [
      {
        type: 'p',
        text: T(
          '[[g:determinism|Determinizm]] təxminən belə ifadə olunur: müəyyən bir anda dünyanın vəziyyəti və təbiət qanunları birlikdə bundan sonra baş verəcək hər şeyi müəyyən edir. Determinizm proqnozlaşdırma ilə eyni şey deyil — heç kimin hesablaya bilmədiyi bir dünya da determinə oluna bilər. O, tale ilə də eyni deyil: tale nə etsən də müəyyən nəticənin gələcəyini deyir, determinizm isə nəticənin məhz sənin etdiklərin vasitəsilə gəldiyini.',
          '[[g:determinism|Determinism]] can be put roughly like this: the state of the world at one moment, together with the laws of nature, fixes everything that happens afterwards. Determinism is not the same as predictability — a world nobody could calculate may still be determined. Nor is it fate: fate says a certain outcome will come whatever you do, while determinism says the outcome comes precisely through what you do.',
        ),
        cite: ['sep-determinism'],
      },
      {
        type: 'p',
        text: T(
          'Çətinlik ondadır ki, hər iki ehtimal azadlığa təhlükə kimi görünür. Dünya determinə olunubsa, səndən min il əvvəlki hadisələr və təbiət qanunları bu səhərki seçimini artıq müəyyən edib; nə keçmiş, nə də qanunlar səndən asılı deyil. Dünya determinə olunmayıbsa və seçimin əvvəlki heç nə ilə müəyyən olunmursa, onda seçim təsadüfə bənzəyir — təsadüf isə nəzarət deyil. Bu, bəzən “azad iradə dilemması” adlanır: nə determinizm, nə də təsadüf bizə lazım olan nəzarəti verir kimi görünür.',
          'The difficulty is that both possibilities seem to threaten freedom. If the world is determined, events a thousand years before you and the laws of nature have already fixed this morning’s choice, and neither the past nor the laws are up to you. If the world is not determined and nothing earlier settles your choice, the choice starts to look like chance — and chance is not control. This is sometimes called the dilemma of free will: neither determinism nor chance seems to give us the control we want.',
        ),
        cite: ['sep-freewill', 'sep-incompat'],
      },
      {
        type: 'p',
        text: T(
          'Üstəlik, daxildən baxanda özümüzü azad hiss edirik. Qərar verərkən qarşımızda bir neçə yol varmış kimi görünür və biz onlardan birini seçirik. Bu təcrübəni ciddi qəbul etmək lazımdırmı, yoxsa o, səbəbləri görmədiyimiz üçün yaranan bir görüntüdür? Spinoza məhz bu ikinci fikri müdafiə edirdi: insanlar istəklərini bildikləri, onların səbəblərini isə bilmədikləri üçün özlərini azad sanırlar.',
          'And from the inside we feel free. When deciding, several paths seem open and we take one. Should that experience be taken seriously, or is it an appearance produced by our not seeing the causes? Spinoza defended the second view: people think themselves free because they are aware of their desires but ignorant of their causes.',
        ),
        cite: ['spinoza-ethics'],
      },
    ],
  },
  {
    id: 'assumptions',
    title: T('Əsas fəlsəfi fərziyyələr', 'The basic assumptions'),
    blocks: [
      {
        type: 'p',
        text: T(
          'Mövqelər bir neçə gizli fərziyyədə ayrılır. Onları əvvəlcədən görmək mübahisəni izləməyi asanlaşdırır:',
          'The positions part ways over a few assumptions that often go unstated. Seeing them in advance makes the debate easier to follow:',
        ),
      },
      {
        type: 'list',
        items: [
          T('“Başqa cür edə bilərdim” nə deməkdir? Eyni keçmiş və eyni qanunlar altında başqa cür etmək imkanı, yoxsa başqa cür istəsəydim, başqa cür edərdim kimi şərti imkan?', 'What does “I could have done otherwise” mean? The ability to act differently with the same past and the same laws, or a conditional ability — had I wanted otherwise, I would have acted otherwise?'),
          T('Məsuliyyət üçün alternativ imkanlar lazımdırmı? Bu fərziyyə [[c:pap|alternativ imkanlar prinsipi]] adlanır və Harri Frankfurt onu 1969-cu ildə ciddi şübhə altına alıb.', 'Does responsibility require alternative possibilities? This assumption is called the [[c:pap|principle of alternative possibilities]], and Harry Frankfurt cast serious doubt on it in 1969.'),
          T('Determinizmin doğru olub-olmaması empirik sualdır və fizikada açıq qalır; azadlığın determinizmlə uyuşub-uyuşmaması isə konseptual sualdır. Birinciyə elm cavab verə bilər, ikinciyə tək başına verə bilməz.', 'Whether determinism is true is an empirical question and remains open in physics; whether freedom is compatible with determinism is a conceptual one. Science can answer the first; it cannot answer the second on its own.'),
          T('Hansı məsuliyyətdən danışırıq? Filosoflar adətən [[c:basic-desert|əsaslı layiqlik]] mənasında məsuliyyəti (insanın sırf etdiyinə görə qınağa layiq olmasını) gələcəyə yönəlmiş məsuliyyətdən (qınağın tərbiyəvi və qoruyucu faydasından) ayırır.', 'Which responsibility are we talking about? Philosophers usually distinguish responsibility in the [[c:basic-desert|basic desert]] sense (deserving blame simply because of what one did) from forward-looking responsibility (the educational and protective use of blame).'),
        ],
        cite: ['sep-freewill', 'sep-determinism', 'sep-skeptic'],
      },
    ],
  },
  {
    id: 'stakes',
    title: T('Problemin əhəmiyyəti', 'Why it matters'),
    blocks: [
      {
        type: 'p',
        text: T(
          'Azad iradə sualı yalnız akademik maraq deyil. Cinayət hüququ insanın günahından danışır və cəzanı çox vaxt layiq olunmuş bir şey kimi əsaslandırır. Əgər heç kim əsaslı mənada layiqli deyilsə, bu əsaslandırma dəyişməli olacaq. Bəzi filosoflar — məsələn, Derk Perebum və Qreqq Karuzo — cəzanı qorunma hüququ əsasında, yoluxucu xəstəlik daşıyıcısının karantinə alınmasına bənzər şəkildə yenidən düşünməyi təklif edir.',
          'The question of free will is not only academic. Criminal law speaks of guilt and often justifies punishment as something deserved. If no one deserves anything in the basic sense, that justification would have to change. Some philosophers — Derk Pereboom and Gregg Caruso, for example — propose rethinking punishment on the basis of the right to self-protection, on the model of quarantining a carrier of a contagious disease.',
        ),
        cite: ['sep-skeptic'],
      },
      {
        type: 'p',
        text: T(
          'Sual şəxsi münasibətlərə də toxunur. P. F. Stroson göstərirdi ki, inciklik, minnətdarlıq, bağışlama kimi hisslər insanlar arasındakı həyatın ayrılmaz hissəsidir və onları nəzəriyyə naminə tərk etmək praktik olaraq ağlasığmazdır. Nəhayət, sual özümüzü necə başa düşdüyümüzə aiddir: biz öz həyatımızın müəllifiyikmi, yoxsa bizdən keçən səbəblərin yalnız bir halqasıyıq?',
          'The question also reaches personal relationships. P. F. Strawson argued that feelings such as resentment, gratitude and forgiveness are part of life among people, and that giving them up for the sake of a theory is practically inconceivable. Finally, the question concerns how we understand ourselves: are we the authors of our lives, or only one link in a chain of causes that runs through us?',
        ),
        cite: ['strawson-62', 'sep-compat'],
      },
    ],
  },
  {
    id: 'map',
    title: T('Qısa mövqe xəritəsi', 'A short map of positions'),
    blocks: [
      {
        type: 'p',
        text: T(
          'Mövqeləri iki suala verdikləri cavabla yerləşdirmək olar: azadlıq determinizmlə uyuşurmu və bizim azad iradəmiz varmı?',
          'The positions can be placed by their answers to two questions: is freedom compatible with determinism, and do we have free will?',
        ),
      },
      {
        type: 'table',
        caption: T('Əsas mövqelər iki sual üzrə', 'The main positions on two questions'),
        head: [T('Mövqe', 'Position'), T('Determinizmlə uyuşurmu?', 'Compatible with determinism?'), T('Azad iradə varmı?', 'Is there free will?'), T('Əsas fikir', 'Core idea')],
        rows: [
          [T('Kompatibilizm', 'Compatibilism'), T('Bəli', 'Yes'), T('Bəli', 'Yes'), T('Azadlıq səbəbsizlik deyil, insanın öz səbəbləri ilə hərəkət etməsidir.', 'Freedom is not the absence of causes but acting from one’s own reasons.')],
          [T('Libertarizm', 'Libertarianism'), T('Xeyr', 'No'), T('Bəli', 'Yes'), T('Bəzi seçimlər əvvəlki səbəblərlə tam müəyyən olunmur.', 'Some choices are not fully fixed by earlier causes.')],
          [T('Sərt determinizm', 'Hard determinism'), T('Xeyr', 'No'), T('Xeyr', 'No'), T('Determinizm doğrudur, ona görə də azad iradə yoxdur.', 'Determinism is true, so there is no free will.')],
          [T('Sərt inkompatibilizm', 'Hard incompatibilism'), T('Xeyr', 'No'), T('Xeyr', 'No'), T('Nə determinizm, nə də indeterminizm əsaslı layiqlik üçün lazım olan nəzarəti verir.', 'Neither determinism nor indeterminism gives the control basic desert requires.')],
        ],
        cite: ['sep-freewill', 'sep-skeptic'],
      },
      {
        type: 'note',
        tone: 'caution',
        title: T('Cədvəl haqqında', 'About the table'),
        text: T(
          'Bu cədvəl sadələşdirmədir. Məsələn, bəzi kompatibilistlər determinizmin doğru olduğunu iddia etmir, yalnız onun azadlığı istisna etmədiyini deyir; bəzi filosoflar isə “azadlıq” və “məsuliyyət” suallarına fərqli cavablar verir.',
          'The table simplifies. Some compatibilists, for instance, do not claim that determinism is true, only that it would not rule out freedom; and some philosophers answer the questions about “freedom” and “responsibility” differently.',
        ),
      },
    ],
  },
]

export const concepts: ConceptEntry[] = [
  { id: 'free-will', glossary: 'free-will', context: T('Bu səhifədə: mənəvi məsuliyyət üçün lazım olan nəzarət növü.', 'On this page: the kind of control that moral responsibility requires.') },
  { id: 'determinism', glossary: 'determinism', context: T('Proqnozlaşdırma və tale ilə qarışdırılmamalıdır: determinizm dünyanın quruluşu haqqında iddiadır, bilik haqqında deyil.', 'Not to be confused with predictability or fate: determinism is a claim about how the world is, not about what anyone knows.') },
  { id: 'compatibilism', glossary: 'compatibilism', context: T('Hobbs və Hyumdan Frankfurt, Fişer və Revizzaya qədər uzanan ənənə.', 'A tradition running from Hobbes and Hume to Frankfurt, Fischer and Ravizza.') },
  {
    id: 'incompatibilism',
    term: T('İnkompatibilizm', 'Incompatibilism'),
    def: T('Azad iradənin (və ya əsaslı məsuliyyətin) determinizmlə uyuşmadığı fikri.', 'The view that free will (or basic-desert responsibility) is incompatible with determinism.'),
    context: T('Libertarlar da, sərt determinist və sərt inkompatibilistlər də inkompatibilistdir — fərq ikinci sualdadır: azad iradə varmı?', 'Libertarians, hard determinists and hard incompatibilists are all incompatibilists — they differ on the second question: is there free will?'),
  },
  {
    id: 'libertarianism',
    term: T('Libertarizm (azad iradədə)', 'Libertarianism (about free will)'),
    def: T('Azad iradə determinizmlə uyuşmur, amma bizim azad iradəmiz var; deməli, bəzi seçimlər determinə olunmayıb.', 'Free will is incompatible with determinism, but we have it; so some choices are not determined.'),
    context: T('Siyasi libertarizmlə (minimal dövlət nəzəriyyəsi ilə) qarışdırılmamalıdır.', 'Not to be confused with political libertarianism (the theory of the minimal state).'),
  },
  {
    id: 'pap',
    term: T('Alternativ imkanlar prinsipi', 'Principle of alternative possibilities'),
    def: T('İnsan etdiyinə görə yalnız başqa cür edə bilərdisə, mənəvi cəhətdən məsuldur.', 'A person is morally responsible for what they did only if they could have done otherwise.'),
    context: T('Frankfurt 1969-cu ildə bu prinsipə qarşı əks-nümunə təklif etdi; bax: Arqumentlər və Düşüncə təcrübələri.', 'Frankfurt offered a counterexample to this principle in 1969; see Arguments and Thought experiments.'),
  },
  {
    id: 'sourcehood',
    term: T('Mənbəlik', 'Sourcehood'),
    def: T('Azad hərəkətin əsl mənbəyinin insanın özü olması tələbi.', 'The requirement that the agent be the real source of a free action.'),
    context: T('Mənbəlik inkompatibilistləri hesab edir ki, determinizmdə hərəkətin son mənbəyi insandan əvvəlki hadisələrdir.', 'Source incompatibilists hold that under determinism the ultimate source of an act lies in events before the agent.'),
  },
  {
    id: 'reactive',
    term: T('Reaktiv münasibətlər', 'Reactive attitudes'),
    def: T('İnsanların bir-birinə münasibətindən doğan hisslər: inciklik, qəzəb, minnətdarlıq, günah hissi, bağışlama.', 'Feelings that arise from how people treat one another: resentment, indignation, gratitude, guilt, forgiveness.'),
    context: T('P. F. Strosonun 1962-ci il məqaləsinin mərkəzi anlayışı.', 'The central notion of P. F. Strawson’s 1962 paper.'),
  },
  {
    id: 'basic-desert',
    term: T('Əsaslı layiqlik', 'Basic desert'),
    def: T('İnsanın tərifə və ya qınağa sırf etdiyinə görə layiq olması — nəticələrdən və faydadan asılı olmayaraq.', 'Deserving praise or blame simply because of what one did — independently of consequences or benefits.'),
    context: T('Məsuliyyət skeptikləri məhz bu növ məsuliyyəti inkar edir, qınağın gələcəyə yönəlmiş faydasını yox.', 'Sceptics about responsibility deny this kind of responsibility, not the forward-looking use of blame.'),
  },
  {
    id: 'causa-sui',
    term: T('Causa sui', 'Causa sui'),
    def: T('Latınca “özünün səbəbi”: varlığını və ya xarakterini özü yaratmış bir şey.', 'Latin for “cause of itself”: something that brought about its own existence or character.'),
    context: T('Qalen Strosonun Əsas arqumentinə görə məsuliyyət belə bir şərt tələb edir və bu şərt ödənə bilməz.', 'On Galen Strawson’s Basic Argument, responsibility would require this, and it cannot be met.'),
  },
  {
    id: 'rp',
    term: T('Hazırlıq potensialı', 'Readiness potential'),
    def: T('Könüllü hərəkətdən əvvəl beyində qeydə alınan tədricən artan elektrik fəallığı.', 'A gradual build-up of electrical activity recorded in the brain before a voluntary movement.'),
    context: T('Libet təcrübələrinin əsas ölçüsü; nəyi əks etdirdiyi hələ də mübahisəlidir.', 'The key measure in the Libet experiments; what it reflects is still disputed.'),
  },
]
