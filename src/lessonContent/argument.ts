import type { Study } from './types'

/* Lesson 1 — Argument or assertion? (id: argument). Examples are illustrations made up for teaching. */

export const argument: Study = {
  overview: {
    az: 'Bu dərsdə bir fikrin sadəcə iddia, izah, yoxsa əsaslandırılmış arqument olduğunu necə müəyyən etməyi öyrənəcəksən.',
    en: 'In this lesson you will learn to tell whether a view is a bare assertion, an explanation, or an argument that gives reasons.',
  },

  intro: [
    {
      az: 'Gündəlik danışıqda insanlar çox şey edir: fikir bildirir, nəyisə iddia edir, bir hadisənin səbəbini izah edir, başqasını nəyəsə inandırmağa çalışır. Bunların hamısı eyni sözlərlə — “çünki”, “deməli”, “axı” — qurula bilər, ona görə də bir-birinə oxşayır. Amma onlar fərqli işlər görür.',
      en: 'In everyday talk people do many things: state a view, claim that something is so, explain why something happened, try to convince someone. All of these can use the same words — “because”, “so”, “after all” — and so they look alike. But they do different jobs.',
    },
    {
      az: 'Deyilən hər fikir əsaslandırma vermir. “Bu film əladır” cümləsi danışanın qənaətini bildirir, amma bizim niyə onunla razılaşmalı olduğumuzu demir. Onunla yalnız razılaşa və ya razılaşmaya bilərik — yoxlanacaq bir səbəb yoxdur.',
      en: 'Not every view comes with a justification. “This film is excellent” reports the speaker’s verdict, but it does not say why we should agree. We can only agree or disagree — there is no reason on the table to examine.',
    },
    {
      az: 'Məntiqi düşüncə buradan başlayır. Bir mətni qiymətləndirməzdən əvvəl soruşuruq: burada hansısa fikri dəstəkləmək üçün səbəb göstərilirmi? Göstərilmirsə, qarşımızda iddia var və onu qəbul və ya rədd etmək üçün səbəbləri özümüz axtarmalıyıq. Göstərilirsə, növbəti dərslərin sualları açılır: səbəblər doğrudurmu, nəticəni həqiqətən dəstəkləyirmi?',
      en: 'Logical thinking starts here. Before judging a text we ask: are reasons offered here in support of some view? If not, we have an assertion, and we must look for reasons ourselves before accepting or rejecting it. If so, the questions of the next lessons open up: are the reasons true, and do they really support the conclusion?',
    },
    {
      az: 'Bu bacarıq mübahisəni qazanmaq üçün deyil. Başqasının fikrini ədalətlə qiymətləndirmək üçün əvvəlcə onun nə dediyini və nəyə söykəndiyini dəqiq görmək lazımdır — öz fikrimizi yoxlamaq üçün də.',
      en: 'This skill is not for winning quarrels. To judge someone else’s view fairly — and to check our own — we first need to see exactly what is being said and what it rests on.',
    },
  ],

  idea: [
    {
      az: 'Arqument iki hissədən ibarətdir: danışanın bizi inandırmaq istədiyi fikir (nəticə) və bu fikrin lehinə göstərilən səbəblər (müqəddimələr). Arqumenti iddiadan ayıran şey məhz bu əlaqədir: bir cümlə digərinin doğru olduğuna səbəb kimi təqdim olunur.',
      en: 'An argument has two parts: the view the speaker wants us to accept (the conclusion) and the reasons offered for it (the premises). What makes something an argument rather than an assertion is exactly this link: one statement is offered as a reason for thinking another is true.',
    },
    {
      az: 'Bu əlaqə cümlənin yerindən və ya sözlərindən yox, onun mətndəki işindən asılıdır. Eyni cümlə bir mətndə nəticə, başqasında müqəddimə ola bilər; eyni “çünki” bir yerdə səbəb göstərir, başqa yerdə hadisəni izah edir. Ona görə də arqumenti tanımaq üçün hər dəfə soruşuruq: bu cümlə burada nə edir?',
      en: 'This link depends not on where a sentence stands or which words it uses, but on what it does in the text. The same sentence can be a conclusion in one text and a premise in another; the same “because” gives a reason in one place and explains an event in another. So to recognise an argument we ask each time: what is this sentence doing here?',
    },
  ],

  concepts: [
    {
      term: { az: 'İddia', en: 'Assertion (claim)' },
      def: { az: 'Bir şeyin belə olduğunu və ya olmadığını bildirən cümlə.', en: 'A statement that says something is, or is not, the case.' },
      body: [
        {
          az: 'İddia doğru və ya yanlış ola bilər, inandırıcı və ya zəif səslənə bilər, amma özlüyündə qəbul edilməsi üçün səbəb vermir. “Sabah yağış yağacaq” (proqnoz), “Ölüm cəzası yanlışdır” (dəyər mühakiməsi) və “Su dəniz səviyyəsində 100 °C-də qaynayır” (fakt haqqında) — üçü də iddiadır.',
          en: 'An assertion may be true or false, sound convincing or weak, but on its own it gives no reason to accept it. “It will rain tomorrow” (a forecast), “The death penalty is wrong” (a value judgement) and “At sea level water boils at 100 °C” (about a fact) are all assertions.',
        },
        {
          az: 'Sual, əmr və xahiş isə iddia deyil: onlar doğru və ya yanlış ola bilməz. “Pəncərəni bağla!” cümləsinə “bu yanlışdır” demək mənasızdır.',
          en: 'Questions, commands and requests are not assertions: they cannot be true or false. Answering “Close the window!” with “That’s false” makes no sense.',
        },
      ],
    },
    {
      term: { az: 'Arqument', en: 'Argument' },
      def: {
        az: 'Bir və ya bir neçə müqəddimənin bir nəticəni dəstəkləmək üçün irəli sürüldüyü cümlələr toplusu.',
        en: 'A set of statements in which one or more premises are put forward to support a conclusion.',
      },
      body: [
        {
          az: 'Yan-yana duran iddialar hələ arqument yaratmır: “Hava soyuqdur. Mən çay içirəm.” cümlələri arasında dəstək əlaqəsi yoxdur. Arqumentdə bir cümlə digərinə səbəb kimi göstərilir.',
          en: 'Assertions placed side by side do not yet make an argument: “It’s cold. I’m drinking tea.” has no support relation between the sentences. In an argument one statement is offered as a reason for another.',
        },
        {
          az: 'Məntiqdə “arqument” sözü mübahisə və ya dava mənasında işlənmir. Tək başına düşünən adam da arqument qurur: “Göy qaralıb və külək artır, deməli, çətiri götürsəm yaxşıdır.”',
          en: 'In logic “argument” does not mean a quarrel. Someone thinking alone also builds arguments: “The sky has gone dark and the wind is rising, so I had better take an umbrella.”',
        },
      ],
    },
    {
      term: { az: 'Müqəddimə', en: 'Premise' },
      def: { az: 'Nəticəni dəstəkləmək üçün səbəb kimi göstərilən iddia.', en: 'A statement offered as a reason in support of the conclusion.' },
      body: [
        {
          az: 'Müqəddimə özü də iddiadır; onu müqəddimə edən şey arqumentdəki roludur. Bir arqumentin müqəddiməsi başqa bir arqumentin nəticəsi ola bilər: “Bu ərazidə zəlzələ riski yüksəkdir” bir mətndə səbəb, başqasında sübut olunmalı fikir kimi çıxış edə bilər.',
          en: 'A premise is itself an assertion; what makes it a premise is its role in the argument. The premise of one argument can be the conclusion of another: “Earthquake risk in this area is high” can be a reason in one text and the point to be shown in another.',
        },
      ],
      example: {
        az: '“Telefonu yataqda istifadə etmə, çünki ekran işığı yuxunu gecikdirə bilər.” — müqəddimə: ekran işığı yuxunu gecikdirə bilər.',
        en: '“Don’t use your phone in bed, because screen light can delay sleep.” — premise: screen light can delay sleep.',
      },
    },
    {
      term: { az: 'Nəticə', en: 'Conclusion' },
      def: { az: 'Arqumentin əsaslandırmağa çalışdığı iddia.', en: 'The statement the argument tries to establish.' },
      body: [
        {
          az: 'Nəticəni cümlədəki yeri ilə yox, roluyla tanıyırıq. O, mətnin əvvəlində də gələ bilər (“Kitab oxumaq faydalıdır, çünki…”), sonunda da (“…deməli, kitab oxumaq faydalıdır”), hətta ortasında da. Ən etibarlı yol soruşmaqdır: danışan bizi nəyə inandırmaq istəyir və qalan cümlələr nəyi dəstəkləyir?',
          en: 'We recognise the conclusion by its role, not its position. It can come at the start (“Reading is useful, because…”), at the end (“…so reading is useful”), or even in the middle. The most reliable test is to ask: what does the speaker want us to accept, and what do the other statements support?',
        },
      ],
    },
    {
      term: { az: 'İzah', en: 'Explanation' },
      def: {
        az: 'Artıq qəbul olunan bir hadisənin və ya faktın niyə və ya necə baş verdiyini göstərən cümlələr.',
        en: 'Statements that show why or how something already accepted happened or is so.',
      },
      body: [
        {
          az: 'Arqument “bunun doğru olduğuna niyə inanmalıyıq?” sualına cavab verir; izah isə “bu niyə belədir?” sualına. “Şüşə yerə düşdüyü üçün sındı” cümləsi şüşənin sındığını sübut etmir — bunu hamı görür; o, səbəbi göstərir.',
          en: 'An argument answers “why should we believe this is true?”; an explanation answers “why is this so?”. “The glass broke because it fell” does not try to prove the glass broke — everyone can see that; it gives the cause.',
        },
        {
          az: 'Eyni sözlər kontekstə görə fərqli iş görə bilər. “Yollar yaşdır, çünki gecə yağış yağıb” — yolların yaş olduğunu görürük və səbəbini öyrənirik: izah. “Gecə yağış yağıb, çünki yollar yaşdır” — yağışı görməmişik və yaş yolları ona dəlil kimi göstəririk: arqument.',
          en: 'The same words can do different jobs depending on context. “The roads are wet because it rained last night” — we can see the wet roads and learn the cause: an explanation. “It rained last night, because the roads are wet” — we didn’t see the rain and offer the wet roads as evidence for it: an argument.',
        },
      ],
    },
  ],

  compare: {
    title: { az: 'İki nümunəni müqayisə et', en: 'Compare two examples' },
    a: {
      label: { az: 'Sadəcə iddia', en: 'Assertion only' },
      tone: 'bad',
      quote: { az: 'Kitab oxumaq faydalıdır.', en: 'Reading books is useful.' },
      note: {
        az: 'Doğru ola bilər, amma niyə qəbul etməli olduğumuzu demir. Onunla yalnız razılaşa və ya razılaşmaya bilərik.',
        en: 'It may be true, but it does not say why we should accept it. We can only agree or disagree.',
      },
    },
    b: {
      label: { az: 'Arqument', en: 'Argument' },
      tone: 'good',
      quote: {
        az: 'Kitab oxumaq faydalıdır, çünki söz ehtiyatını genişləndirir və insanın fərqli baxışları anlamasına kömək edir.',
        en: 'Reading books is useful, because it widens your vocabulary and helps you understand other points of view.',
      },
      note: { az: 'İddianı dəstəkləyən iki səbəb göstərilir.', en: 'Two reasons are given in support of the claim.' },
      parts: [
        { role: 'conclusion', label: { az: 'Nəticə', en: 'Conclusion' }, text: { az: 'Kitab oxumaq faydalıdır.', en: 'Reading books is useful.' } },
        { role: 'premise', label: { az: 'Səbəb 1', en: 'Reason 1' }, text: { az: 'Söz ehtiyatını genişləndirir.', en: 'It widens your vocabulary.' } },
        { role: 'premise', label: { az: 'Səbəb 2', en: 'Reason 2' }, text: { az: 'Fərqli baxışları anlamağa kömək edir.', en: 'It helps you understand other points of view.' } },
      ],
    },
    after: [
      {
        az: 'İkinci formada nə ilə razılaşmadığımızı dəqiq deyə bilərik. Məsələn, soruşa bilərik: hər cür oxu söz ehtiyatını genişləndirirmi? Fərqli baxışları anlamaq həqiqətən faydalı olmaq üçün kifayətdirmi? Arqument fikri yoxlanıla bilən edir.',
        en: 'In the second form we can say exactly what we disagree with. We might ask, for instance: does every kind of reading widen one’s vocabulary? Is understanding other views enough to make something useful? An argument makes a view open to checking.',
      },
      {
        az: 'Diqqət et: nəticə burada cümlənin əvvəlindədir, səbəblər isə “çünki”dən sonra gəlir. Sıra dəyişsə də (“Kitab söz ehtiyatını genişləndirir və…, deməli, faydalıdır”) arqument eyni qalır.',
        en: 'Notice that the conclusion comes first here and the reasons follow “because”. If the order changes (“Reading widens your vocabulary and…, so it is useful”), the argument stays the same.',
      },
    ],
  },

  real: {
    title: { az: 'Gündəlik nümunə: universitet kitabxanası', en: 'An everyday example: the university library' },
    setting: {
      az: 'Tələbə şurasının iclasında bir tələbə deyir: “İmtahan həftəsində tələbələrə daha çox oxumaq yeri lazımdır. Universitet kitabxanası isə sakit və nəzarət olunan yerdir. Ona görə də kitabxana imtahan həftəsində daha uzun müddət açıq qalmalıdır.”',
      en: 'At a student council meeting a student says: “During exam week students need more places to study. The university library is a quiet, supervised place. So the library should stay open longer during exam week.”',
    },
    parts: [
      {
        role: 'premise',
        label: { az: 'Müqəddimə 1', en: 'Premise 1' },
        text: { az: 'İmtahan həftəsində tələbələrə daha çox oxumaq yeri lazımdır.', en: 'During exam week students need more places to study.' },
      },
      {
        role: 'premise',
        label: { az: 'Müqəddimə 2', en: 'Premise 2' },
        text: { az: 'Universitet kitabxanası sakit və nəzarət olunan oxumaq yeridir.', en: 'The university library is a quiet, supervised place to study.' },
      },
      {
        role: 'conclusion',
        label: { az: 'Nəticə', en: 'Conclusion' },
        text: { az: 'Kitabxana imtahan həftəsində daha uzun müddət açıq qalmalıdır.', en: 'The library should stay open longer during exam week.' },
      },
    ],
    notes: [
      {
        az: '“Ona görə də” sözü nəticəni göstərir, amma onsuz da rolları tanıya bilərdik: tələbənin istədiyi şey kitabxananın açıq qalmasıdır, qalan iki cümlə bunun səbəbidir.',
        en: '“So” marks the conclusion, but we could find the roles without it: what the student wants is for the library to stay open; the other two sentences are the reasons.',
      },
      {
        az: 'Bu, uydurulmuş nümunədir və müqəddimələrin doğru olduğu burada yoxlanmayıb. Arqumenti tanımaq onun doğru olduğunu qəbul etmək demək deyil. Növbəti addım soruşmaqdır: tələbələrə həqiqətən daha çox yer lazımdırmı? Uzun saatlar üçün işçi və büdcə varmı? Bu suallar arqumentin keyfiyyəti haqqındadır — sonrakı dərslərdə onlara qayıdacağıq.',
        en: 'This is an invented example, and its premises have not been checked here. Recognising an argument is not the same as accepting it. The next step is to ask: do students really need more space? Are there staff and budget for longer hours? These are questions about the argument’s quality — later lessons return to them.',
      },
    ],
  },

  mistakes: [
    {
      title: { az: 'Güclü deyilmiş fikri arqument saymaq', en: 'Taking a forceful view for an argument' },
      body: {
        az: 'Əminlik, nida və ya “hamı bilir ki” ifadəsi səbəb deyil. Bunlar danışan haqqında məlumat verir, iddia haqqında yox.',
        en: 'Confidence, exclamation marks or “everyone knows” are not reasons. They tell you about the speaker, not about the claim.',
      },
      example: { az: '“Bu, şübhəsiz ki, ən yaxşı telefondur!” — hələ heç bir səbəb yoxdur.', en: '“This is without doubt the best phone!” — still no reason given.' },
    },
    {
      title: { az: '“Çünki” sözünü görən kimi arqument demək', en: 'Calling it an argument as soon as you see “because”' },
      body: {
        az: '“Çünki” izahda da işlənir. Soruş: bu cümlə nəyisə sübut edir, yoxsa artıq bilinən bir şeyin səbəbini deyir?',
        en: '“Because” is used in explanations too. Ask: is the sentence trying to prove something, or giving the cause of something already known?',
      },
      example: { az: '“Avtobus gecikdi, çünki yolda qəza olub.” — avtobusun gecikdiyini bilirik; bu, izahdır.', en: '“The bus was late because there was an accident.” — we know it was late; this is an explanation.' },
    },
    {
      title: { az: 'Arqumenti yalnız mübahisədə axtarmaq', en: 'Looking for arguments only in disputes' },
      body: {
        az: 'Arqument qərar verərkən, plan qurarkən, hətta təkbaşına düşünərkən də qurulur. Razılaşmamaq şərt deyil.',
        en: 'We build arguments when deciding, planning, even when thinking alone. Disagreement is not required.',
      },
      example: { az: '“Növbəti avtobus yarım saatdan sonradır, deməli, piyada getsəm daha tez çataram.”', en: '“The next bus is in half an hour, so I’ll get there sooner on foot.”' },
    },
    {
      title: { az: 'Nəticəni həmişə sonda axtarmaq', en: 'Expecting the conclusion at the end' },
      body: {
        az: 'Nəticə çox vaxt əvvəldə deyilir, sonra səbəblər gəlir. Rolu yoxla, yeri yox.',
        en: 'The conclusion is often stated first and the reasons follow. Check the role, not the position.',
      },
      example: { az: '“Bu gün gəzintiyə çıxmayaq: hava çox soyuqdur və uşaqlar yenicə sağalıb.”', en: '“Let’s not go for a walk today: it’s very cold and the children have only just recovered.”' },
    },
    {
      title: { az: 'Arqumenti doğru arqumentlə qarışdırmaq', en: 'Confusing an argument with a good argument' },
      body: {
        az: 'Quruluşu aydın olan arqumentin müqəddiməsi yanlış ola bilər. Arqument olmaq yalnız səbəb göstərmək deməkdir; səbəblərin keyfiyyəti ayrı sualdır (3-cü dərs).',
        en: 'An argument with a clear structure can still have a false premise. Being an argument only means giving reasons; their quality is a separate question (lesson 3).',
      },
      example: {
        az: '“Bütün quşlar uça bilir. Pinqvin quşdur. Deməli, pinqvin uça bilir.” — arqumentdir, amma birinci müqəddimə yanlışdır.',
        en: '“All birds can fly. A penguin is a bird. So a penguin can fly.” — an argument, but the first premise is false.',
      },
    },
    {
      title: { az: 'Yanında duran hər cümləni səbəb saymaq', en: 'Counting any nearby sentence as a reason' },
      body: {
        az: 'Səbəb nəticəni həqiqətən dəstəkləməlidir. Bəzən cümlə səbəb kimi təqdim olunur, amma nəticə ilə demək olar ki, əlaqəsi yoxdur.',
        en: 'A reason has to actually support the conclusion. Sometimes a sentence is presented as a reason but has almost nothing to do with the conclusion.',
      },
      example: { az: '“Bu restoran yaxşıdır, çünki adı fransızcadır.” — ad yeməyin keyfiyyəti haqqında demək olar ki, heç nə demir.', en: '“This restaurant is good, because its name is French.” — the name says almost nothing about the food.' },
    },
  ],

  check: {
    prompt: {
      az: 'Hər cümlə nədir: iddia, arqument, yoxsa izah? Seç — cavabın şərhi seçimdən sonra görünəcək.',
      en: 'What is each one: an assertion, an argument or an explanation? Choose — the reasoning behind the answer appears after your choice.',
    },
    labels: [
      { id: 'claim', text: { az: 'İddia', en: 'Assertion' } },
      { id: 'argument', text: { az: 'Arqument', en: 'Argument' } },
      { id: 'explanation', text: { az: 'İzah', en: 'Explanation' } },
    ],
    items: [
      {
        id: 'c1',
        text: { az: 'Bu yay çox isti keçəcək.', en: 'This summer will be very hot.' },
        answer: 'claim',
        why: { az: 'Proqnozdur, amma heç bir səbəb göstərilmir.', en: 'A forecast, but no reason is given.' },
      },
      {
        id: 'c2',
        text: { az: 'Telefonum söndü, çünki batareyası bitmişdi.', en: 'My phone switched off because the battery had run out.' },
        answer: 'explanation',
        why: {
          az: 'Telefonun söndüyünü artıq bilirik; cümlə bunu sübut etmir, səbəbini deyir.',
          en: 'We already know the phone switched off; the sentence does not prove it, it gives the cause.',
        },
      },
      {
        id: 'c3',
        text: {
          az: 'Kitabxana bu gün yəqin ki, bağlıdır: qapıda “Təmir gedir” yazılıb.',
          en: 'The library is probably closed today: there’s a “Closed for repairs” sign on the door.',
        },
        answer: 'argument',
        why: {
          az: 'Qapıdakı yazı kitabxananın bağlı olduğuna inanmaq üçün səbəb kimi göstərilir.',
          en: 'The sign is offered as a reason to believe the library is closed.',
        },
      },
      {
        id: 'c4',
        text: { az: 'Ana dilini yaxşı bilmək hər kəs üçün vacibdir.', en: 'Knowing your mother tongue well matters for everyone.' },
        answer: 'claim',
        why: {
          az: 'Güclü və bəlkə də doğru fikirdir, amma əsaslandırılmayıb.',
          en: 'A strong and perhaps true view, but no reason is offered.',
        },
      },
      {
        id: 'c5',
        text: { az: 'Çay soyudu, çünki stolda bir saat qaldı.', en: 'The tea went cold because it sat on the table for an hour.' },
        answer: 'explanation',
        why: {
          az: 'Çayın soyuduğu bəllidir; cümlə bunun niyə baş verdiyini göstərir.',
          en: 'That the tea went cold is known; the sentence shows why it happened.',
        },
      },
      {
        id: 'c6',
        text: {
          az: 'Bu yay çox isti keçəcək, çünki uzunmüddətli proqnozlar orta temperaturun normadan yüksək olacağını göstərir.',
          en: 'This summer will be very hot, because the long-range forecasts show temperatures above normal.',
        },
        answer: 'argument',
        why: {
          az: 'Proqnoza səbəb göstərilir. Səbəbin nə qədər güclü olması ayrı sualdır.',
          en: 'A reason is given for the forecast. How strong that reason is is a separate question.',
        },
      },
    ],
  },

  summary: [
    { az: 'İddia bir şeyin belə olduğunu deyir, amma səbəb göstərmir.', en: 'An assertion says something is so, but gives no reason.' },
    { az: 'Arqument nəticədən və onu dəstəkləyən müqəddimələrdən ibarətdir.', en: 'An argument is a conclusion plus the premises that support it.' },
    { az: 'Nəticəni yeri ilə yox, roluyla tanı: danışan nəyə inandırmaq istəyir?', en: 'Find the conclusion by its role, not its position: what does the speaker want you to accept?' },
    {
      az: 'İzah artıq qəbul olunanın səbəbini göstərir; arqument isə bir fikri qəbul etdirməyə çalışır.',
      en: 'An explanation gives the cause of something accepted; an argument tries to get a view accepted.',
    },
    { az: '“Çünki”, “deməli” kimi sözlər ipucudur, sübut deyil.', en: 'Words like “because” and “so” are clues, not proof.' },
    { az: 'Arqument olmaq yaxşı arqument olmaq demək deyil.', en: 'Being an argument is not the same as being a good argument.' },
  ],

  next: {
    az: 'Növbəti dərsdə arqumenti hissələrinə ayıracağıq: uzun mətndə əsas nəticəni tapmaq, müqəddimələri saymaq və arqumenti aydın, standart formada yazmaq.',
    en: 'In the next lesson we take arguments apart: finding the main conclusion in a longer text, counting the premises and writing the argument out in a clear, standard form.',
  },
}
