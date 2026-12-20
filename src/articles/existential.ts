import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'existential',
  lead: {
    az: 'Vahid sistem deyil, XIX–XX əsrlərdə formalaşmış fikir hərəkatı. Onu birləşdirən suallar azadlıq, məsuliyyət, həqiqilik və mənanın insanın öz seçimləri ilə yaranmasıdır.',
    en: 'Not a single system but a movement of thought formed in the 19th and 20th centuries. What binds it are questions of freedom, responsibility, authenticity, and meaning made through one’s own choices.',
  },
  tags: ['existentialism', 'absurd', 'free-will'],
  sections: [
    {
      id: 'what',
      title: { az: 'Ekzistensializm nədir?', en: 'What is existentialism?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'SEP-in təsvirinə görə ekzistensializm ardıcıl sistem və ya fəlsəfi məktəb deyil. Bu, əsas iştirakçılarının baxışları kəskin şəkildə fərqlənən bir intellektual hərəkatdır; onları vahid doktrina yox, bir-birini kəsən ideyalar birləşdirir.',
            en: 'As the SEP describes it, existentialism is not a coherent system or philosophical school. It is an intellectual movement whose major contributors hold widely divergent views; what binds them is not one doctrine but a set of overlapping ideas.',
          },
          cite: ['sep'],
        },
        {
          type: 'p',
          text: {
            az: 'Termin özü gec yaranıb: onu 1943-cü ildə Qabriel Marsel işlətməyə başlayıb. Özlərini açıq şəkildə “ekzistensialist” adlandıranlar yalnız Sartr və Bovuar olub; Kamyu isə bu adı qəbul etmirdi.',
            en: 'The term itself is late: Gabriel Marcel introduced it in 1943. Only Sartre and Beauvoir explicitly called themselves “existentialists”; Camus denied being one.',
          },
          cite: ['sep', 'sep-camus'],
        },
      ],
    },
    {
      id: 'history',
      title: { az: 'Tarixi kontekst və axınlar', en: 'Historical context and currents' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'SEP hərəkatın mənbəyini nihilizm və müasirlik böhranında görür. Sələflər Kyerkeqor və Nitsşedir; daha erkən izlər stoik və epikürçü düşüncədə, Avqustin, Monten və Paskalda göstərilir. Hərəkata Hüsserl və Haydeggerin fenomenologiyası, Yaspers, Merlo-Ponti, Ortega i Qasset, Unamuno da daxil edilir.',
            en: 'The SEP locates its source in nihilism and the crisis of modernity. Its precursors are Kierkegaard and Nietzsche, with earlier glimpses in Stoic and Epicurean thought, Augustine, Montaigne and Pascal. The movement also includes the phenomenology of Husserl and Heidegger, Jaspers, Merleau-Ponty, Ortega y Gasset and Unamuno.',
          },
          cite: ['sep'],
        },
        {
          type: 'timeline',
          items: [
            { when: { az: '1843', en: '1843' }, what: { az: 'Kyerkeqor, *Qorxu və titrəmə* (təxəllüslə: Johannes de silentio) — “iman cəngavəri”.', en: 'Kierkegaard, *Fear and Trembling* (as Johannes de silentio) — the “knight of faith”.' }, cite: ['sep-kierk'] },
            { when: { az: '1844', en: '1844' }, what: { az: 'Kyerkeqor, *Narahatlıq anlayışı* — narahatlıq azadlığın dərki kimi.', en: 'Kierkegaard, *The Concept of Anxiety* — anxiety as awareness of freedom.' }, cite: ['sep-kierk'] },
            { when: { az: '1942', en: '1942' }, what: { az: 'Kamyu, *Sizif haqqında mif* — absurd.', en: 'Camus, *The Myth of Sisyphus* — the absurd.' }, cite: ['sep-camus'] },
            { when: { az: '1943', en: '1943' }, what: { az: 'Sartr, *Varlıq və heçlik*; Marsel “ekzistensializm” terminini işlədir.', en: 'Sartre, *Being and Nothingness*; Marcel introduces the term “existentialism”.' }, cite: ['sep-sartre', 'sep'] },
            { when: { az: '1945', en: '1945' }, what: { az: 'Sartrın “Ekzistensializm humanizmdir” mühazirəsi — *Varlıq və heçlik*in sadələşdirilmiş versiyası, marksist və xristian tənqidçilərə cavab.', en: 'Sartre’s lecture “Existentialism is a Humanism” — an accessible version of *Being and Nothingness* and a reply to Marxist and Christian critics.' }, cite: ['sep-sartre'] },
            { when: { az: '1947, 1949', en: '1947, 1949' }, what: { az: 'Bovuar, *Qeyri-müəyyənlik etikası* və *İkinci cins*.', en: 'Beauvoir, *The Ethics of Ambiguity* and *The Second Sex*.' }, cite: ['sep-beauvoir'] },
          ],
        },
        {
          type: 'note',
          tone: 'caution',
          title: { az: 'Dini və dünyəvi xətlər', en: 'Religious and secular lines' },
          text: {
            az: 'Ekzistensializmi yalnız ateist hərəkat kimi təqdim etmək səhvdir. Kyerkeqor, Marsel və Buber kimi dini mütəfəkkirlər də bu ənənəyə aiddir. Kyerkeqorun özünü yaratma ideyası özünü qəbul etmə ilə birləşir və açıq-aşkar dini çərçivədədir — Sartrdan fərqli olaraq.',
            en: 'Presenting existentialism as a purely atheist movement is a mistake. Religious thinkers such as Kierkegaard, Marcel and Buber belong to it too. Kierkegaard’s self-making is joined to self-acceptance and set in an explicitly religious framework — unlike Sartre’s.',
          },
          cite: ['sep', 'sep-kierk'],
        },
      ],
    },
    {
      id: 'system',
      title: { az: 'Əsas fikirlər', en: 'Core ideas' },
      blocks: [
        { type: 'h3', id: 'existence', title: { az: 'Varlıq mahiyyətdən əvvəl gəlir', en: 'Existence precedes essence' } },
        {
          type: 'p',
          text: {
            az: 'İnsan “özü” sabit substansiya deyil, özünü yaradan fəaliyyətdir. Biz *faktikliklə* — bədənimiz, tariximiz, vəziyyətimizlə — məhdudlaşırıq, amma şərh və seçim vasitəsilə onu *aşa* (transsendensiya) bilirik.',
            en: 'The self is not a fixed substance but a self-making activity. We are constrained by *facticity* — our body, history, situation — but can *transcend* it through interpretation and choice.',
          },
          cite: ['sep'],
        },
        { type: 'diagram', name: 'existence', caption: { az: '“Varlıq mahiyyətdən əvvəl gəlir” ideyasının sxemi (SEP §3–5 əsasında).', en: 'A sketch of “existence precedes essence” (based on SEP §3–5).' }, cite: ['sep'] },
        { type: 'h3', id: 'freedom', title: { az: 'Azadlıq, narahatlıq, məsuliyyət', en: 'Freedom, anxiety, responsibility' } },
        {
          type: 'p',
          text: {
            az: 'Sartra görə biz bir növ ontoloji azadlığa “məhkumuq”; bundan narahatlıq və məsuliyyət doğur. Kyerkeqor üçün də narahatlıq patologiya deyil, azadlığın dərkidir. Narahatlıq və digər əhval-ruhiyyələr gündəlik rahatlığı qıraraq insanı öz imkanları ilə üz-üzə qoyur.',
            en: 'For Sartre we are “condemned” to a kind of ontological freedom, with anguish and responsibility as a result. For Kierkegaard too, anxiety is not a pathology but an awareness of freedom. Anxiety and other moods break everyday complacency and confront us with our own possibilities.',
          },
          cite: ['sep-sartre', 'sep-kierk', 'sep'],
        },
        { type: 'h3', id: 'authenticity', title: { az: 'Həqiqilik və pis niyyət', en: 'Authenticity and bad faith' } },
        {
          type: 'p',
          text: {
            az: 'Həqiqilik — “kütlə”yə və ya Haydeggerin “onlar”ına uyğunlaşmaq əvəzinə özünə sadiq yaşamaqdır. Sartrın “pis niyyət” (*mauvaise foi*) anlayışı həm faktikliyi, həm də azadlığı inkar etməkdir. Onun məşhur nümunəsi kafe ofisiantıdır: o, ofisiant “rolunu oynayaraq” özünü sabit bir sosial obyekt kimi qəbul etməyə çalışır.',
            en: 'Authenticity means living true to oneself rather than conforming to “the crowd” or Heidegger’s “the They”. Sartre’s “bad faith” (*mauvaise foi*) is denying either facticity or freedom. His famous example is the café waiter who “plays at” being a waiter, trying to fix himself as a social object.',
          },
          cite: ['sep', 'sep-sartre'],
        },
        { type: 'h3', id: 'absurd', title: { az: 'Absurd', en: 'The absurd' } },
        {
          type: 'p',
          text: {
            az: 'Kamyu üçün absurd — həyatın mənası haqqında soruşmaq istəyimizlə dünyanın buna cavab verməməsi arasındakı paradoksdur. O, *Sizif haqqında mif*i intiharın yeganə ciddi fəlsəfi sual olduğunu deyərək açır, amma intiharı absurda cavab kimi rədd edir; Tanrıya, tarixə və ya transsendentə sığınaraq absurddan qaçanları da tənqid edir.',
            en: 'For Camus the absurd is the paradox between our urge to ask about life’s meaning and the world’s failure to answer. He opens *The Myth of Sisyphus* by calling suicide the one truly serious philosophical question, yet rejects it as a response to the absurd; he also criticises those who escape it by appealing to God, history or the transcendent.',
          },
          cite: ['sep-camus'],
        },
      ],
    },
    {
      id: 'concepts',
      title: { az: 'Əsas anlayışlar', en: 'Key concepts' },
      blocks: [
        {
          type: 'concepts',
          items: [
            {
              term: 'facticity / transcendence',
              name: { az: 'Faktiklik və transsendensiya', en: 'Facticity and transcendence' },
              definition: { az: 'Faktiklik — seçmədiyimiz verilənlər (bədən, keçmiş, vəziyyət); transsendensiya — onları şərh edib aşmaq qabiliyyəti.', en: 'Facticity — the givens we did not choose (body, past, situation); transcendence — our capacity to interpret and go beyond them.' },
              plain: { az: 'Kartları seçmirsən, amma necə oynayacağını seçirsən.', en: 'You don’t choose your cards, but you choose how to play them.' },
              example: { az: 'Kənddə böyümək faktdır; bunun sənin üçün nə demək olduğu — seçimdir.', en: 'Growing up in a village is a fact; what it means for you is a choice.' },
              role: { az: 'Azadlığın həm hüdudu, həm də meydanı.', en: 'Both the limit and the field of freedom.' },
              cite: ['sep'],
            },
            {
              term: 'mauvaise foi',
              name: { az: 'Pis niyyət (özünü aldatma)', en: 'Bad faith (self-deception)' },
              definition: { az: 'Ya azadlığı (“mən başqa cür edə bilməzdim”), ya da faktikliyi (“keçmişim heç nə demək deyil”) inkar etmək.', en: 'Denying either freedom (“I couldn’t have done otherwise”) or facticity (“my past means nothing”).' },
              plain: { az: 'Öz seçimləri üçün məsuliyyətdən qaçmaq.', en: 'Dodging responsibility for one’s own choices.' },
              example: { az: '“Sadəcə əmri yerinə yetirirdim” — seçim imkanını gizlədən bəhanə ola bilər.', en: '“I was just doing my job” can be an excuse that hides a choice.' },
              role: { az: 'Sartrın həqiqilik etikasının əsas anlayışı.', en: 'A key notion in Sartre’s ethics of authenticity.' },
              cite: ['sep', 'sep-sartre'],
            },
            {
              term: 'angst / anxiety',
              name: { az: 'Narahatlıq', en: 'Anxiety' },
              definition: { az: 'Konkret obyekti olmayan, azadlığın və imkanların dərkindən doğan hal.', en: 'A state without a definite object, arising from awareness of freedom and possibility.' },
              plain: { az: 'Hər şeyin mümkün olduğunu hiss etməyin başgicəlləndirici tərəfi.', en: 'The dizziness of sensing that so much is possible.' },
              example: { az: 'Universitet ixtisası seçərkən hiss edilən ağırlıq — heç kim sənin yerinə seçə bilməz.', en: 'The weight of choosing a degree — no one can choose it for you.' },
              role: { az: 'Kyerkeqordan Haydegger və Sartra qədər azadlığın “qapısı”.', en: 'From Kierkegaard to Heidegger and Sartre, the “door” to freedom.' },
              cite: ['sep', 'sep-kierk'],
            },
            {
              term: 'l’absurde',
              name: { az: 'Absurd', en: 'The absurd' },
              definition: { az: 'Məna axtaran insan ilə cavab verməyən dünya arasındakı qarşıdurma.', en: 'The confrontation between a meaning-seeking human and a world that gives no answer.' },
              plain: { az: 'Sual vermək bizim təbiətimizdədir, amma kainat cavab yazmır.', en: 'Asking is in our nature, but the universe writes no reply.' },
              example: { az: 'Kamyunun Sizifi daşı təkrar-təkrar dağa çıxarır: sonu olmayan iş qarşısında necə yaşamalı?', en: 'Camus’s Sisyphus pushes the rock up the mountain again and again: how should one live facing endless labour?' },
              role: { az: 'Kamyunun düşüncəsinin mərkəzi; ekzistensializmlə əlaqəli, amma onunla eyni deyil.', en: 'The centre of Camus’s thought; related to existentialism but not identical with it.' },
              glossary: 'absurd',
              cite: ['sep-camus'],
            },
          ],
        },
      ],
    },
    {
      id: 'example',
      title: { az: 'Gündəlik həyatdan nümunə', en: 'An everyday example' },
      blocks: [
        {
          type: 'example',
          title: { az: '“Ailəm istədi”', en: '“My family wanted it”' },
          text: {
            az: 'Elvin hüquqşünas olub, çünki ailəsi bunu istəyib, və indi “mənim seçimim yox idi” deyir. Ekzistensialist baxış onu ittiham etmir, amma bir sual qoyur: ailənin istəyi faktdır, onu qəbul etmək isə seçim idi — və bu gün də hər gün təkrarlanan seçimdir. Həqiqilik mütləq işi tərk etmək demək deyil; seçimi öz seçimin kimi götürmək deməkdir.',
            en: 'Elvin became a lawyer because his family wanted it, and now says “I had no choice.” The existentialist view does not condemn him but asks a question: the family’s wish is a fact; going along with it was a choice — and one he repeats every day. Authenticity need not mean quitting; it means owning the choice as yours.',
          },
        },
      ],
    },
    {
      id: 'people',
      title: { az: 'Əsas filosoflar', en: 'Key philosophers' },
      blocks: [
        {
          type: 'people',
          items: [
            { id: 'kierkegaard', note: { az: 'Kopenhagen (1813–1855). Çox vaxt “ekzistensializmin atası” adlanır — SEP bu adın faydalı, amma çox şeyi gizlədən olduğunu qeyd edir. Təxəllüslərlə yazırdı; mövcudluğun estetik, etik və dini sferaları.', en: 'Copenhagen (1813–1855). Often called “the father of existentialism” — a label the SEP finds helpful but obscuring. Wrote under pseudonyms; the aesthetic, ethical and religious spheres of existence.' }, cite: ['sep-kierk'] },
            { id: 'nietzsche', note: { az: 'SEP onu Kyerkeqorla birlikdə hərəkatın sələfi sayır; nihilizm böhranı və perspektivizm onun mövzularıdır.', en: 'The SEP counts him with Kierkegaard as a precursor of the movement; the crisis of nihilism and perspectivism are among his themes.' }, cite: ['sep'] },
            { id: 'sartre', note: { az: '1905–1980. *Varlıq və heçlik* (1943) — SEP-ə görə hərəkatın müəyyənedici traktatı; 1945 mühazirəsi geniş auditoriyaya çatdı. Pis niyyət, azadlıq, məsuliyyət.', en: '1905–1980. *Being and Nothingness* (1943) — for the SEP the movement’s defining treatise; his 1945 lecture reached a wide public. Bad faith, freedom, responsibility.' }, cite: ['sep-sartre'] },
            { id: 'beauvoir', note: { az: '1908–1986. *Qeyri-müəyyənlik etikası* (1947): öz azadlığını başqalarının azadlığını təsdiq etmədən yaşamaq mümkün deyil. *İkinci cins* (1949).', en: '1908–1986. *The Ethics of Ambiguity* (1947): one cannot live one’s own freedom without affirming others’. *The Second Sex* (1949).' }, cite: ['sep-beauvoir'] },
            { id: 'camus', note: { az: '1913–1960. *Sizif haqqında mif* (1942); absurd. Özünü ekzistensialist saymırdı.', en: '1913–1960. *The Myth of Sisyphus* (1942); the absurd. Did not consider himself an existentialist.' }, cite: ['sep-camus'] },
          ],
        },
        {
          type: 'quote',
          text: { az: 'Qadın doğulmur, qadın olunur.', en: 'One is not born but becomes a woman.' },
          by: { az: 'Simona de Bovuar, *İkinci cins* (1949)', en: 'Simone de Beauvoir, *The Second Sex* (1949)' },
          where: { az: 'SEP-də 1953-cü il ingilis tərcüməsindən sitat; fransızca: “On ne naît pas femme: on le devient.”', en: 'as quoted in the SEP from the 1953 English translation; French: “On ne naît pas femme: on le devient.”' },
          source: 'sep-beauvoir',
          translated: true,
        },
      ],
    },
    {
      id: 'critique',
      title: { az: 'Tənqidlər və mübahisələr', en: 'Criticisms and debates' },
      blocks: [
        {
          type: 'debate',
          items: [
            {
              title: { az: 'Etika mümkündürmü?', en: 'Is an ethics possible?' },
              objection: { az: 'Hazır dəyərlər yoxdursa və hər kəs öz mənasını yaradırsa, başqasının seçimini necə qınaya bilərik? Sartrın 1945 mühazirəsi elə marksist və xristian tənqidçilərin bu tipli ittihamlarına cavab idi.', en: 'If there are no given values and each makes their own meaning, how can we criticise anyone’s choice? Sartre’s 1945 lecture answered Marxist and Christian critics making charges of this kind.' },
              reply: { az: 'Bovuarın cavabı: öz azadlığını təsdiq etmək başqalarının azadlığını təsdiq etməyi tələb edir; SEP həqiqi “başqaları üçün varlıq”, tanınma və iştirak etikalarını hərəkatın etik qolu kimi təqdim edir.', en: 'Beauvoir’s answer: affirming one’s own freedom requires affirming others’; the SEP presents ethics of authentic being-for-others, recognition and engagement as the movement’s ethical strands.' },
              cite: ['sep-sartre', 'sep-beauvoir', 'sep'],
            },
            {
              title: { az: 'Hədsiz azadlıq?', en: 'Too much freedom?' },
              objection: { az: 'Sosial, iqtisadi, bədən şərtləri insanın seçimini ciddi məhdudlaşdırır; “sən həmişə azadsan” demək ədalətsiz ola bilər.', en: 'Social, economic and bodily conditions sharply limit choice; telling people “you are always free” can be unfair.' },
              reply: { az: 'Hərəkatın daxilində də “vasitəli azadlıq” anlayışı inkişaf etdirildi; müasir tənqidi fenomenologiya (feminist, antikolonial, əlillik araşdırmaları) bu xətti davam etdirir.', en: 'The movement itself developed the idea of “mediated freedom”; contemporary critical phenomenology (feminist, anti-colonial, disability studies) carries this line on.' },
              cite: ['sep'],
            },
          ],
        },
      ],
    },
    {
      id: 'influence',
      title: { az: 'Sonrakı təsir və müasir əhəmiyyət', en: 'Later influence and relevance today' },
      blocks: [
        {
          type: 'list',
          items: [
            { az: 'Poststrukturalizm (Derrida, Fuko).', en: 'Post-structuralism (Derrida, Foucault).' },
            { az: 'Narrativ və hermenevtik fəlsəfə.', en: 'Narrative and hermeneutic philosophy.' },
            { az: 'Ağıl fəlsəfəsi və koqnitiv elm — o cümlədən Dreyfusun süni intellekt tənqidi.', en: 'Philosophy of mind and cognitive science — including Dreyfus’s critique of AI.' },
            { az: 'Tənqidi fenomenologiya: feminist, antikolonial və əlillik araşdırmaları.', en: 'Critical phenomenology: feminist, anti-colonial and disability studies.' },
            { az: 'Sağlamlıq və xəstəlik fəlsəfəsi, psixoterapiya və tibb.', en: 'Philosophy of health and illness, psychotherapy and medicine.' },
          ],
          cite: ['sep'],
        },
      ],
    },
    { id: 'in-app', title: { az: 'Bu tətbiqdə', en: 'In this app' }, blocks: [{ type: 'in-app' }] },
    {
      id: 'summary',
      title: { az: 'Yekun', en: 'Summary' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Ekzistensializm fəlsəfəni birinci şəxsə qaytarır: “insan nədir?” sualı yerinə “mən necə yaşayacağam?” sualını qoyur. Onun dini və dünyəvi qolları, əsas mütəfəkkirlərin bir-biri ilə mübahisələri onu vahid doktrina yox, canlı suallar toplusu edir.',
            en: 'Existentialism returns philosophy to the first person: instead of “what is a human being?” it asks “how shall I live?”. Its religious and secular strands and the disputes among its thinkers make it not one doctrine but a living set of questions.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* Mənanı “yaratmaq” onu “tapmaq”dan daha az dəyərli edirmi?', en: '*A question to think about:* Does “making” meaning make it worth less than “finding” it?' } },
      ],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', author: 'Kevin Aho', title: 'Existentialism', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 6 January 2023', url: 'https://plato.stanford.edu/entries/existentialism/', accessed: A },
    { id: 'sep-sartre', kind: 'secondary', author: 'Pierre-Jean Renaudie', title: 'Jean-Paul Sartre', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 26 March 2022; substantive revision 10 July 2026', url: 'https://plato.stanford.edu/entries/sartre/', accessed: A },
    { id: 'sep-camus', kind: 'secondary', author: 'Ronald Aronson', title: 'Albert Camus', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 27 October 2011; substantive revision 13 December 2021', url: 'https://plato.stanford.edu/entries/camus/', accessed: A },
    { id: 'sep-kierk', kind: 'secondary', author: 'C. Stephen Evans', title: 'Søren Kierkegaard', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 22 May 2023', url: 'https://plato.stanford.edu/entries/kierkegaard/', accessed: A },
    { id: 'sep-beauvoir', kind: 'secondary', author: 'Megan Burke', title: 'Simone de Beauvoir', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 17 August 2004; substantive revision 11 January 2023', url: 'https://plato.stanford.edu/entries/beauvoir/', accessed: A },
  ],
  gaps: {
    az: 'Bu məqalə yalnız ikinci dərəcəli mənbələrə (SEP) əsaslanır; XX əsr müəlliflərinin əsərləri müəllif hüququ ilə qorunur və onların açıq onlayn nəşrlərinə keçid verilməyib.',
    en: 'This article relies on secondary sources (SEP) only; the 20th-century authors’ works are under copyright, so no links to open online editions are given.',
  },
}
