import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'arendt',
  intro: T(
    'Almaniyada doğulmuş, ABŞ-da yaşamış siyasi mütəfəkkir. Totalitarizmi yeni siyasi hadisə kimi təhlil edib, insan fəaliyyətini əmək, iş və hərəkət kimi ayırıb; Eyxman məhkəməsi haqqında kitabında “şərin bayağılığı” ifadəsini işlədib.',
    'A German-born political thinker who lived in the United States. She analysed totalitarianism as a new political phenomenon, divided human activity into labour, work and action, and in her book on the Eichmann trial used the phrase “the banality of evil”.',
  ),
  tradition: T('Siyasi fəlsəfə · fenomenologiya', 'Political philosophy · phenomenology'),
  overview: [
    {
      type: 'p',
      text: T(
        'Hanna Arendt 1906-da Hannoverdə doğulub. Marburqda Haydeggerin yanında oxuyub, Freyburqda Husserlin mühazirələrini dinləyib, Heydelberqdə Karl Yaspersin rəhbərliyi ilə 1929-da doktorluq işini bitirib. 1933-də Almaniyadan qaçıb, 1941-ə qədər Parisdə yəhudi qaçqın təşkilatlarında işləyib, sonra ABŞ-a köçüb; 1975-də Nyu-Yorkda vəfat edib.',
        'Hannah Arendt was born in Hannover in 1906. She studied with Heidegger at Marburg, attended Husserl’s lectures at Freiburg and completed her doctorate under Karl Jaspers at Heidelberg in 1929. She fled Germany in 1933, worked for Jewish refugee organisations in Paris until 1941, then moved to the United States; she died in New York in 1975.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Arendtin düşüncəsinin mərkəzində siyasi hərəkət, plüralizm və birgə dünya dayanır. Hakimiyyət insanların birgə hərəkət etdiyi yerdə yaranır və zora deyil, inandırmaya söykənir.',
        'At the centre of Arendt’s thought are political action, plurality and a shared world. Power arises where people act in concert and rests on persuasion rather than force.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1906', '1906'), what: T('Hannoverdə doğulur.', 'Born in Hannover.'), cite: ['sep'] },
        { when: T('1920-ci illər', '1920s'), what: T('Marburqda Haydegger, Freyburqda Husserl, Heydelberqdə Yaspersin yanında oxuyur.', 'Studies with Heidegger at Marburg, Husserl at Freiburg and Jaspers at Heidelberg.'), cite: ['sep'] },
        { when: T('1929', '1929'), what: T('Heydelberqdə doktorluq işini tamamlayır.', 'Completes her doctorate at Heidelberg.'), cite: ['sep'] },
        { when: T('1933–1941', '1933–1941'), what: T('Almaniyadan qaçır; Parisdə yəhudi qaçqın təşkilatlarında işləyir.', 'Flees Germany; works for Jewish refugee organisations in Paris.'), cite: ['sep'] },
        { when: T('1941', '1941'), what: T('ABŞ-a köçür; sonra bir neçə universitetdə, xüsusilə Yeni Sosial Tədqiqatlar Məktəbində dərs deyir.', 'Moves to the United States; later teaches at several universities, especially the New School for Social Research.'), cite: ['sep'] },
        { when: T('1951', '1951'), what: T('*Totalitarizmin mənşəyi* çıxır.', '*The Origins of Totalitarianism* appears.'), cite: ['sep'] },
        { when: T('1958', '1958'), what: T('*İnsan vəziyyəti* çıxır.', '*The Human Condition* appears.'), cite: ['sep'] },
        { when: T('1963', '1963'), what: T('*Eyxman Qüdsdə* və *İnqilab haqqında* çıxır.', '*Eichmann in Jerusalem* and *On Revolution* appear.'), cite: ['sep'] },
        { when: T('1975', '1975'), what: T('Nyu-Yorkda vəfat edir; *Zehnin həyatı* 1978-də çıxır.', 'Dies in New York; *The Life of the Mind* appears in 1978.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Totalitarizm', 'Totalitarianism') },
    {
      type: 'p',
      text: T(
        'Arendt totalitarizmi əvvəlki siyasi zülm formalarından qırılan yeni siyasi hadisə kimi görürdü.',
        'Arendt saw totalitarianism as a new political phenomenon that broke with earlier forms of political oppression.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Əmək, iş, hərəkət', 'Labour, work, action') },
    {
      type: 'p',
      text: T(
        'İnsan fəaliyyəti (*vita activa*) üç növdür: əmək, iş və hərəkət. Hərəkət plüralizmdən — insanların çoxluğu və fərqliliyindən — və “doğuluşluq”dan, yəni yeni bir şeyə başlamaq qabiliyyətindən asılıdır.',
        'Human activity (*vita activa*) has three kinds: labour, work and action. Action depends on plurality — the many-ness and distinctness of people — and on natality, the capacity to begin something new.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Müasirlik və vətəndaşlıq', 'Modernity and citizenship') },
    {
      type: 'p',
      text: T(
        'Müasirlik “dünyanın itirilməsi” və “ictimai olanın” yüksəlişi ilə səciyyələnir. Arendt fəal vətəndaş iştirakını vurğulayır və nümayəndəli demokratiyaya skeptik yanaşır.',
        'Modernity is marked by a “loss of the world” and the rise of “the social”. Arendt stresses active civic engagement and is sceptical of representative democracy.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Düşünmək və mühakimə', 'Thinking and judging') },
    {
      type: 'p',
      text: T(
        'Düşünmək mühakimə və vicdan üçün zəmin hazırlaya bilər. “Şərin bayağılığı” ümumi şər nəzəriyyəsi deyil, Eyxmanın xarakterinin və motivlərinin təsviridir. Faktiki həqiqət siyasi rəyi qidalandırır, rəy isə açıq müzakirədə formalaşır.',
        'Thinking can prepare the ground for judgment and conscience. “The banality of evil” described Eichmann’s character and motives, not a general theory of evil. Factual truth informs political opinion, while opinion is formed in public debate.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'banality',
      term: 'banality of evil',
      name: T('Şərin bayağılığı', 'The banality of evil'),
      short: T('Böyük cinayətləri dərin şər yox, düşünməzlik edə bilər.', 'Great crimes can come not from deep wickedness but from thoughtlessness.'),
      detail: T(
        'Arendt Eyxmanı məhkəmədə izləyərkən onu canavar deyil, adi və düşünməyən adam kimi təsvir edib. SEP vurğulayır ki, bu ifadə ümumi şər nəzəriyyəsi deyil, Eyxmanın xarakteri və motivləri haqqında müşahidədir.',
        'Following Eichmann’s trial, Arendt described him not as a monster but as an ordinary, thoughtless man. The SEP stresses that the phrase is not a general theory of evil but an observation about Eichmann’s character and motives.',
      ),
      context: T('*Eyxman Qüdsdə* (1963). Bax: [[g:evil|şər]].', '*Eichmann in Jerusalem* (1963). See [[g:evil|evil]].'),
      example: T(
        'Zərərli qərarı “mən yalnız sənədləri imzaladım” deyərək icra edən məmur. (Bu nümunə bu səhifə üçün yazılıb.)',
        'An official who carries out a harmful decision saying “I only signed the papers”. (This example was written for this page.)',
      ),
      role: T('Onun ən məşhur və ən mübahisəli ifadəsi.', 'Her most famous and most controversial phrase.'),
      related: ['thinking'],
      cite: ['sep'],
    },
    {
      id: 'action',
      term: 'vita activa',
      name: T('Əmək, iş və hərəkət', 'Labour, work and action'),
      short: T('Siyasi hərəkət yeni başlanğıc etmək qabiliyyətidir.', 'Political action is the capacity to make a new beginning.'),
      detail: T(
        'Əmək həyatın təkrarlanan ehtiyaclarına xidmət edir; iş davamlı əşyalar dünyası yaradır; hərəkət isə insanlar arasında baş verir və plüralizm ilə doğuluşluğa söykənir.',
        'Labour serves life’s recurring needs; work builds a lasting world of things; action happens between people and rests on plurality and natality.',
      ),
      context: T('*İnsan vəziyyəti* (1958).', '*The Human Condition* (1958).'),
      example: T(
        'Çörək bişirmək (əmək), masa düzəltmək (iş), qonşularla məhəllə parkı üçün birgə qərar vermək (hərəkət). (Bu nümunə bu səhifə üçün yazılıb.)',
        'Baking bread (labour), making a table (work), deciding with neighbours on a local park (action). (This example was written for this page.)',
      ),
      role: T('Onun siyasi antropologiyasının çərçivəsi.', 'The frame of her political anthropology.'),
      related: ['power'],
      cite: ['sep'],
    },
    {
      id: 'power',
      term: 'power',
      name: T('Hakimiyyət birgə hərəkətdir', 'Power as acting in concert'),
      short: T('Hakimiyyət zordan yox, birgə hərəkətdən doğur.', 'Power comes from acting together, not from force.'),
      detail: T(
        'Hakimiyyət insanlar birlikdə hərəkət etdikdə yaranır və inandırmaya söykənir. Bu baxış onun fəal vətəndaşlıq idealı və nümayəndəli demokratiyaya skeptisizmi ilə bağlıdır.',
        'Power arises when people act in concert and rests on persuasion. This view ties in with her ideal of active citizenship and her scepticism about representative democracy.',
      ),
      context: T('Hakimiyyəti zorakılıqla eyniləşdirən baxışlara alternativ.', 'An alternative to views that identify power with violence.'),
      example: T(
        'Silahsız vətəndaşların birgə etirazı ilə qanunun dəyişdirilməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Citizens without weapons changing a law through joint protest. (This example was written for this page.)',
      ),
      role: T('Onun siyasət anlayışının özəyi.', 'The core of her concept of politics.'),
      related: ['action'],
      cite: ['sep'],
    },
    {
      id: 'thinking',
      term: 'thinking and judging',
      name: T('Düşünmək və mühakimə', 'Thinking and judging'),
      short: T('Düşünmək vicdan və mühakimə üçün zəmin hazırlayır.', 'Thinking prepares the ground for conscience and judgment.'),
      detail: T(
        'Arendtə görə düşünmək insanı avtomatik qaydalardan ayırıb mühakiməyə və vicdana hazırlaya bilər. Onun Eyxman haqqında müşahidəsi də bu fikirlə bağlıdır.',
        'For Arendt thinking can lift a person out of automatic rules and prepare them for judgment and conscience. Her observation about Eichmann is tied to this idea.',
      ),
      context: T('Ölümündən sonra çıxan *Zehnin həyatı* (1978).', 'The posthumous *Life of the Mind* (1978).'),
      example: T(
        'Bir qaydanı yerinə yetirməzdən əvvəl “bu, kimə nə edəcək?” deyə dayanıb düşünmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Pausing to ask “what will this do, and to whom?” before following a rule. (This example was written for this page.)',
      ),
      role: T('Onun gec dövr fəlsəfəsinin mövzusu.', 'The theme of her late philosophy.'),
      related: ['banality'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Totalitarizmin mənşəyi', 'The Origins of Totalitarianism'), date: T('1951', '1951'), kind: 'written', subject: T('Totalitarizm', 'Totalitarianism'), about: T('Totalitarizmi yeni siyasi hadisə kimi təhlil edir.', 'Analyses totalitarianism as a new political phenomenon.'), cite: ['sep'] },
    { title: T('İnsan vəziyyəti', 'The Human Condition'), date: T('1958', '1958'), kind: 'written', subject: T('Əmək, iş, hərəkət', 'Labour, work, action'), about: T('*Vita activa* təhlili.', 'An analysis of the *vita activa*.'), cite: ['sep'] },
    { title: T('Eyxman Qüdsdə', 'Eichmann in Jerusalem'), date: T('1963', '1963'), kind: 'written', subject: T('Eyxman məhkəməsi, şər', 'The Eichmann trial, evil'), about: T('“Şərin bayağılığı” ifadəsinin mənbəyi.', 'The source of the phrase “the banality of evil”.'), cite: ['sep'] },
    { title: T('İnqilab haqqında', 'On Revolution'), date: T('1963', '1963'), kind: 'written', subject: T('İnqilab, azadlıq', 'Revolution, freedom'), about: T('İnqilablar və siyasi azadlıq.', 'Revolutions and political freedom.'), cite: ['sep'] },
    { title: T('Zehnin həyatı', 'The Life of the Mind'), date: T('1978 (ölümündən sonra)', '1978 (posthumous)'), kind: 'written', subject: T('Düşünmək, iradə, mühakimə', 'Thinking, willing, judging'), about: T('Gec dövr əsəri.', 'Her late work.'), status: T('Ölümündən sonra nəşr olunub.', 'Published posthumously.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'teacher', name: T('Martin Haydegger', 'Martin Heidegger'), why: T('Marburqda onun yanında oxuyub.', 'She studied with him at Marburg.'), cite: ['sep'] },
    { kind: 'teacher', name: T('Karl Yaspers', 'Karl Jaspers'), why: T('Heydelberqdə doktorluq işinin rəhbəri.', 'Supervised her doctorate at Heidelberg.'), cite: ['sep'] },
    { kind: 'similar', person: 'socrates', why: T('Fikir oxşarlığı: düşünməyi vicdanla bağlamaq.', 'A likeness: linking thinking to conscience.') },
    { kind: 'similar', person: 'aristotle', why: T('Fikir oxşarlığı: siyasəti vətəndaşların birgə fəaliyyəti kimi görmək.', 'A likeness: seeing politics as the shared activity of citizens.') },
  ],
  critiques: [
    {
      title: T('Eyxman mübahisəsi', 'The Eichmann controversy'),
      objection: T(
        '*Eyxman Qüdsdə* geniş mübahisə doğurub. Tənqidçilər onun nasist cinayətlərini kiçiltdiyini və ya Eyxmanı müdafiə etdiyini deyib; bəziləri Arendtin onu səhvən sadə bürokrat sandığını iddia edib.',
        '*Eichmann in Jerusalem* was widely controversial. Critics said it trivialised Nazi crimes or defended Eichmann, and some argued that Arendt mistook him for a mere bureaucrat.',
      ),
      cite: ['sep'],
    },
    {
      title: T('“İctimai olan” anlayışı', 'The concept of “the social”'),
      objection: T(
        'Onun “ictimai olan” anlayışı çox dar sayılır: tənqidçilərə görə ev təsərrüfatı analogiyası onu iqtisadi hakimiyyəti və istismarı görməməyə aparır.',
        'Her concept of “the social” is seen as too narrow: critics argue that her household analogy leads her to ignore economic power and exploitation.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Sərt sərhədlər', 'Rigid boundaries'),
      objection: T(
        'İctimai ilə şəxsi, sosial ilə siyasi arasında sərt bölgü bu sərhədlərin necə mübahisələndirildiyini və yenidən çəkildiyini — məsələn, hüquqların genişləndirilməsində — nəzərdən qaçırır.',
        'Her strict separation of public and private, social and political, overlooks how these boundaries have been contested and redrawn — for instance in the extension of rights.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Maurizio Passerin d’Entrèves', title: 'Hannah Arendt', container: 'Stanford Encyclopedia of Philosophy', date: '2006, rev. 2024', url: 'https://plato.stanford.edu/entries/arendt/', accessed: ACC },
  ],
}
