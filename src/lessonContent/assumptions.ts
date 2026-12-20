import type { Study } from './types'

/* Lesson 4 — Hidden premises (id: assumptions). Examples are illustrations made up for teaching unless marked. */

export const assumptions: Study = {
  overview: {
    az: 'Bu dərsdə arqumentin demədən güman etdiyi addımı tapmağı, onu açıq və ədalətli yazmağı və sonra doğru olub-olmadığını yoxlamağı öyrənəcəksən.',
    en: 'In this lesson you will learn to find the step an argument takes for granted, write it out openly and fairly, and then check whether it is true.',
  },

  intro: [
    {
      az: 'Gündəlik danışıqda hər şeyi demirik. “Hava buludludur, çətiri götür” deyəndə “buludlu hava yağış gətirə bilər” fikrini əlavə etmirik — dinləyən onu özü tamamlayır. Belə qısaldılmış arqumentlər normaldır; onlarsız danışmaq yorucu olardı. Ənənəvi olaraq belə arqumentə entimem deyilir.',
      en: 'In everyday talk we don’t say everything. “It’s cloudy, take an umbrella” leaves out “cloudy weather may bring rain” — the listener fills it in. Shortened arguments like this are normal; talking without them would be exhausting. Traditionally such an argument is called an enthymeme.',
    },
    {
      az: 'Problem odur ki, deyilməyən addım çox vaxt arqumentin ən zəif yeridir. O, aşkar göründüyü üçün deyilmir, amma açıq yazılanda yanlış və ya mübahisəli olduğu ortaya çıxa bilər. Mübahisələrin çoxu məhz bu gizli addım üzərindədir, tərəflər isə bunu görmədən nəticə haqqında danışırlar.',
      en: 'The trouble is that the unstated step is often an argument’s weakest point. It goes unsaid because it seems obvious, but written out it may turn out false or disputed. Many disagreements are really about this hidden step, while the two sides argue about the conclusion without noticing.',
    },
  ],

  idea: [
    {
      az: 'Gizli müqəddiməni tapmaq üçün soruşuruq: “Deyilən müqəddimələrdən nəticənin çıxması üçün daha nə doğru olmalıdır?” Çox vaxt bu, müqəddimə ilə nəticəni birləşdirən ümumi qaydadır — körpü müqəddiməsi. “Bu dərman təbiidir, deməli, təhlükəsizdir” arqumentində körpü: “Təbii olan hər şey təhlükəsizdir.”',
      en: 'To find a hidden premise we ask: “What else must be true for the conclusion to follow from the stated premises?” Often it is a general rule linking premise to conclusion — a bridge premise. In “This medicine is natural, so it is safe”, the bridge is: “Everything natural is safe.”',
    },
    {
      az: 'Gizli müqəddiməni yazarkən ədalətli olmaq lazımdır. Arqumentə ən zəif, gülünc fərziyyəni əlavə edib sonra onu təkzib etmək asandır, amma bu, danışana qarşı ədalətsizlikdir. Bunun əvəzinə arqumenti işlədən ən inandırıcı fərziyyəni axtarırıq. Bu yanaşmaya xeyirxah şərh prinsipi deyilir.',
      en: 'When writing a hidden premise we must be fair. It is easy to add the weakest, silliest assumption and then knock it down, but that is unfair to the speaker. Instead we look for the most plausible assumption that makes the argument work. This approach is called the principle of charity.',
    },
  ],

  concepts: [
    {
      term: { az: 'Gizli müqəddimə', en: 'Hidden premise' },
      def: {
        az: 'Arqumentin işləməsi üçün lazım olan, amma açıq deyilməyən müqəddimə.',
        en: 'A premise the argument needs in order to work, but does not state.',
      },
      body: [
        {
          az: 'Gizli müqəddimə arqumentin “ağlında” olan fikirdir. Onu əlavə edəndə arqument ya etibarlı olur, ya da xeyli güclənir. Əlavə etmədən arqument boşluq içində qalır.',
          en: 'A hidden premise is what the argument “has in mind”. Adding it makes the argument valid or much stronger. Without it the argument has a gap.',
        },
      ],
      example: {
        az: 'Fəlsəfi nümunə: “Seçimlərimizin səbəbi var, deməli, azad deyilik.” Gizli müqəddimə: “Səbəbi olan seçim azad ola bilməz.” Kompatibilistlər (məsələn, Hyum) məhz bunu rədd edir: onlara görə azad seçim səbəbsiz yox, məcburiyyətsiz seçimdir.',
        en: 'A philosophical example: “Our choices have causes, so we are not free.” Hidden premise: “A choice that has causes cannot be free.” Compatibilists (Hume, for example) reject exactly this: for them a free choice is one made without compulsion, not one without causes.',
      },
    },
    {
      term: { az: 'Körpü müqəddiməsi', en: 'Bridge premise' },
      def: { az: 'Deyilən müqəddiməni nəticəyə bağlayan ümumi qayda.', en: 'A general rule that connects the stated premise to the conclusion.' },
      body: [
        {
          az: 'Körpü çox vaxt “Əgər …, onda …” və ya “Bütün … …” şəklindədir. Onu tapmaq üçün müqəddimədəki əsas anlayışı (məsələn, “təbii”) nəticədəki anlayışa (“təhlükəsiz”) bağla.',
          en: 'A bridge often has the shape “If …, then …” or “All … are …”. To find it, link the key idea in the premise (say, “natural”) to the key idea in the conclusion (“safe”).',
        },
      ],
    },
    {
      term: { az: 'Xeyirxah şərh prinsipi', en: 'Principle of charity' },
      def: {
        az: 'Başqasının arqumentini onun ən güclü və ən ağlabatan formasında şərh etmək.',
        en: 'Interpreting someone else’s argument in its strongest, most reasonable form.',
      },
      body: [
        {
          az: 'Məsələn, “Təbii olan hər şey təhlükəsizdir” çox güclü və açıq-aşkar yanlışdır. Daha xeyirxah oxu: “Bu təbii vasitə uzun müddət geniş istifadə olunub və ciddi zərəri qeydə alınmayıb.” Bu, daha zəif, amma daha inandırıcı körpüdür — və yoxlanmağa dəyər.',
          en: 'For example, “Everything natural is safe” is far too strong and plainly false. A more charitable reading: “This natural remedy has been widely used for a long time with no serious harm recorded.” That is a weaker but more plausible bridge — and one worth checking.',
        },
      ],
    },
    {
      term: { az: 'Lazım olan və sadəcə mümkün olan', en: 'Needed versus merely possible' },
      def: {
        az: 'Lazım olan fərziyyə olmadan arqument dağılır; sadəcə mümkün olan isə nəticəni dəstəkləyə bilər, amma arqument ondan asılı deyil.',
        en: 'Without a needed assumption the argument collapses; a merely possible one may support the conclusion, but the argument doesn’t depend on it.',
      },
      body: [
        {
          az: 'Yoxlama — inkar testi: fərziyyəni inkar et. Arqument dağılırsa, o, həqiqətən lazım idi. Arqument yenə işləyirsə, o, sadəcə əlavə fikirdir. Səbəb haqqında arqumentlərdə ən çox gizlənən addım budur: “iki şey birlikdə dəyişirsə, biri digərinin səbəbidir.”',
          en: 'The test — negate it: deny the assumption. If the argument collapses, it was needed. If the argument still works, it is merely an extra thought. In arguments about causes the step most often hidden is: “if two things change together, one causes the other.”',
        },
      ],
    },
  ],

  compare: {
    title: { az: 'Deyilən və deyilməyən', en: 'Said and unsaid' },
    a: {
      label: { az: 'Deyilən', en: 'As said' },
      tone: 'bad',
      quote: { az: 'Bu dərman təbiidir, deməli, təhlükəsizdir.', en: 'This medicine is natural, so it is safe.' },
      note: { az: 'Qısa və inandırıcı səslənir, çünki körpü görünmür.', en: 'Short and convincing-sounding, because the bridge is invisible.' },
    },
    b: {
      label: { az: 'Açıq yazılmış', en: 'Written out' },
      tone: 'good',
      quote: { az: 'Eyni arqument, gizli addımı ilə:', en: 'The same argument, with its hidden step:' },
      note: { az: 'İndi zəif yer görünür: zəhərli göbələklər də təbiidir.', en: 'Now the weak point shows: poisonous mushrooms are natural too.' },
      parts: [
        { role: 'premise', label: { az: 'Müqəddimə', en: 'Premise' }, text: { az: 'Bu dərman təbiidir.', en: 'This medicine is natural.' } },
        { role: 'hidden', label: { az: 'Gizli müqəddimə', en: 'Hidden premise' }, text: { az: 'Təbii olan hər şey təhlükəsizdir.', en: 'Everything natural is safe.' } },
        { role: 'conclusion', label: { az: 'Nəticə', en: 'Conclusion' }, text: { az: 'Bu dərman təhlükəsizdir.', en: 'This medicine is safe.' } },
      ],
    },
    after: [
      {
        az: 'Açıq yazılan arqument etibarlıdır, amma gizli müqəddimə yanlışdır — deməli, sağlam deyil. Dərmanın təhlükəsiz olub-olmadığını bilmək üçün “təbii” sözü yox, sınaqlar və müşahidələr lazımdır.',
        en: 'Written out, the argument is valid, but the hidden premise is false — so it is not sound. To know whether the medicine is safe we need trials and observation, not the word “natural”.',
      },
    ],
  },

  real: {
    title: { az: 'Gündəlik nümunə: dolu restoran', en: 'An everyday example: the busy restaurant' },
    setting: {
      az: 'Dostun deyir: “Bu restoran həmişə doludur, deməli, yeməkləri yaxşıdır.”',
      en: 'A friend says: “This restaurant is always full, so the food must be good.”',
    },
    parts: [
      { role: 'premise', label: { az: 'Müqəddimə', en: 'Premise' }, text: { az: 'Restoran həmişə doludur.', en: 'The restaurant is always full.' } },
      {
        role: 'hidden',
        label: { az: 'Gizli müqəddimə', en: 'Hidden premise' },
        text: { az: 'Çox adamın seçdiyi restoranın yeməkləri adətən yaxşı olur.', en: 'A restaurant many people choose usually has good food.' },
      },
      { role: 'conclusion', label: { az: 'Nəticə', en: 'Conclusion' }, text: { az: 'Yeməkləri yəqin ki, yaxşıdır.', en: 'The food is probably good.' } },
    ],
    notes: [
      {
        az: 'Xeyirxah şərhlə “həmişə yaxşı olur” yox, “adətən yaxşı olur” yazdıq: dostun arqumentinə ən inandırıcı formasını verdik. Bu formada arqument nəticəni yalnız ehtimallı edir.',
        en: 'Reading charitably, we wrote “usually” rather than “always”: we gave the friend’s argument its most plausible form. In this form the argument makes the conclusion only probable.',
      },
      {
        az: 'İndi körpünü yoxlaya bilərik: restoran başqa səbəbdən də dolu ola bilərmi? Məsələn, ucuz olduğu, mərkəzdə yerləşdiyi və ya yaxınlıqda başqa yer olmadığı üçün. Bu suallar arqumenti rədd etmir, amma onun nə qədər güclü olduğunu göstərir. (Bu, uydurulmuş nümunədir.)',
        en: 'Now we can test the bridge: could the restaurant be full for another reason? Because it is cheap, central, or the only place nearby, for instance. These questions don’t refute the argument, but they show how strong it is. (This is an invented example.)',
      },
    ],
  },

  mistakes: [
    {
      title: { az: 'Ən zəif fərziyyəni əlavə etmək', en: 'Supplying the weakest assumption' },
      body: {
        az: 'Arqumentə gülünc körpü əlavə edib onu təkzib etmək ədalətsizdir. Ən inandırıcı körpünü axtar.',
        en: 'Adding a ridiculous bridge and then refuting it is unfair. Look for the most plausible bridge.',
      },
      example: {
        az: '“Dolu restoran” arqumentinə “Dolu olan hər yer mükəmməldir” yazmaq — saman adam qurmaqdır.',
        en: 'Giving the busy-restaurant argument the premise “Every full place is perfect” — that’s building a straw man.',
      },
    },
    {
      title: { az: 'Mümkün fikri lazım olan saymaq', en: 'Treating a possible assumption as needed' },
      body: { az: 'İnkar testini et: fərziyyə olmadan arqument yenə də işləyirsə, o, gizli müqəddimə deyil.', en: 'Do the negation test: if the argument still works without it, it isn’t a hidden premise.' },
      example: {
        az: '“Ayan dərsə gəlməyib, deməli, xəstədir.” — “Ayan dünən öskürürdü” arqumentə kömək edir, amma lazım deyil.',
        en: '“Ayan isn’t in class, so she must be ill.” — “Ayan was coughing yesterday” helps, but isn’t needed.',
      },
    },
    {
      title: { az: 'Nəticəni “gizli müqəddimə” kimi yazmaq', en: 'Writing the conclusion as the “hidden premise”' },
      body: {
        az: 'Gizli müqəddimə nəticəni təkrar etməməlidir. Əks halda arqument dairəvi olur — sübut etmək istədiyini qəbul edir.',
        en: 'A hidden premise must not restate the conclusion. Otherwise the argument is circular — it assumes what it wants to prove.',
      },
      example: { az: '“Bu dərman təhlükəsizdir, çünki təhlükəsizdir” — heç nə əlavə etmir.', en: '“This medicine is safe because it is safe” — adds nothing.' },
    },
    {
      title: { az: 'Birlikdə dəyişməni səbəb saymaq', en: 'Taking correlation for cause' },
      body: {
        az: 'İki şey birlikdə dəyişirsə, bu, birinin digərinə səbəb olduğunu göstərmir. Üçüncü bir amil hər ikisinə təsir edə bilər.',
        en: 'If two things change together, that doesn’t show one causes the other. A third factor may affect both.',
      },
      example: {
        az: '“Çox qəhvə içənlər daha uzun işləyir, deməli, qəhvə məhsuldarlığı artırır.” — bəlkə uzun işləyənlər yorulduğu üçün çox qəhvə içir.',
        en: '“People who drink more coffee work longer hours, so coffee boosts productivity.” — perhaps those who work long hours drink coffee because they are tired.',
      },
    },
    {
      title: { az: 'Gizli müqəddiməni tapıb yoxlamamaq', en: 'Finding the hidden premise and not checking it' },
      body: {
        az: 'Tapmaq yalnız yarı işdir. Sonra soruş: bu fikir doğrudurmu? Həmişə? Hansı halda yanlış olar?',
        en: 'Finding it is only half the job. Then ask: is it true? Always? In what case would it be false?',
      },
    },
    {
      title: { az: 'Hər arqumentdə gizli müqəddimə axtarmaq', en: 'Hunting for a hidden premise in every argument' },
      body: {
        az: 'Bəzi arqumentlər tamdır və artıq etibarlıdır. Onlara əlavə fərziyyə yazmaq lazım deyil.',
        en: 'Some arguments are complete and already valid. There is no need to add an assumption to them.',
      },
      example: { az: '“Bütün insanlar ölümlüdür. Sokrat insandır. Deməli, Sokrat ölümlüdür.”', en: '“All humans are mortal. Socrates is human. So Socrates is mortal.”' },
    },
  ],

  check: {
    prompt: {
      az: 'Arqument: “Ayan bu gün dərsə gəlməyib, deməli, xəstədir.” Hər fikir bu arqument üçün nədir?',
      en: 'Argument: “Ayan isn’t in class today, so she must be ill.” What is each statement for this argument?',
    },
    labels: [
      { id: 'needed', text: { az: 'Lazımdır', en: 'Needed' } },
      { id: 'possible', text: { az: 'Sadəcə kömək edir', en: 'Merely helps' } },
      { id: 'irrelevant', text: { az: 'Əlaqəsizdir', en: 'Irrelevant' } },
    ],
    items: [
      {
        id: 'h1',
        text: { az: 'Ayan dərsə yalnız xəstə olanda gəlmir.', en: 'Ayan only misses class when she is ill.' },
        answer: 'needed',
        why: {
          az: 'Bu körpüdür. İnkar et — “Ayan başqa səbəbdən də gəlməyə bilər” — və nəticə çıxmır.',
          en: 'This is the bridge. Deny it — “Ayan may miss class for other reasons” — and the conclusion no longer follows.',
        },
      },
      {
        id: 'h2',
        text: { az: 'Ayan dünən öskürürdü.', en: 'Ayan was coughing yesterday.' },
        answer: 'possible',
        why: { az: 'Nəticəni daha ehtimallı edir, amma arqument ondan asılı deyil.', en: 'It makes the conclusion more likely, but the argument doesn’t depend on it.' },
      },
      {
        id: 'h3',
        text: { az: 'Ayan riyaziyyatı sevir.', en: 'Ayan likes maths.' },
        answer: 'irrelevant',
        why: { az: 'Xəstəlik və ya dərsə gəlməmək haqqında heç nə demir.', en: 'Says nothing about illness or missing class.' },
      },
      {
        id: 'h4',
        text: { az: 'Dərsə gəlməməyin başqa səbəbi ola bilməz.', en: 'There can be no other reason for missing class.' },
        answer: 'needed',
        why: {
          az: 'Bu da körpüdür, sadəcə başqa sözlə. Açıq yazanda onun nə qədər güclü — və şübhəli — olduğu görünür.',
          en: 'This is the bridge too, in other words. Written out, you can see how strong — and doubtful — it is.',
        },
      },
      {
        id: 'h5',
        text: { az: 'Ayanın bacısı da xəstədir.', en: 'Ayan’s sister is ill too.' },
        answer: 'possible',
        why: { az: 'Xəstəliyin ehtimalını artıra bilər, amma arqument üçün lazım deyil.', en: 'It may raise the likelihood of illness, but the argument doesn’t need it.' },
      },
    ],
  },

  summary: [
    { az: 'Gündəlik arqumentlər çox vaxt bir addımı demir; ən zəif yer çox vaxt odur.', en: 'Everyday arguments often leave a step unsaid; that is often the weakest point.' },
    { az: 'Soruş: nəticənin çıxması üçün daha nə doğru olmalıdır?', en: 'Ask: what else must be true for the conclusion to follow?' },
    { az: 'Körpü müqəddiməsi deyilən səbəbi nəticəyə bağlayır.', en: 'A bridge premise connects the stated reason to the conclusion.' },
    { az: 'Xeyirxah ol: ən inandırıcı gizli müqəddiməni yaz.', en: 'Be charitable: write the most plausible hidden premise.' },
    { az: 'İnkar testi lazım olanı sadəcə mümkün olandan ayırır.', en: 'The negation test separates the needed from the merely possible.' },
    { az: 'Gizli müqəddiməni tapandan sonra onu yoxla.', en: 'Once you find a hidden premise, check it.' },
  ],

  next: {
    az: 'Gizli müqəddimələr çox vaxt ümumi qaydalardır: “bütün”, “həmişə”. Növbəti dərsdə belə ümumi iddiaları bir yaxşı nümunə ilə sınamağı öyrənəcəyik.',
    en: 'Hidden premises are often general rules: “all”, “always”. In the next lesson we learn to test such general claims with one good case.',
  },
}
