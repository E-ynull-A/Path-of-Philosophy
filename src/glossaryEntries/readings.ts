import type { GlossEntry } from './types'

/*
 * Two additions kept apart from the entries themselves:
 *   interpretations — only where philosophers genuinely read the concept in different ways
 *   schools         — the Learn › Schools page a concept belongs to, where the link is clear
 */

export const interpretations: Record<string, NonNullable<GlossEntry['interpretations']>> = {
  utilitarianism: [
    {
      view: { az: 'Hərəkət utilitarizmi', en: 'Act utilitarianism' },
      text: {
        az: 'Hər bir konkret hərəkət öz nəticələrinə görə qiymətləndirilir: bu vəziyyətdə ən çox rifah gətirən hərəkət doğrudur.',
        en: 'Each particular act is judged by its own consequences: the right act is the one that brings the most welfare in this situation.',
      },
    },
    {
      view: { az: 'Qayda utilitarizmi', en: 'Rule utilitarianism' },
      text: {
        az: 'Hərəkətlər qaydalara görə qiymətləndirilir; qaydalar isə hamı tərəfindən qəbul olunduqda ən yaxşı nəticə verən qaydalardır. Bu, “bir dəfəlik” ədalətsizliklərə qarşı cavab kimi irəli sürülür.',
        en: 'Acts are judged by rules, and the rules are those whose general acceptance would have the best results. It is offered as an answer to “one-off” injustices.',
      },
    },
    {
      view: { az: 'Üstünlük utilitarizmi', en: 'Preference utilitarianism' },
      text: {
        az: 'Yaxşı olan həzz yox, varlıqların üstünlüklərinin (istəklərinin) ödənilməsidir. R. M. Heyr və Piter Singer bu xətti müdafiə ediblər.',
        en: 'What is good is not pleasure but the satisfaction of beings’ preferences. R. M. Hare and Peter Singer have defended this line.',
      },
    },
  ],
  categorical: [
    {
      view: { az: 'Bir prinsip, yoxsa bir neçə?', en: 'One principle or several?' },
      text: {
        az: 'Kant “universal qanun” və “insanlıq” formullarını eyni prinsipin ifadələri sayırdı. Bir çox şərhçi isə onların hər halda eyni nəticəni verdiyinə şübhə edir və “insanlıq” formulunu daha çox tətbiq olunan sayır.',
        en: 'Kant held the “universal law” and “humanity” formulas to express one principle. Many commentators doubt they always give the same verdict, and find the humanity formula easier to apply.',
      },
    },
    {
      view: { az: 'Konstruktivist oxunuş', en: 'Constructivist reading' },
      text: {
        az: 'Rouls və Kristin Korsqaard kimi filosoflar Kantı belə oxuyur: əxlaqi prinsiplər hazır “kəşf edilmir”, praktik ağlın öz prosedurları ilə qurulur. Realist şərhçilər isə Kantın obyektiv dəyərləri qəbul etdiyini vurğulayır.',
        en: 'Philosophers such as Rawls and Christine Korsgaard read Kant this way: moral principles are not “discovered” ready-made but constructed by practical reason’s own procedures. Realist commentators stress that Kant accepted objective values.',
      },
    },
  ],
  eudaimonia: [
    {
      view: { az: '“Xoşbəxtlik” yoxsa “çiçəklənmə”?', en: '“Happiness” or “flourishing”?' },
      text: {
        az: 'Söz çox vaxt “xoşbəxtlik” kimi tərcümə olunur, amma bu, keçici xoş əhval kimi başa düşülə bilər. Ona görə bir çox tərcüməçi “çiçəklənmə” və ya “yaxşı yaşamaq” sözünü üstün tutur.',
        en: 'The word is often translated “happiness”, but that can suggest a passing good mood. So many translators prefer “flourishing” or “living well”.',
      },
    },
    {
      view: { az: 'Əhatəli və dominant oxunuş', en: 'Inclusive and dominant readings' },
      text: {
        az: 'Aristotelin yaxşı həyatı bir çox dəyərli fəaliyyətin bütövüdürmü (əhatəli oxunuş), yoxsa onun mərkəzində bir ali fəaliyyət — nəzəri təfəkkür — durur (dominant oxunuş)? “Nikomax etikası”nın X kitabı ikinci oxunuşa əsas verir.',
        en: 'Is Aristotle’s good life a whole made of many worthwhile activities (the inclusive reading), or is one highest activity — contemplation — at its centre (the dominant reading)? Book X of the Nicomachean Ethics supports the second.',
      },
    },
  ],
  existentialism: [
    {
      view: { az: 'Dini ekzistensializm', en: 'Religious existentialism' },
      text: {
        az: 'Kyerkeqor üçün fərdin əsas seçimi Tanrı qarşısında inam sıçrayışıdır; azadlıq və narahatlıq bu münasibətin içində anlaşılır.',
        en: 'For Kierkegaard the individual’s central choice is the leap of faith before God; freedom and anxiety are understood within that relation.',
      },
    },
    {
      view: { az: 'Ateist ekzistensializm', en: 'Atheist existentialism' },
      text: {
        az: 'Sartr 1945-ci il mühazirəsində bu iki qolu özü ayırdı: Tanrı yoxdursa, insan təbiətini müəyyən edən heç nə yoxdur və dəyərlər tamamilə insan seçimidir.',
        en: 'Sartre himself drew this distinction in his 1945 lecture: if there is no God, nothing fixes human nature in advance and values are wholly a matter of human choice.',
      },
    },
  ],
  anatta: [
    {
      view: { az: 'Tam inkar', en: 'Outright denial' },
      text: {
        az: 'Teravada ənənəsində və bir çox abhidharma mətnində mənlik sadəcə dəyişən hadisələrin adıdır; onların arxasında heç bir şəxs yoxdur.',
        en: 'In the Theravada tradition and many Abhidharma texts the self is merely a name for changing events; there is no person behind them.',
      },
    },
    {
      view: { az: 'Pudqalavada', en: 'Pudgalavāda' },
      text: {
        az: 'Erkən “personalist” məktəblər yığınlarla nə eyni, nə də onlardan fərqli olan bir “şəxs”in (pudgala) olduğunu iddia etdilər. Digər buddist məktəbləri bunu bidət saydı.',
        en: 'Early “personalist” schools held that there is a “person” (pudgala) neither identical to the aggregates nor different from them. Other Buddhist schools counted this as heresy.',
      },
    },
    {
      view: { az: 'Praktik oxunuş', en: 'A practical reading' },
      text: {
        az: 'Bəzi müasir şərhçilər Buddanın metafizik iddia irəli sürmədiyini, sadəcə heç bir yığını “mən” kimi qəbul etməməyi öyrətdiyini deyir. Bu oxunuş mübahisəlidir.',
        en: 'Some modern interpreters say the Buddha made no metaphysical claim but simply taught not to take any aggregate as “self”. This reading is disputed.',
      },
    },
  ],
  zen: [
    {
      view: { az: 'Qəfil və tədrici oyanış', en: 'Sudden and gradual awakening' },
      text: {
        az: 'Çan ənənəsinin hekayəsinə görə “Cənub” məktəbi (Huineng) oyanışın qəfil gəldiyini, “Şimal” məktəbi (Şenxiu) isə tədricən gəldiyini deyirdi. Tarixçilər bu ayrımın sonrakı polemikada kəskinləşdirildiyini qeyd edir.',
        en: 'According to the Chan tradition’s own story, the “Southern” school (Huineng) taught that awakening is sudden and the “Northern” school (Shenxiu) that it is gradual. Historians note that the contrast was sharpened in later polemics.',
      },
    },
  ],
  pantheism: [
    {
      view: { az: 'Panteist, yoxsa ateist?', en: 'Pantheist or atheist?' },
      text: {
        az: 'Spinozanı bəziləri “Tanrıya məst olmuş insan” (Novalis), bəziləri isə gizli ateist saydı. 1785-ci ildə Yakobi ilə Mendelson arasında başlayan “panteizm mübahisəsi” alman fəlsəfəsində bu sualı mərkəzə gətirdi.',
        en: 'Some saw Spinoza as a “God-intoxicated man” (Novalis), others as a covert atheist. The “pantheism controversy” that began between Jacobi and Mendelssohn in 1785 put this question at the centre of German philosophy.',
      },
    },
  ],
  compatibilism: [
    {
      view: { az: 'Klassik kompatibilizm', en: 'Classical compatibilism' },
      text: {
        az: 'Hobbs və Hyum: azadlıq istədiyini maneəsiz edə bilməkdir. Tənqid: bu, istəklərin özünün haradan gəldiyini soruşmur.',
        en: 'Hobbes and Hume: freedom is being able to do what you want without hindrance. The objection: this does not ask where the wants themselves come from.',
      },
    },
    {
      view: { az: 'İyerarxik baxış', en: 'Hierarchical view' },
      text: {
        az: 'Frankfurt: azad iradə ilk dərəcəli istəklərini daha yüksək dərəcəli istəklə təsdiqləməkdir.',
        en: 'Frankfurt: free will is endorsing your first-order desires with a higher-order desire.',
      },
    },
    {
      view: { az: 'Səbəblərə həssaslıq', en: 'Reasons-responsiveness' },
      text: {
        az: 'Con Martin Fişer və Mark Ravizza: məsuliyyət üçün lazım olan, hərəkətin səbəblərə cavab verə bilən mexanizmdən çıxmasıdır.',
        en: 'John Martin Fischer and Mark Ravizza: what responsibility requires is that the act issue from a mechanism that can respond to reasons.',
      },
    },
  ],
  'thought-experiment': [
    {
      view: { az: 'Gizli arqument', en: 'Disguised arguments' },
      text: {
        az: 'Con Norton: hər düşüncə təcrübəsi əslində adi arqumentdir; təsvir yalnız onu canlı edir və yeni bilik mənbəyi deyil.',
        en: 'John Norton: every thought experiment is really an ordinary argument; the scenario only makes it vivid and is no new source of knowledge.',
      },
    },
    {
      view: { az: 'Platonçu baxış', en: 'Platonist view' },
      text: {
        az: 'Ceyms Robert Braun: bəzi düşüncə təcrübələri (məsələn, Qalileyinki) təbiət qanunlarına birbaşa, a priori baxış verir.',
        en: 'James Robert Brown: some thought experiments (Galileo’s, for example) give a direct, a priori insight into laws of nature.',
      },
    },
  ],
}

export const schools: Record<string, string[]> = {
  utilitarianism: ['utilitarian'],
  categorical: ['kantian'],
  deontology: ['kantian'],
  trolley: ['utilitarian', 'kantian'],
  stoicism: ['stoic'],
  existentialism: ['existential'],
  absurd: ['existential'],
  virtue: ['virtue'],
  'golden-mean': ['virtue'],
  eudaimonia: ['virtue'],
  buddhism: ['buddhist'],
  dana: ['buddhist'],
  zen: ['buddhist'],
  anatta: ['buddhist'],
  pluralism: ['justice'],
  identity: ['knowledge'],
  'thought-experiment': ['knowledge'],
  theism: ['religion'],
  deism: ['religion'],
  pantheism: ['religion'],
  panentheism: ['religion'],
  polytheism: ['religion'],
  agnosticism: ['religion'],
  atheism: ['religion'],
  fideism: ['religion'],
  theodicy: ['religion'],
  evil: ['religion'],
  kalam: ['religion', 'eastern'],
  necessary: ['religion', 'eastern'],
}
