import type { Study } from './types'

/* Lesson 2 — Premises and conclusion (id: structure). Examples are illustrations made up for teaching unless marked. */

export const structure: Study = {
  overview: {
    az: 'Bu dərsdə uzun mətndə arqumentin əsas nəticəsini tapmağı, müqəddimələri və ara nəticələri ayırmağı və arqumenti addım-addım standart formada yazmağı öyrənəcəksən.',
    en: 'In this lesson you will learn to find the main conclusion of a longer text, separate premises from intermediate conclusions, and write the argument out step by step in standard form.',
  },

  intro: [
    {
      az: 'Real mətnlər hissələrinə ad yazılmış halda gəlmir. Məqalədə, çıxışda və ya söhbətdə arqumentin yanında fon məlumatı, misallar, şəxsi hisslər və təkrarlar da olur. Nəticə bəzən əvvəldə, bəzən ortada deyilir, bəzən isə heç açıq deyilmir.',
      en: 'Real texts don’t come with their parts labelled. In an article, a speech or a conversation the argument sits among background facts, examples, personal feelings and repetition. The conclusion is sometimes stated first, sometimes in the middle, and sometimes not stated outright at all.',
    },
    {
      az: 'Bir arqumenti qiymətləndirmək üçün əvvəlcə onun xəritəsini çəkmək lazımdır: hansı cümlə nəyi dəstəkləyir? Xəritə olmadan ya arqumentə aid olmayan cümləyə etiraz edirik, ya da əsas addımı gözdən qaçırırıq.',
      en: 'To evaluate an argument we first need its map: which statement supports which? Without a map we either object to a sentence that isn’t part of the argument, or miss the step that matters.',
    },
    {
      az: 'Bu dərsin bacarığı sonrakı bütün dərslərin əsasıdır. Etibarlılığı yoxlamaq, gizli müqəddiməni tapmaq və etiraz qurmaq üçün arqument əvvəlcə aydın formada qarşımızda olmalıdır.',
      en: 'The skill in this lesson underlies all the later ones. To check validity, find a hidden premise or build an objection, the argument first has to be laid out clearly in front of us.',
    },
  ],

  idea: [
    {
      az: 'Arqumentin quruluşu cümlələr arasındakı dəstək əlaqələridir. Bir arqumentin bir əsas nəticəsi olur — müəllifin sonda bizi inandırmaq istədiyi fikir. Ona aparan yolda isə bir neçə addım ola bilər: bəzi cümlələr birbaşa əsas nəticəni dəstəkləyir, bəziləri isə əvvəlcə ara bir fikri əsaslandırır, o fikir də öz növbəsində əsas nəticəyə səbəb olur.',
      en: 'An argument’s structure is the set of support relations between its statements. An argument has one main conclusion — the view the author ultimately wants us to accept. On the way there may be several steps: some statements support the main conclusion directly, others first establish an intermediate point, which in turn becomes a reason for the main conclusion.',
    },
    {
      az: 'Bu quruluşu görünən etməyin ən sadə yolu arqumenti standart formada yazmaqdır: müqəddimələri nömrələyib alt-alta yazırıq, sonra xətt çəkib nəticəni yazırıq. Belə yazanda hər cümlənin rolu görünür və nəyə etiraz etmək mümkün olduğu aydınlaşır.',
      en: 'The simplest way to make this structure visible is to write the argument in standard form: number the premises and list them, then draw a line and write the conclusion. Written this way, each statement’s role shows, and it becomes clear what one could dispute.',
    },
  ],

  concepts: [
    {
      term: { az: 'Əsas nəticə', en: 'Main conclusion' },
      def: { az: 'Arqumentin bütövlükdə əsaslandırmağa çalışdığı fikir.', en: 'The view the argument as a whole tries to establish.' },
      body: [
        {
          az: 'Onu tapmaq üçün soruş: “Müəllif məni sonda nəyə razı salmaq istəyir?” və “Hansı cümlə başqa heç bir cümləni dəstəkləmir, amma özü dəstəklənir?” Hər iki suala eyni cavab gəlirsə, əsas nəticəni tapmısan.',
          en: 'To find it, ask: “What does the author ultimately want me to accept?” and “Which statement supports no other statement but is itself supported?” If both questions give the same answer, you have found the main conclusion.',
        },
      ],
    },
    {
      term: { az: 'Ara nəticə', en: 'Intermediate conclusion' },
      def: {
        az: 'Arqumentin içində əvvəlcə əsaslandırılan, sonra isə növbəti addıma müqəddimə olan fikir.',
        en: 'A statement first supported within the argument, then used as a premise for the next step.',
      },
      body: [
        {
          az: 'Ara nəticə iki rol oynayır: bir addımda nəticədir, növbəti addımda müqəddimə. “Yol bağlıdır, deməli, gecikəcəyik; buna görə də görüşü təxirə salaq” — “gecikəcəyik” ara nəticədir, “görüşü təxirə salaq” isə əsas nəticə.',
          en: 'An intermediate conclusion plays two roles: a conclusion in one step, a premise in the next. “The road is closed, so we’ll be late; so let’s postpone the meeting” — “we’ll be late” is intermediate, “let’s postpone the meeting” is the main conclusion.',
        },
      ],
    },
    {
      term: { az: 'Göstərici sözlər', en: 'Indicator words' },
      def: {
        az: 'Cümlənin rolunu göstərməyə kömək edən sözlər: nəticə üçün “deməli”, “buna görə də”, “belə ki”; müqəddimə üçün “çünki”, “axı”, “nəzərə alsaq ki”.',
        en: 'Words that help show a statement’s role: “so”, “therefore”, “hence” for a conclusion; “because”, “since”, “given that” for a premise.',
      },
      body: [
        {
          az: 'Göstərici söz ipucudur, zəmanət deyil. “Beləliklə” bəzən sadəcə keçid sözüdür (“Beləliklə, ikinci mövzuya keçək”), “çünki” isə izahda da işlənir. Göstərici söz olmayanda da arqument ola bilər — o zaman rolları məna əsasında tapırıq.',
          en: 'An indicator word is a clue, not a guarantee. “So” is sometimes just a transition (“So, on to the second topic”), and “because” also appears in explanations. An argument can also have no indicator words at all — then we find the roles from the meaning.',
        },
      ],
    },
    {
      term: { az: 'Standart forma', en: 'Standard form' },
      def: {
        az: 'Müqəddimələrin nömrələnib alt-alta, nəticənin isə xəttdən sonra yazıldığı aydın qeyd.',
        en: 'A clear layout with the premises numbered and listed, and the conclusion written after a line.',
      },
      body: [
        {
          az: 'Standart formaya keçəndə cümlələri qısa və tam iddia kimi yaz, eyni fikri iki dəfə yazma, ritorik sualları iddiaya çevir (“Kim istəyər ki…?” → “Heç kim istəməz ki…”). Bu, arqumenti dəyişmək deyil, onu aydınlaşdırmaqdır.',
          en: 'When moving to standard form, write each statement as a short, complete claim, don’t write the same point twice, and turn rhetorical questions into claims (“Who would want…?” → “No one would want…”). This doesn’t change the argument; it clarifies it.',
        },
      ],
      example: {
        az: '1. Bu yolda hər gün tıxac olur.  2. Tıxacda gecikirik.  —  Deməli: bu yolla getsək, gecikəcəyik.',
        en: '1. There is a traffic jam on this road every day.  2. In a jam we are late.  —  So: if we take this road, we’ll be late.',
      },
    },
    {
      term: { az: 'Arqumentə aid olmayan cümlələr', en: 'Statements outside the argument' },
      def: { az: 'Mətndə olan, amma heç bir fikri dəstəkləməyən və dəstəklənməyən cümlələr.', en: 'Statements in the text that neither support nor are supported by anything.' },
      body: [
        {
          az: 'Giriş, fon məlumatı, şəxsi hiss, misalın təkrarı — bunlar mətni oxunaqlı edir, amma arqumentin hissəsi deyil. Standart formada onları kənarda qoyuruq. Bu, onların əhəmiyyətsiz olduğu demək deyil; sadəcə nəticəni dəstəkləmirlər.',
          en: 'Introductions, background, personal feelings, repeated examples — these make a text readable, but they are not part of the argument. In standard form we leave them out. That doesn’t mean they are unimportant; they just don’t support the conclusion.',
        },
      ],
    },
  ],

  compare: {
    title: { az: 'Mətndən standart formaya', en: 'From text to standard form' },
    a: {
      label: { az: 'Gündəlik dildə', en: 'As people say it' },
      tone: 'neutral',
      quote: {
        az: 'Bu gün hamı telefonla yaşayır, düzü, mən də. Amma məktəbdə dərs vaxtı telefon qadağan olunmalıdır. Axı bildirişlər diqqəti dağıdır, diqqəti dağınıq şagird isə dərsi daha pis mənimsəyir.',
        en: 'Everyone lives on their phone these days — I do too, honestly. But phones should be banned in class. After all, notifications break your concentration, and a distracted pupil learns the lesson less well.',
      },
      note: {
        az: 'Nəticə ortadadır, səbəblər “axı”dan sonra gəlir, birinci cümlə isə şəxsi qeyddir.',
        en: 'The conclusion is in the middle, the reasons follow “after all”, and the first sentence is a personal aside.',
      },
    },
    b: {
      label: { az: 'Standart formada', en: 'In standard form' },
      tone: 'good',
      quote: { az: 'Eyni arqument, rolları göstərilmiş halda:', en: 'The same argument, with the roles shown:' },
      note: {
        az: '“Hamı telefonla yaşayır, mən də” cümləsi heç nəyi dəstəkləmir — standart formada yoxdur.',
        en: '“Everyone lives on their phone, me too” supports nothing — it is left out of the standard form.',
      },
      parts: [
        { role: 'premise', label: { az: 'Müqəddimə 1', en: 'Premise 1' }, text: { az: 'Bildirişlər diqqəti dağıdır.', en: 'Notifications break concentration.' } },
        {
          role: 'premise',
          label: { az: 'Müqəddimə 2', en: 'Premise 2' },
          text: { az: 'Diqqəti dağınıq şagird dərsi daha pis mənimsəyir.', en: 'A distracted pupil learns the lesson less well.' },
        },
        {
          role: 'conclusion',
          label: { az: 'Nəticə', en: 'Conclusion' },
          text: { az: 'Dərs vaxtı telefon qadağan olunmalıdır.', en: 'Phones should be banned in class.' },
        },
      ],
    },
    after: [
      {
        az: 'Standart formada nəyi soruşmaq lazım olduğu görünür. Hər iki müqəddimə inandırıcıdır, amma onlardan yalnız “telefon öyrənməyə mane olur” fikri çıxır. “Qadağan olunmalıdır” nəticəsi üçün daha bir fikir lazımdır — məsələn, öyrənməyə mane olan şeyin dərsdə qadağan edilməli olduğu. Belə deyilməyən addımlar 4-cü dərsin mövzusudur.',
        en: 'In standard form you can see what to ask. Both premises are plausible, but only “phones get in the way of learning” follows from them. The conclusion “should be banned” needs one more idea — for example, that what gets in the way of learning should be banned in class. Unstated steps like this are the subject of lesson 4.',
      },
    ],
  },

  real: {
    title: { az: 'Fəlsəfi nümunə: Epikür ölüm haqqında', en: 'A philosophical example: Epicurus on death' },
    setting: {
      az: 'Epikür “Menekeyə məktub”da təxminən belə düşünür: ölüm bizim üçün heç nədir, çünki yaxşı və pis hissdədir, ölüm isə hissin yoxluğudur. (Bu, sitat deyil, arqumentin qısa ifadəsidir.)',
      en: 'In the Letter to Menoeceus Epicurus reasons roughly like this: death is nothing to us, because good and bad lie in sensation, and death is the absence of sensation. (This is a short paraphrase, not a quotation.)',
    },
    parts: [
      { role: 'premise', label: { az: 'Müqəddimə 1', en: 'Premise 1' }, text: { az: 'Yaxşı və pis yalnız hissdədir.', en: 'Good and bad lie only in sensation.' } },
      { role: 'premise', label: { az: 'Müqəddimə 2', en: 'Premise 2' }, text: { az: 'Ölüm hissin yoxluğudur.', en: 'Death is the absence of sensation.' } },
      {
        role: 'conclusion',
        label: { az: 'Nəticə', en: 'Conclusion' },
        text: { az: 'Ölüm bizim üçün nə yaxşı, nə pisdir — “heç nədir”.', en: 'Death is neither good nor bad for us — it is “nothing”.' },
      },
    ],
    notes: [
      {
        az: 'Gündəlik ifadədə nəticə əvvəldə gəlir, standart formada isə sonda yazılır. Arqumenti belə açanda mübahisənin harada ola biləcəyi görünür: həqiqətən yaxşı və pis yalnız hissdədirmi? Məsələn, ölüm bizi gələcək imkanlardan məhrum edirsə, bu, hiss etməsək də, pis ola bilərmi?',
        en: 'In the everyday wording the conclusion comes first; in standard form it is written last. Laid out this way, you can see where the debate could be: do good and bad really lie only in sensation? For instance, if death deprives us of future possibilities, could that be bad even though we don’t feel it?',
      },
    ],
  },

  mistakes: [
    {
      title: { az: 'Son cümləni avtomatik nəticə saymaq', en: 'Taking the last sentence as the conclusion by default' },
      body: { az: 'Nəticə çox vaxt əvvəldə və ya ortada olur. Rolu yoxla.', en: 'The conclusion is often at the start or in the middle. Check the role.' },
      example: {
        az: '“Bu planı qəbul etməyək. Çox bahadır və vaxt aparır.” — nəticə birinci cümlədir.',
        en: '“Let’s not adopt this plan. It is too expensive and takes too long.” — the conclusion is the first sentence.',
      },
    },
    {
      title: { az: 'Göstərici sözlərə kor-koranə güvənmək', en: 'Trusting indicator words blindly' },
      body: {
        az: '“Beləliklə”, “odur ki” bəzən sadəcə keçid və ya növbəti addımın elanıdır.',
        en: '“So” and “then” are sometimes just transitions or announcements of the next step.',
      },
      example: { az: '“Bu gün üç mövzu var. Beləliklə, birincidən başlayaq.” — heç nə əsaslandırılmır.', en: '“We have three topics today. So, let’s start with the first.” — nothing is being argued for.' },
    },
    {
      title: { az: 'Fon məlumatını müqəddimə saymaq', en: 'Counting background as a premise' },
      body: {
        az: 'Mətndə olan hər cümlə nəticəni dəstəkləmir. Soruş: bu cümlə olmasa, nəticə zəifləyərdimi?',
        en: 'Not every statement in a text supports the conclusion. Ask: without this sentence, would the conclusion be weaker?',
      },
      example: {
        az: '“On ildir bu şəhərdə yaşayıram” — danışan haqqında məlumatdır, şəhər haqqındakı nəticəyə səbəb deyil.',
        en: '“I’ve lived in this city for ten years” — information about the speaker, not a reason for the conclusion about the city.',
      },
    },
    {
      title: { az: 'Ara nəticəni əsas nəticə ilə qarışdırmaq', en: 'Mixing up intermediate and main conclusions' },
      body: {
        az: 'Ara nəticə də dəstəklənir, amma sonra başqa fikri dəstəkləyir. Əsas nəticə zəncirin sonudur.',
        en: 'An intermediate conclusion is supported too, but it then supports something else. The main conclusion is the end of the chain.',
      },
      example: {
        az: '“Yol bağlıdır, deməli, gecikəcəyik; buna görə də görüşü təxirə salaq.” — əsas nəticə: görüşü təxirə salaq.',
        en: '“The road is closed, so we’ll be late; so let’s postpone the meeting.” — main conclusion: let’s postpone the meeting.',
      },
    },
    {
      title: { az: 'İki səbəbi bir sanmaq', en: 'Counting two reasons as one' },
      body: {
        az: '“Və” ilə birləşən iki iddia çox vaxt iki ayrı müqəddimədir. Ayrı yazanda hər birini ayrıca yoxlamaq olur.',
        en: 'Two claims joined by “and” are often two separate premises. Written separately, each can be checked on its own.',
      },
      example: {
        az: '“Bu şəhərdə yaşamaq rahatdır: havası təmizdir və nəqliyyatı yaxşıdır.” — iki müqəddimə.',
        en: '“This city is easy to live in: the air is clean and the transport is good.” — two premises.',
      },
    },
    {
      title: { az: 'Ritorik sualı gözdən qaçırmaq', en: 'Overlooking a rhetorical question' },
      body: {
        az: 'Ritorik sual əslində iddiadır və arqumentin müqəddiməsi və ya nəticəsi ola bilər.',
        en: 'A rhetorical question is really a claim, and can be a premise or the conclusion.',
      },
      example: {
        az: '“Kim istəyər ki, uşağı işıqsız yolla məktəbə getsin? Bu küçəyə fənər qoyulmalıdır.” — sual müqəddimədir: heç kim istəməz.',
        en: '“Who wants their child walking to school down an unlit street? This street needs lights.” — the question is a premise: no one wants that.',
      },
    },
  ],

  check: {
    prompt: {
      az: 'Bu mətndə hər cümlənin rolu nədir? “Mən bu məhəllədə on ildir yaşayıram. Parkdakı köhnə ağacları kəsmək səhv olardı. Axı onlar yayda kölgə verir. Üstəlik, quşlar orada yuva qurur. Bilmirəm, siz necə düşünürsünüz.”',
      en: 'What role does each sentence play in this text? “I’ve lived in this neighbourhood for ten years. Cutting down the old trees in the park would be a mistake. After all, they give shade in summer. Besides, birds nest there. I don’t know what you think.”',
    },
    labels: [
      { id: 'conclusion', text: { az: 'Nəticə', en: 'Conclusion' } },
      { id: 'premise', text: { az: 'Müqəddimə', en: 'Premise' } },
      { id: 'none', text: { az: 'Arqumentə aid deyil', en: 'Not part of the argument' } },
    ],
    items: [
      {
        id: 's1',
        text: { az: 'Mən bu məhəllədə on ildir yaşayıram.', en: 'I’ve lived in this neighbourhood for ten years.' },
        answer: 'none',
        why: { az: 'Danışan haqqında fon məlumatıdır; ağaclar haqqındakı nəticəni dəstəkləmir.', en: 'Background about the speaker; it does not support the conclusion about the trees.' },
      },
      {
        id: 's2',
        text: { az: 'Parkdakı köhnə ağacları kəsmək səhv olardı.', en: 'Cutting down the old trees in the park would be a mistake.' },
        answer: 'conclusion',
        why: { az: 'Danışanın bizi inandırmaq istədiyi fikir budur; qalan səbəblər onu dəstəkləyir.', en: 'This is what the speaker wants us to accept; the reasons support it.' },
      },
      {
        id: 's3',
        text: { az: 'Axı onlar yayda kölgə verir.', en: 'After all, they give shade in summer.' },
        answer: 'premise',
        why: { az: '“Axı” səbəbi açır: kölgə ağacları saxlamağa səbəbdir.', en: '“After all” introduces a reason: shade is a reason to keep the trees.' },
      },
      {
        id: 's4',
        text: { az: 'Üstəlik, quşlar orada yuva qurur.', en: 'Besides, birds nest there.' },
        answer: 'premise',
        why: { az: 'İkinci, müstəqil səbəb. “Üstəlik” yeni müqəddimə əlavə edir.', en: 'A second, independent reason. “Besides” adds another premise.' },
      },
      {
        id: 's5',
        text: { az: 'Bilmirəm, siz necə düşünürsünüz.', en: 'I don’t know what you think.' },
        answer: 'none',
        why: { az: 'Söhbətə dəvətdir, heç nəyi əsaslandırmır.', en: 'An invitation to discuss; it supports nothing.' },
      },
    ],
  },

  summary: [
    { az: 'Arqumentin bir əsas nəticəsi var: müəllifin sonda inandırmaq istədiyi fikir.', en: 'An argument has one main conclusion: what the author ultimately wants us to accept.' },
    { az: 'Ara nəticə bir addımda nəticə, növbətidə müqəddimədir.', en: 'An intermediate conclusion is a conclusion in one step and a premise in the next.' },
    { az: 'Göstərici sözlər kömək edir, amma rolu məna müəyyən edir.', en: 'Indicator words help, but meaning decides the role.' },
    { az: 'Fon, giriş və şəxsi qeydlər arqumentin hissəsi deyil.', en: 'Background, introductions and asides are not part of the argument.' },
    { az: 'Standart forma: nömrələnmiş müqəddimələr, xətt, nəticə.', en: 'Standard form: numbered premises, a line, the conclusion.' },
    { az: 'Aydın forma nəyə etiraz etmək olacağını göstərir.', en: 'A clear form shows what could be disputed.' },
  ],

  next: {
    az: 'Növbəti dərsdə standart formada yazılmış arqumentə iki ayrı sual verəcəyik: nəticə müqəddimələrdən həqiqətən çıxırmı və müqəddimələr doğrudurmu?',
    en: 'In the next lesson we ask an argument in standard form two separate questions: does the conclusion really follow from the premises, and are the premises true?',
  },
}
