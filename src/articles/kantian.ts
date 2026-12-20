import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'kantian',
  lead: {
    az: 'Deontologiya hərəkətin doğruluğunu onun nəticəsindən yox, əxlaqi normaya uyğunluğundan asılı sayan nəzəriyyələr ailəsidir. Onun ən təsirli forması Immanuel Kantın vəzifə və muxtariyyət etikasıdır.',
    en: 'Deontology is a family of theories on which an act is right by conforming to a moral norm, not by its results. Its most influential form is Immanuel Kant’s ethics of duty and autonomy.',
  },
  tags: ['deontology', 'categorical', 'double-effect'],
  sections: [
    {
      id: 'what',
      title: { az: 'Deontologiya nədir?', en: 'What is deontology?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Yunanca *deon* — “vəzifə”. SEP deontologiyanı hansı seçimlərin tələb olunduğunu, qadağan və ya icazəli olduğunu deyən normativ nəzəriyyələr ailəsi kimi təsvir edir. Onun əsas rəqibi nəticəçilikdir: nəticəçilər üçün “Xeyir” “Doğru”dan əvvəl gəlir, deontoloqlar üçün isə doğru seçim əxlaqi normaya uyğun olan seçimdir — Doğru Xeyirdən öncədir.',
            en: 'Greek *deon* — “duty”. The SEP describes deontology as a family of normative theories about which choices are required, forbidden or permitted. Its main rival is consequentialism: for consequentialists the Good comes before the Right, while for deontologists a choice is right by conforming to a moral norm — the Right has priority over the Good.',
          },
          cite: ['sep-deon'],
        },
        {
          type: 'p',
          text: {
            az: 'Bu səbəbdən deontologiyada *məhdudiyyətlər* var: bəzi seçimlər nəticələri nə qədər yaxşı olsa da əsaslandırıla bilməz. Bir də *icazələr* var: daha yaxşı nəticə verən alternativ olsa belə, bəzi hərəkətlər icazəlidir.',
            en: 'This is why deontology has *constraints*: some choices cannot be justified however good their effects. It also has *permissions*: some actions are allowed even when an alternative would turn out better.',
          },
          cite: ['sep-deon'],
        },
        {
          type: 'note',
          tone: 'caution',
          title: { az: 'Kant = deontologiya deyil', en: 'Kant is not the whole of deontology' },
          text: {
            az: 'Tətbiqdə bu məktəb “Deontologiya” adlanır və əsas nümayəndəsi Kantdır. Amma deontologiya daha geniş ailədir: agent-mərkəzli, pasiyent-mərkəzli (hüquq əsaslı) və kontraktualist nəzəriyyələr var. Hətta Kantın özünün deontoloq olub-olmaması da müzakirə olunur — SEP onun teleoloji oxunuşlarını da qeyd edir.',
            en: 'In this app the school is called “Deontology” and its main representative is Kant. But deontology is a wider family: agent-centred, patient-centred (rights-based) and contractualist theories. Even whether Kant himself is a deontologist is discussed — the SEP notes teleological readings of him too.',
          },
          cite: ['sep-deon', 'sep-kant'],
        },
      ],
    },
    {
      id: 'history',
      title: { az: 'Tarixi kontekst', en: 'Historical context' },
      blocks: [
        {
          type: 'timeline',
          items: [
            { when: { az: '1724', en: '1724' }, what: { az: 'Kant Königsberqdə doğulur (ölümü 1804).', en: 'Kant is born in Königsberg (dies 1804).' }, cite: ['sep-kant-main'] },
            { when: { az: '1781 / 1787', en: '1781 / 1787' }, what: { az: '*Xalis ağlın tənqidi* (iki nəşr).', en: '*Critique of Pure Reason* (two editions).' }, cite: ['sep-kant-main'] },
            { when: { az: '1785', en: '1785' }, what: { az: '*Əxlaq metafizikasının əsasları* — kateqorik imperativin klassik təqdimatı.', en: '*Groundwork of the Metaphysics of Morals* — the classic statement of the categorical imperative.' }, cite: ['sep-kant-main', 'gw'] },
            { when: { az: '1788', en: '1788' }, what: { az: '*Praktik ağlın tənqidi* — əxlaq qanunu “ağlın faktı” kimi.', en: '*Critique of Practical Reason* — the moral law as a “fact of reason”.' }, cite: ['sep-kant-main', 'sep-kant'] },
            { when: { az: '1797', en: '1797' }, what: { az: '*Əxlaqın metafizikası* — hüquq və fəzilət təlimi.', en: '*Metaphysics of Morals* — the doctrines of right and of virtue.' }, cite: ['sep-kant-main'] },
            { when: { az: '1930, 1939', en: '1930, 1939' }, what: { az: 'U. D. Ross *prima facie* vəzifələr nəzəriyyəsi ilə vəzifələr toqquşmasına yeni yanaşma təklif edir.', en: 'W. D. Ross offers a new approach to conflicting duties with his theory of *prima facie* duties.' }, cite: ['sep-deon'] },
          ],
        },
        {
          type: 'p',
          text: {
            az: 'Kantın məqsədi əxlaqın ali prinsipini tapmaq və əsaslandırmaq idi; o hesab edirdi ki, əsas suallara *a priori* — təcrübədən asılı olmadan — cavab verilməlidir.',
            en: 'Kant’s aim was to find and establish the supreme principle of morality; he held that the basic questions must be answered *a priori* — independently of experience.',
          },
          cite: ['sep-kant'],
        },
      ],
    },
    {
      id: 'system',
      title: { az: 'Əsas fəlsəfi sistem: Kantın etikası', en: 'The system: Kant’s ethics' },
      blocks: [
        { type: 'h3', id: 'good-will', title: { az: 'Xeyirxah iradə və vəzifə', en: 'The good will and duty' } },
        {
          type: 'p',
          text: {
            az: 'Kantın başlanğıc nöqtəsi: yalnız xeyirxah iradə qeyd-şərtsiz yaxşıdır. Hərəkətin mənəvi dəyəri ancaq xeyirxah iradəni ifadə etdikdə var. Mənfəət, simpatiya və ya xoşbəxtlik naminə edilən hərəkətlər vəzifəyə *uyğun* ola bilər, amma mənəvi dəyəri vəzifədən *irəli gələn* hərəkətlərdədir. SEP qeyd edir ki, bir çox oxucu bu iddiaya etiraz edir.',
            en: 'Kant’s starting point: only a good will is good without qualification. An act has moral worth only if it expresses a good will. Acts done from self-interest, sympathy or for happiness may *accord with* duty, but moral worth belongs to acts done *from* duty. The SEP notes that many readers object to this claim.',
          },
          cite: ['sep-kant'],
        },
        { type: 'h3', id: 'imperatives', title: { az: 'Hipotetik və kateqorik imperativlər', en: 'Hypothetical and categorical imperatives' } },
        {
          type: 'p',
          text: {
            az: 'Hipotetik imperativ şərtlidir: “Əgər X istəyirsənsə, Y et.” Kateqorik imperativ isə şərtsizdir — istəklərimizdən asılı olmayaraq hər ağıllı varlığa aiddir. Hərəkətlərimizin subyektiv prinsipi *maksim*dir; kateqorik imperativ maksimləri sınayan meyardır.',
            en: 'A hypothetical imperative is conditional: “If you want X, do Y.” The categorical imperative is unconditional — it binds every rational being regardless of desires. The subjective principle of an action is its *maxim*; the categorical imperative is the test for maxims.',
          },
          cite: ['sep-kant'],
        },
        { type: 'diagram', name: 'kant-formulas', caption: { az: 'Kateqorik imperativin dörd əsas formulu; Kant onları ekvivalent sayır, amma hansı mənada — mübahisəlidir.', en: 'Four main formulas of the categorical imperative; Kant calls them equivalent, but in what sense is debated.' }, cite: ['sep-kant'] },
        {
          type: 'p',
          text: {
            az: 'Universal qanun formulunu sınamaqda Kantın dörd məşhur nümunəsi var: intihar, yalançı vəd, istedadları inkişaf etdirməmək və başqalarına kömək etməmək. Maksim ümumiləşdirildikdə ziddiyyətə düşürsə — mükəmməl (dar) vəzifə pozulur (məs. yalançı vəd); ümumiləşdirilə bilsə də, onu istəmək ağlın özü ilə ziddiyyət yaradırsa — qeyri-mükəmməl (geniş) vəzifə (məs. heç kimə kömək etməmək).',
            en: 'Kant tests the universal law formula with four famous examples: suicide, a lying promise, neglecting one’s talents and refusing to help others. If a maxim cannot even be universalised without contradiction, a perfect (narrow) duty is violated (e.g. the lying promise); if it can be universalised but cannot be consistently willed, an imperfect (wide) duty is (e.g. never helping anyone).',
          },
          cite: ['sep-kant'],
        },
        {
          type: 'p',
          text: {
            az: 'İnsanlıq formulu insanı *heç vaxt sadəcə* vasitə kimi işlətməyi qadağan edir — başqalarından vasitə kimi istifadəni tamamilə yox. O, nailiyyətə əsaslanan hörmət yox, şəxs kimi tanınma hörməti tələb edir.',
            en: 'The humanity formula forbids treating a person *merely* as a means — not using others as means at all. It requires recognition respect for persons, not respect earned by achievement.',
          },
          cite: ['sep-kant'],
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
              term: 'kategorischer Imperativ',
              name: { az: 'Kateqorik imperativ', en: 'Categorical imperative' },
              definition: { az: 'Kantın əxlaqın ali prinsipi: istəklərdən asılı olmayan, hər ağıllı varlığı bağlayan əmr.', en: 'Kant’s supreme principle of morality: a command binding every rational being regardless of desires.' },
              plain: { az: '“Hamı belə etsəydi?” sualı və “İnsanı alət kimi işlətmə” tələbi.', en: 'The question “what if everyone did this?” and the demand “don’t use people as mere tools”.' },
              example: { az: 'Pul borc almaq üçün qaytarmayacağını bildiyin halda “qaytaracağam” demək: hamı belə etsəydi, vəd anlayışı mənasızlaşardı.', en: 'Promising to repay a loan you know you won’t: if everyone did so, promising would lose its meaning.' },
              role: { az: 'Bütün xüsusi vəzifələrin mənbəyi.', en: 'The source of all particular duties.' },
              glossary: 'categorical',
              cite: ['sep-kant'],
            },
            {
              term: 'Maxime',
              name: { az: 'Maksim', en: 'Maxim' },
              definition: { az: 'Hərəkətin subyektiv prinsipi: “belə vəziyyətdə, belə məqsədlə, belə edirəm.”', en: 'The subjective principle of an action: “in situations like this, for this end, I do this.”' },
              plain: { az: 'Hərəkətinin arxasındakı şəxsi qayda.', en: 'The personal rule behind what you do.' },
              example: { az: '“Çətin vəziyyətə düşəndə yalan danışıram” — sınaqdan keçirilməli maksim.', en: '“When I’m in trouble I lie” — a maxim to be tested.' },
              role: { az: 'Kateqorik imperativ birbaşa hərəkətləri yox, maksimləri sınayır.', en: 'The categorical imperative tests maxims, not bare actions.' },
              cite: ['sep-kant'],
            },
            {
              term: 'Autonomie',
              name: { az: 'Muxtariyyət', en: 'Autonomy' },
              definition: { az: 'Öz iradənin qanunları ilə bağlı olmaq; Kant üçün əxlaqi qanunun mənbəyi ağıllı iradənin özüdür.', en: 'Being bound by laws of one’s own will; for Kant the moral law springs from rational will itself.' },
              plain: { az: 'Əxlaq kənardan qoyulan qayda deyil — ağlının öz qanunudur.', en: 'Morality is not a rule imposed from outside — it is reason’s own law.' },
              example: { az: 'Cəzadan qorxduğun üçün yox, doğru olduğunu anladığın üçün dürüst olmaq.', en: 'Being honest not out of fear of punishment but because you see it is right.' },
              role: { az: 'Muxtariyyət formulu və insan ləyaqəti ideyasının əsası.', en: 'The basis of the autonomy formula and the idea of human dignity.' },
              cite: ['sep-kant'],
            },
            {
              term: 'prima facie duty',
              name: { az: 'İlkin (prima facie) vəzifə', en: 'Prima facie duty' },
              definition: { az: 'Ross-un anlayışı: başqa vəzifə ilə toqquşmayanda bağlayıcı olan, toqquşanda isə çəkiyə görə üstünlük verilən vəzifə.', en: 'Ross’s notion: a duty that binds unless it conflicts with another, and is then weighed against it.' },
              plain: { az: 'Vəzifələr mütləq deyil, “ilk baxışdan” keçərlidir.', en: 'Duties hold “at first sight”, not absolutely.' },
              example: { az: 'Dosta görüşə gəlməyi vəd etmisən, amma yolda qəzaya düşmüş birinə kömək lazımdır.', en: 'You promised to meet a friend, but on the way someone needs help after an accident.' },
              role: { az: 'Deontologiyada vəzifələr toqquşmasına bir cavab; SEP onun nəticəçiliyə yaxınlaşma riskini qeyd edir.', en: 'One deontological answer to conflicting duties; the SEP notes its risk of collapsing towards consequentialism.' },
              cite: ['sep-deon'],
            },
            {
              term: 'double effect',
              name: { az: 'İkili təsir prinsipi', en: 'Doctrine of double effect' },
              definition: { az: 'Pis nəticəni məqsəd və ya vasitə kimi niyyət etmək qadağandır; yaxşı məqsədin qabaqcadan görülən yan təsiri kimi ona yol vermək bəzən icazəlidir.', en: 'Intending an evil as an end or a means is forbidden; foreseeing it as a side effect of a good aim may sometimes be permitted.' },
              plain: { az: 'Niyyət edilən ilə yalnız qabaqcadan görülən arasında fərq var.', en: 'What you intend differs from what you merely foresee.' },
              example: { az: 'Trolley və “kök adam” nümunələri bu fərqi sınamaq üçün işlənir.', en: 'The trolley and “fat man” cases are used to test this difference.' },
              role: { az: 'SEP-ə görə deontoloqlar buna oxşar bir prinsipə bağlıdırlar.', en: 'According to the SEP, deontologists are committed to something like it.' },
              glossary: 'double-effect',
              cite: ['sep-deon'],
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
          title: { az: 'Dostun sirri', en: 'A friend’s secret' },
          text: {
            az: 'Həmkarın səndən dostunun gizli saxladığı bir məlumatı soruşur; açsan, iş yerində sənə üstünlük qazandıracaq. Kantçı sual nəticə barədə deyil: “Mənim maksimim — ‘üstünlük üçün etimadı pozuram’ — ümumi qanun ola bilərmi? Mən dostu sadəcə vasitə kimi işlədirəmmi?” Nəticəçi isə hər iki seçimin kimə nə qədər fayda və zərər verəcəyini ölçərdi.',
            en: 'A colleague asks you for something your friend told you in confidence; revealing it would give you an edge at work. The Kantian question is not about outcomes: “Could my maxim — ‘I break trust for advantage’ — be a universal law? Am I using my friend merely as a means?” A consequentialist would instead weigh the benefits and harms of each option.',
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
            { id: 'kant', note: { az: 'Königsberqli filosof (1724–1804). *Əsaslar* (1785), *Praktik ağlın tənqidi* (1788), *Əxlaqın metafizikası* (1797). Kateqorik imperativ, muxtariyyət, insan ləyaqəti.', en: 'Philosopher from Königsberg (1724–1804). *Groundwork* (1785), *Critique of Practical Reason* (1788), *Metaphysics of Morals* (1797). The categorical imperative, autonomy, human dignity.' }, cite: ['sep-kant-main'] },
          ],
        },
        {
          type: 'p',
          text: {
            az: 'Deontologiyanın sonrakı tarixində U. D. Ross (ilkin vəzifələr), Robert Noziq (hüquqlar və “mənəvi fəlakət” sualı) və kontraktualistlər (məs. Skenlon) mühüm yer tutur; bu tətbiqdə onların ayrıca profili yoxdur.',
            en: 'Later deontology includes W. D. Ross (prima facie duties), Robert Nozick (rights and the question of moral catastrophe) and contractualists such as Scanlon; they do not have separate profiles in this app.',
          },
          cite: ['sep-deon'],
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
              title: { az: 'Fəlakət halları', en: 'Catastrophes' },
              objection: { az: 'Əgər bir yalan və ya bir hüquq pozuntusu minlərlə insanın ölümünün qarşısını alırsa, mütləq qadağa absurd görünür (Noziqin “mənəvi fəlakətlər” sualı).', en: 'If one lie or one rights violation would prevent thousands of deaths, an absolute prohibition looks absurd (Nozick’s question of moral catastrophes).' },
              reply: { az: 'Cavablar: Kantçı mütləqçilik (yenə də qadağandır); “hədd deontologiyası” — müəyyən həddən sonra nəticələr üstün gəlir; və ya səhvlə qınağa layiqliyi ayırmaq. Hədd deontologiyası həddin harada olduğunu müəyyənləşdirmək problemi ilə üzləşir.', en: 'Replies: Kantian absolutism (still forbidden); “threshold deontology” — past some point consequences win; or separating wrongness from blameworthiness. Threshold views face the problem of where the threshold lies.' },
              cite: ['sep-deon'],
            },
            {
              title: { az: 'Deontologiya paradoksu', en: 'The paradox of deontology' },
              objection: { az: 'Hüquqlara hörmət vacibdirsə, iki pozuntunun qarşısını almaq üçün bir pozuntuya niyə icazə verilməsin? Daha az pozuntu daha pis deyilmi?', en: 'If respecting rights matters, why not allow one violation to prevent two? Aren’t fewer violations better?' },
              reply: { az: 'Agent-mərkəzli deontologiya cavab verir: vəzifə dünyadakı pozuntuları minimuma endirmək yox, *öz* hərəkətini əxlaqi ləkədən təmiz saxlamaqdır. Tənqidçilər bunu “narsisizm” adlandırır.', en: 'Agent-centred deontology replies: the duty is not to minimise violations in the world but to keep *one’s own* agency free of moral taint. Critics call this “narcissism”.' },
              cite: ['sep-deon'],
            },
            {
              title: { az: 'Vəzifə və simpatiya', en: 'Duty and sympathy' },
              objection: { az: 'Kant simpatiyadan kömək edən insanın hərəkətinə mənəvi dəyər vermir. Bir çox oxucu bunu qəbuledilməz sayır: vəzifə hissi ilə edilən hərəkəti şəfqətdən edilən hərəkətdən üstün tutmuruq.', en: 'Kant denies moral worth to helping from sympathy. Many readers find this unacceptable: we do not value acts from duty above acts from compassion.' },
              cite: ['sep-kant'],
            },
            {
              title: { az: 'Ağır əqli əlilliyi olan insanlar', en: 'People with severe cognitive disabilities' },
              objection: { az: 'Mənəvi status ağıllılığa bağlanırsa, ən ağır əqli əlilliyi olan insanlar Kantın çərçivəsindən kənarda qalırmı? SEP bu problemi və ona verilən bir neçə cavabı müzakirə edir.', en: 'If moral status rests on rationality, are people with the most severe cognitive disabilities left outside Kant’s framework? The SEP discusses this problem and several responses.' },
              cite: ['sep-kant'],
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
          type: 'p',
          text: {
            az: 'Müasir deontologiya üç böyük istiqamətdə davam edir: agent-mərkəzli (niyyət və əməl məhdudiyyətləri), pasiyent-mərkəzli (razılıq olmadan vasitə kimi istifadə olunmamaq hüququ) və kontraktualist (heç kimin ağlabatan şəkildə rədd edə bilməyəcəyi prinsiplər). Trolley, transplantasiya və “kök adam” nümunələri bu nəzəriyyələri sınamaq üçün geniş istifadə olunur.',
            en: 'Contemporary deontology continues in three main directions: agent-centred (constraints on intending and doing), patient-centred (a right not to be used as a means without consent) and contractualist (principles no one could reasonably reject). The trolley, transplant and “fat man” cases are widely used to test them.',
          },
          cite: ['sep-deon'],
        },
        {
          type: 'note',
          tone: 'modern',
          title: { az: 'Yeni sahə: süni intellekt etikası', en: 'A new field: AI ethics' },
          text: {
            az: 'SEP-in Kant etikası məqaləsinin son bölməsi Kantçı etikanın süni intellekt etikasına tətbiqini gələcək istiqamət kimi göstərir.',
            en: 'The final section of the SEP’s entry on Kant’s moral philosophy lists the application of Kantian ethics to AI ethics as a future direction.',
          },
          cite: ['sep-kant'],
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
            az: 'Deontologiyanın mərkəzində sadə intuisiya dayanır: bəzi şeyləri, nəticəsi nə olursa olsun, etmək olmaz, və insanlar sadəcə hesablama vahidi deyil. Kant bu intuisiyanı ağlın özündən çıxarılan bir prinsipə — kateqorik imperativə — bağladı. Çətinliklər isə vəzifələr toqquşanda və nəticələr fəlakətli olanda üzə çıxır.',
            en: 'At the centre of deontology is a simple intuition: some things must not be done whatever the results, and people are not mere units in a calculation. Kant tied that intuition to a principle drawn from reason itself — the categorical imperative. The difficulties appear when duties conflict and when consequences are catastrophic.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* Vəzifə ilə etdiyin yaxşılıq şəfqətlə etdiyindən daha dəyərlidirmi?', en: '*A question to think about:* Is good done from duty worth more than good done from compassion?' } },
      ],
    },
  ],
  sources: [
    { id: 'gw', kind: 'primary', author: 'Immanuel Kant', title: 'Fundamental Principles of the Metaphysic of Morals (Groundwork)', container: 'Project Gutenberg, eBook #5682', date: 'First published 1785', url: 'https://www.gutenberg.org/ebooks/5682', note: { az: 'Tərcüməçi: Thomas Kingsmill Abbott.', en: 'Translated by Thomas Kingsmill Abbott.' }, accessed: A },
    { id: 'sep-kant', kind: 'secondary', author: 'Adam Cureton', title: 'Kant’s Moral Philosophy', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 23 February 2004; substantive revision 2 October 2025', url: 'https://plato.stanford.edu/entries/kant-moral/', accessed: A },
    { id: 'sep-kant-main', kind: 'secondary', author: 'Michael Rohlf', title: 'Immanuel Kant', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 20 May 2010; substantive revision 31 July 2024', url: 'https://plato.stanford.edu/entries/kant/', accessed: A },
    { id: 'sep-deon', kind: 'secondary', author: 'Larry Alexander and Michael Moore', title: 'Deontological Ethics', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 21 November 2007; substantive revision 11 December 2024', url: 'https://plato.stanford.edu/entries/ethics-deontological/', accessed: A },
  ],
}
