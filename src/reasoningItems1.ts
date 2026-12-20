import type { PracticeItem } from './reasoningData'

/*
 * Practice items for lessons 1–3 (argument, structure, validity).
 * Seven per lesson, in order of difficulty (see `levels` in reasoningData.ts).
 * Every option says why it is right or wrong; hints never name the answer.
 */

export const argumentItems: PracticeItem[] = [
  {
    id: 'a1',
    level: 1,
    kind: 'single',
    passage: { az: '“Ölüm cəzası yanlışdır.”', en: '“The death penalty is wrong.”' },
    question: { az: 'Bu nədir?', en: 'What is this?' },
    options: [
      {
        id: 'argument',
        text: { az: 'Arqument', en: 'An argument' },
        why: {
          az: 'Arqumentdə ən azı bir səbəb olmalıdır. Burada “çünki” və ya başqa dəstək yoxdur — yalnız mövqe var.',
          en: 'An argument needs at least one reason. There is no “because” or other support here — only a position.',
        },
      },
      {
        id: 'assertion',
        text: { az: 'İddia', en: 'An assertion' },
        why: { az: 'Mövqe bildirilir, səbəb göstərilmir.', en: 'A position is stated; no reason is given.' },
      },
      {
        id: 'explanation',
        text: { az: 'İzah', en: 'An explanation' },
        why: {
          az: 'İzah artıq qəbul olunmuş bir şeyin niyə baş verdiyini deyir. Burada heç nəyin səbəbi izah olunmur.',
          en: 'An explanation says why something already accepted happened. Nothing’s cause is being explained here.',
        },
      },
    ],
    answer: 'assertion',
    explain: {
      az: 'Heç bir səbəb göstərilmir — sadəcə mövqe bildirilir. Doğru və ya yanlış ola bilər, amma hələ arqument deyil.',
      en: 'No reason is given — a position is simply stated. It may be true or false, but it is not yet an argument.',
    },
    hint: {
      az: 'Cümlədə fikrin lehinə nəsə deyilirmi, yoxsa fikir sadəcə bildirilir?',
      en: 'Is anything said in favour of the view, or is the view simply stated?',
    },
    principle: {
      az: 'İddia mövqe bildirir; arqument mövqeyə səbəb göstərir.',
      en: 'An assertion states a position; an argument gives reasons for one.',
    },
  },
  {
    id: 'a2',
    level: 2,
    kind: 'single',
    passage: {
      az: '“Ölüm cəzası yanlışdır, çünki məhkəmələr səhv edir və edam olunmuş günahsızı geri qaytarmaq mümkün deyil.”',
      en: '“The death penalty is wrong, because courts make mistakes and an executed innocent person cannot be brought back.”',
    },
    question: { az: 'Bu nədir?', en: 'What is this?' },
    options: [
      {
        id: 'argument',
        text: { az: 'Arqument', en: 'An argument' },
        why: {
          az: 'Nəticə (“yanlışdır”) iki səbəbə söykənir: məhkəmə səhvləri və geri dönməzlik.',
          en: 'The conclusion (“it is wrong”) rests on two reasons: court errors and irreversibility.',
        },
      },
      {
        id: 'assertion',
        text: { az: 'İddia', en: 'An assertion' },
        why: {
          az: 'Mövqe burada tək deyil — “çünki”dən sonra iki səbəb gəlir.',
          en: 'The position does not stand alone here — two reasons follow the “because”.',
        },
      },
      {
        id: 'explanation',
        text: { az: 'İzah', en: 'An explanation' },
        why: {
          az: 'Cümlə ölüm cəzasının niyə mövcud olduğunu izah etmir; onun yanlış olduğuna inanmaq üçün səbəb verir.',
          en: 'The sentence does not explain why the death penalty exists; it gives reasons to believe it is wrong.',
        },
      },
    ],
    answer: 'argument',
    explain: {
      az: 'Nəticə (“yanlışdır”) iki səbəbə söykənir. İndi onları yoxlamaq olar: məsələn, səhvsiz məhkəmə olsaydı, arqument nə olardı?',
      en: 'The conclusion (“it is wrong”) rests on two reasons. Now they can be tested: for example, what would happen to the argument if courts never erred?',
    },
    hint: {
      az: '“Çünki”dən sonra gələn hissə nə edir: nəyisə izah edir, yoxsa bir fikrə inanmaq üçün səbəb verir?',
      en: 'What does the part after “because” do: explain something, or give a reason to believe a view?',
    },
    principle: {
      az: 'Eyni mövqe səbəblə birlikdə deyiləndə arqumentə çevrilir — və artıq yoxlana bilir.',
      en: 'The same position becomes an argument once reasons come with it — and then it can be tested.',
    },
  },
  {
    id: 'a3',
    level: 3,
    kind: 'single',
    passage: { az: '“Şüşə yerə düşdüyü üçün sındı.”', en: '“The glass broke because it fell.”' },
    question: { az: 'Bu nədir?', en: 'What is this?' },
    options: [
      {
        id: 'argument',
        text: { az: 'Arqument', en: 'An argument' },
        why: {
          az: 'Arqument mübahisəli bir fikrə inandırmaq istəyir. Şüşənin sındığı isə artıq məlumdur — onu sübut etməyə ehtiyac yoxdur.',
          en: 'An argument tries to persuade you of a disputed claim. That the glass broke is already known — it needs no proof.',
        },
      },
      {
        id: 'assertion',
        text: { az: 'İddia', en: 'An assertion' },
        why: {
          az: '“…düşdüyü üçün” hissəsi bir səbəb bildirir, ona görə də bu, çılpaq iddia deyil — sadəcə həmin səbəb inandırmaq üçün yox, izah etmək üçündür.',
          en: 'The “because it fell” part gives a cause, so this is not a bare assertion — the cause is there to explain, not to persuade.',
        },
      },
      {
        id: 'explanation',
        text: { az: 'İzah', en: 'An explanation' },
        why: {
          az: 'Məlum faktın (sınmanın) niyə baş verdiyini deyir.',
          en: 'It says why a known fact (the breaking) happened.',
        },
      },
    ],
    answer: 'explanation',
    explain: {
      az: 'Şüşənin sındığı mübahisəli deyil; cümlə bunun səbəbini izah edir. İzah “niyə baş verdi?”, arqument “niyə buna inanmalıyam?” sualına cavab verir. Kontekst önəmlidir: kimsə şüşənin sındığına şübhə etsəydi və biz “yerdə qırıqlar var, deməli, sınıb” desəydik, bu, arqument olardı.',
      en: 'That the glass broke is not in dispute; the sentence explains why. An explanation answers “why did it happen?”; an argument answers “why should I believe it?” Context matters: if someone doubted that the glass broke and we said “there are shards on the floor, so it broke”, that would be an argument.',
    },
    hint: {
      az: 'Soruş: cümlə “niyə baş verdi?” sualına cavab verir, yoxsa “niyə buna inanmalıyam?” sualına?',
      en: 'Ask: does the sentence answer “why did it happen?” or “why should I believe it?”',
    },
    principle: {
      az: 'İzah “niyə baş verdi?”, arqument “niyə buna inanmalıyam?” sualına cavab verir.',
      en: 'An explanation answers “why did it happen?”; an argument answers “why should I believe it?”',
    },
  },
  {
    id: 'a5',
    level: 4,
    kind: 'match',
    passage: {
      az: 'Şagird şurasının iclasında bir çıxış: “Məktəb səhər 8-də yox, 9-da başlamalıdır. Yeniyetmələrin bioloji yuxu saatı gec başlayır və erkən dərs onları yuxusuz qoyur. Dərsi gec başlayan bəzi məktəblərdə aparılan araşdırmalarda şagirdlərin daha çox yatdığı qeydə alınıb. Açığı, mən səhər tezdən durmağa nifrət edirəm.”',
      en: 'A speech at a student council meeting: “School should start at 9, not at 8. Teenagers’ body clocks run late, and early classes leave them short of sleep. Studies at some schools that moved to later starts recorded students sleeping more. Honestly, I hate getting up early.”',
    },
    question: { az: 'Hər cümlənin çıxışdakı rolunu seç.', en: 'Choose each sentence’s role in the speech.' },
    labels: [
      { id: 'conclusion', text: { az: 'Nəticə', en: 'Conclusion' } },
      { id: 'reason', text: { az: 'Səbəb', en: 'Reason' } },
      { id: 'evidence', text: { az: 'Səbəbi dəstəkləyən dəlil', en: 'Evidence for a reason' } },
      { id: 'none', text: { az: 'Dəstək vermir', en: 'Gives no support' } },
    ],
    rows: [
      {
        id: 'r1',
        text: { az: 'Məktəb səhər 8-də yox, 9-da başlamalıdır.', en: 'School should start at 9, not at 8.' },
        answer: 'conclusion',
        why: {
          az: 'Qalan cümlələr bu fikrin lehinə deyilir — çıxış məhz buna inandırmaq istəyir.',
          en: 'The other sentences are offered in its favour — this is what the speech wants you to accept.',
        },
      },
      {
        id: 'r2',
        text: {
          az: 'Yeniyetmələrin bioloji yuxu saatı gec başlayır və erkən dərs onları yuxusuz qoyur.',
          en: 'Teenagers’ body clocks run late, and early classes leave them short of sleep.',
        },
        answer: 'reason',
        why: {
          az: 'Nəticəni birbaşa dəstəkləyən ümumi səbəbdir.',
          en: 'A general reason that directly supports the conclusion.',
        },
      },
      {
        id: 'r3',
        text: {
          az: 'Dərsi gec başlayan bəzi məktəblərdə aparılan araşdırmalarda şagirdlərin daha çox yatdığı qeydə alınıb.',
          en: 'Studies at some schools that moved to later starts recorded students sleeping more.',
        },
        answer: 'evidence',
        why: {
          az: 'Konkret müşahidədir və səbəbi (“erkən dərs yuxusuz qoyur”) dəstəkləyir.',
          en: 'A specific observation that backs up the reason (“early classes leave them short of sleep”).',
        },
      },
      {
        id: 'r4',
        text: { az: 'Açığı, mən səhər tezdən durmağa nifrət edirəm.', en: 'Honestly, I hate getting up early.' },
        answer: 'none',
        why: {
          az: 'Danışanın hissidir. Səmimi ola bilər, amma məktəbin vaxtı üçün səbəb deyil — başqası tez durmağı sevə bilər.',
          en: 'The speaker’s feeling. It may be sincere, but it is no reason about school hours — someone else may love getting up early.',
        },
      },
    ],
    explain: {
      az: 'Hissələri ayırmaq arqumenti yoxlamağı asanlaşdırır: dəlil səbəbi gücləndirir, səbəb nəticəni dəstəkləyir, şəxsi hiss isə heç birini etmir. Səbəb ilə dəlil arasındakı sərhəd həmişə kəskin deyil — əsas sual cümlənin nəyi dəstəklədiyidir.',
      en: 'Separating the parts makes the argument easier to test: evidence strengthens a reason, a reason supports the conclusion, and a personal feeling does neither. The line between reason and evidence is not always sharp — the key question is what a sentence supports.',
    },
    hint: {
      az: 'Əvvəlcə çıxışın səni nəyə razı salmaq istədiyini tap, sonra hər cümləyə soruş: bu, ona necə kömək edir?',
      en: 'First find what the speech wants you to agree to, then ask of each sentence: how does this help?',
    },
    principle: {
      az: 'Dəlil səbəbi, səbəb nəticəni dəstəkləyir; hiss isə özlüyündə heç nəyi dəstəkləmir.',
      en: 'Evidence supports a reason, a reason supports the conclusion; a feeling on its own supports nothing.',
    },
  },
  {
    id: 'a6',
    level: 5,
    kind: 'single',
    passage: {
      az: '“Uşaqlar məktəbdə forma geyinməlidir. Bunu tam əminliklə, bütün ürəyimlə deyirəm və bu fikirdən heç vaxt dönməyəcəyəm!”',
      en: '“Children should wear uniforms at school. I say this with total certainty, with all my heart, and I will never change my mind!”',
    },
    question: { az: 'Bu çıxış haqqında hansı doğrudur?', en: 'Which is true of this statement?' },
    options: [
      {
        id: 'assertion',
        text: {
          az: 'İddiadır: güclü əminlik var, amma formanın lehinə heç bir səbəb yoxdur',
          en: 'An assertion: strong conviction, but no reason in favour of uniforms',
        },
        why: {
          az: 'Hər üç cümlə mövqeyi və danışanın əminliyini bildirir. Formanın nəyə yaxşı olduğu barədə heç nə deyilmir.',
          en: 'All three sentences state the position and the speaker’s certainty. Nothing is said about what uniforms are good for.',
        },
      },
      {
        id: 'argument-conf',
        text: { az: 'Arqumentdir: danışanın əminliyi nəticəni dəstəkləyir', en: 'An argument: the speaker’s certainty supports the conclusion' },
        why: {
          az: 'Əminlik danışan haqqında məlumatdır, forma haqqında yox. İnsan yanlış fikrə də tam əmin ola bilər.',
          en: 'Certainty is information about the speaker, not about uniforms. People can be completely sure of false things.',
        },
      },
      {
        id: 'explanation',
        text: { az: 'İzahdır: uşaqların niyə forma geyindiyini izah edir', en: 'An explanation: it explains why children wear uniforms' },
        why: {
          az: 'Heç nəyin səbəbi izah olunmur — nə formanın, nə də danışanın fikrinin.',
          en: 'Nothing’s cause is explained — neither the uniforms nor the speaker’s view.',
        },
      },
      {
        id: 'strong',
        text: { az: 'Yaxşı arqumentdir, çünki çox qətiyyətlə deyilib', en: 'A good argument, because it is said so firmly' },
        why: {
          az: 'Ton arqumentin keyfiyyətini dəyişmir. Səbəb yoxdursa, qətiyyət onu əvəz etmir.',
          en: 'Tone does not change an argument’s quality. If there is no reason, firmness does not replace it.',
        },
      },
    ],
    answer: 'assertion',
    explain: {
      az: 'Güclü ton və “heç vaxt dönməyəcəyəm” kimi ifadələr inandırıcı səslənə bilər, amma yoxlanacaq bir səbəb vermir. Soruşmağa dəyər: niyə? Məsələn, “forma ailələr arasındakı gəlir fərqini daha az görünən edir” desəydi, artıq müzakirə etmək mümkün olardı.',
      en: 'A forceful tone and phrases like “I will never change my mind” can sound persuasive, but they give no reason to test. It is worth asking: why? Had it said, for example, “uniforms make income differences between families less visible”, there would be something to discuss.',
    },
    hint: {
      az: 'Əminliyi bir kənara qoy. Cümlələrdə formanın özü haqqında nə qalır?',
      en: 'Set the certainty aside. What is left in these sentences about the uniforms themselves?',
    },
    principle: {
      az: 'Əminlik və güclü ton səbəb deyil: onlar danışan haqqındadır, iddia haqqında yox.',
      en: 'Certainty and a forceful tone are not reasons: they are about the speaker, not the claim.',
    },
  },
  {
    id: 'a7',
    level: 6,
    kind: 'multi',
    question: { az: 'Hansı mətnlərdə arqument var? Hamısını seç.', en: 'Which passages contain an argument? Select all that apply.' },
    options: [
      {
        id: 'late-past',
        text: { az: '“Qatar gecikdi, çünki yolda qəza olmuşdu.”', en: '“The train was late because there had been an accident on the line.”' },
        why: {
          az: 'İzahdır: gecikmə artıq məlum faktdır, cümlə onun səbəbini deyir.',
          en: 'An explanation: the delay is already a known fact; the sentence gives its cause.',
        },
      },
      {
        id: 'late-future',
        text: {
          az: '“Qatar gecikəcək: dispetçer yolda qəza olduğunu elan etdi.”',
          en: '“The train will be late: the dispatcher announced an accident on the line.”',
        },
        why: {
          az: 'Arqumentdir: “gecikəcək” hələ məlum deyil və elan ona inanmaq üçün səbəb kimi verilir.',
          en: 'An argument: “it will be late” is not yet known, and the announcement is given as a reason to believe it.',
        },
      },
      {
        id: 'lala',
        text: {
          az: '“Lalə bu gün dərsə gəlməyib. Yəqin xəstədir — dünən bütün günü öskürürdü.”',
          en: '“Lala hasn’t come to class today. She’s probably ill — she was coughing all day yesterday.”',
        },
        why: {
          az: 'Arqumentdir: öskürək “xəstədir” fikrinə səbəb kimi verilir. Güclü deyil (başqa səbəb də ola bilər), amma arqumentdir.',
          en: 'An argument: the cough is offered as a reason for “she is ill”. Not a strong one (there could be other reasons), but an argument.',
        },
      },
      {
        id: 'if',
        text: { az: '“Əgər sabah yağış yağsa, oyun ləğv olunacaq.”', en: '“If it rains tomorrow, the match will be cancelled.”' },
        why: {
          az: 'Şərt cümləsidir: nə yağışın yağacağını, nə də oyunun ləğv olunacağını təsdiqləyir. Arqumentin hissəsi ola bilər, amma tək başına arqument deyil.',
          en: 'A conditional: it asserts neither that it will rain nor that the match will be cancelled. It can be part of an argument, but on its own it is not one.',
        },
      },
      {
        id: 'everyone',
        text: { az: '“Hamı belə deyir, deməli, doğrudur.”', en: '“Everybody says so, so it must be true.”' },
        why: {
          az: 'Arqumentdir — zəif olsa da: “hamı deyir” nəticəyə səbəb kimi verilir. Bir fikrin populyar olması onu doğru etmir, amma arqument olmaq yaxşı arqument olmaq demək deyil.',
          en: 'An argument — a weak one: “everybody says so” is offered as a reason for the conclusion. Popularity does not make a view true, but being an argument is not the same as being a good one.',
        },
      },
      {
        id: 'film',
        text: { az: '“Bu film möhtəşəmdir! Mütləq bax!”', en: '“This film is amazing! You have to see it!”' },
        why: { az: 'Qiymət və tövsiyədir, səbəb yoxdur.', en: 'A verdict and a recommendation, with no reason given.' },
      },
    ],
    answers: ['late-future', 'lala', 'everyone'],
    explain: {
      az: 'Üç sual kömək edir: Hələ mübahisəli olan bir fikir varmı? Ona inanmaq üçün nəsə verilirmi? Yoxsa artıq məlum bir şeyin səbəbi izah olunur? Qatar nümunələri göstərir ki, eyni “səbəb” kontekstdən asılı olaraq həm izah, həm də arqument ola bilər.',
      en: 'Three questions help: Is there a claim that is still in doubt? Is something offered as a reason to believe it? Or is the cause of something already known being explained? The train examples show that the same “cause” can be an explanation or an argument depending on context.',
    },
    hint: {
      az: 'Hər mətndə soruş: burada kimisə hələ məlum olmayan bir şeyə inandırmaq cəhdi varmı?',
      en: 'Ask of each passage: is someone trying to get you to believe something not yet known?',
    },
    principle: {
      az: 'Arqumenti keyfiyyəti yox, quruluşu müəyyən edir: şübhəli fikir + ona verilən səbəb.',
      en: 'Structure, not quality, makes an argument: a claim in doubt plus a reason offered for it.',
    },
  },
  {
    id: 'a8',
    level: 7,
    kind: 'match',
    passage: {
      az: 'Binanın qonşular qrupunda bir mesaj: “Həyətdəki köhnə çinarı kəsmək lazım deyil. Bələdiyyənin mühəndisi keçən ay yoxlayıb və köklərin bina bünövrəsinə zərər vermədiyini yazıb. Yayda bütün həyətə kölgə salan yeganə ağac odur. Açığı, bu mübahisədən artıq yorulmuşam. Ağacı kəsmək istəyənlər, yəqin, təbiəti sevməyən adamlardır.”',
      en: 'A message in the building’s neighbours’ group: “There is no need to cut down the old plane tree in the courtyard. The council engineer inspected it last month and wrote that the roots are not damaging the building’s foundations. It is the only tree that shades the whole courtyard in summer. Honestly, I am tired of this argument. People who want it cut down probably just don’t love nature.”',
    },
    question: {
      az: 'Hər cümlənin rolunu seç: nəticə, səbəb, yoxsa heç nəyi dəstəkləmir?',
      en: 'Choose each sentence’s role: conclusion, reason, or no support at all?',
    },
    labels: [
      { id: 'conclusion', text: { az: 'Nəticə', en: 'Conclusion' } },
      { id: 'reason', text: { az: 'Səbəb', en: 'Reason' } },
      { id: 'none', text: { az: 'Dəstək vermir', en: 'Gives no support' } },
    ],
    rows: [
      {
        id: 'r1',
        text: { az: 'Həyətdəki köhnə çinarı kəsmək lazım deyil.', en: 'There is no need to cut down the old plane tree.' },
        answer: 'conclusion',
        why: { az: 'Mesajın müdafiə etdiyi əsas fikirdir.', en: 'The main claim the message defends.' },
      },
      {
        id: 'r2',
        text: {
          az: 'Mühəndis köklərin bünövrəyə zərər vermədiyini yazıb.',
          en: 'The engineer wrote that the roots are not damaging the foundations.',
        },
        answer: 'reason',
        why: {
          az: 'Ağacı kəsmək üçün ən güclü səbəbə (bünövrəyə zərər) birbaşa cavab verir.',
          en: 'It directly answers the strongest reason for cutting it down (damage to the foundations).',
        },
      },
      {
        id: 'r3',
        text: { az: 'Yayda həyətə kölgə salan yeganə ağac odur.', en: 'It is the only tree that shades the courtyard in summer.' },
        answer: 'reason',
        why: { az: 'Ağacı saxlamağın müsbət səbəbidir.', en: 'A positive reason to keep the tree.' },
      },
      {
        id: 'r4',
        text: { az: 'Açığı, bu mübahisədən artıq yorulmuşam.', en: 'Honestly, I am tired of this argument.' },
        answer: 'none',
        why: { az: 'Hissdir; ağacın taleyi haqqında heç nə demir.', en: 'A feeling; it says nothing about the tree.' },
      },
      {
        id: 'r5',
        text: {
          az: 'Ağacı kəsmək istəyənlər, yəqin, təbiəti sevməyən adamlardır.',
          en: 'People who want it cut down probably just don’t love nature.',
        },
        answer: 'none',
        why: {
          az: 'Qarşı tərəfin xarakteri haqqında fərziyyədir. Ağacın kəsilməli olub-olmadığına dəstək vermir — və mübahisəni korlayır.',
          en: 'A guess about the other side’s character. It gives no support on whether the tree should go — and it sours the discussion.',
        },
      },
    ],
    explain: {
      az: 'Real mesajlarda nəticə, səbəb və emosiya qarışıq gəlir. Səbəbləri ayıranda mübahisə aydınlaşır: ağacı kəsmək istəyən mühəndisin rəyinə və ya kölgənin dəyərinə cavab verməlidir, “yorulmuşam”a yox.',
      en: 'In real messages conclusion, reasons and emotion come mixed together. Pulling out the reasons clarifies the dispute: someone who wants the tree cut down has to answer the engineer’s report or the value of the shade — not “I am tired”.',
    },
    hint: {
      az: 'Əvvəlcə mesajın əsas fikrini tap. Sonra soruş: bu cümlə doğru olsa, o fikir daha inandırıcı olurmu?',
      en: 'First find the message’s main claim. Then ask: if this sentence is true, does that claim become more believable?',
    },
    principle: {
      az: 'Səbəb nəticəni daha inandırıcı edir; hiss və qarşı tərəf haqqında fərziyyə isə etmir.',
      en: 'A reason makes the conclusion more believable; a feeling or a guess about the other side does not.',
    },
  },
]

export const structureItems: PracticeItem[] = [
  {
    id: 's4',
    level: 1,
    kind: 'single',
    passage: {
      az: '“Yollar buz bağlayıb, ona görə də bu gün velosipedlə getmə.”',
      en: '“The roads are icy, so don’t cycle today.”',
    },
    question: { az: 'Nəticə hansıdır?', en: 'Which is the conclusion?' },
    options: [
      {
        id: 'c',
        text: { az: 'Bu gün velosipedlə getmə', en: 'Don’t cycle today' },
        why: {
          az: '“Ona görə də” bu hissəni göstərir: danışan səni buna razı salmaq istəyir.',
          en: '“So” marks this part: it is what the speaker wants you to accept.',
        },
      },
      {
        id: 'p',
        text: { az: 'Yollar buz bağlayıb', en: 'The roads are icy' },
        why: {
          az: 'Bu, səbəbdir — niyə velosiped sürməməli olduğunu göstərir.',
          en: 'This is the reason — it shows why you should not cycle.',
        },
      },
      {
        id: 'none',
        text: { az: 'Burada nəticə yoxdur', en: 'There is no conclusion here' },
        why: {
          az: 'Var: tövsiyə (“getmə”) səbəbə (“buz bağlayıb”) əsaslanır. Nəticə tövsiyə şəklində də ola bilər.',
          en: 'There is: the advice (“don’t cycle”) rests on the reason (“icy”). A conclusion can take the form of advice.',
        },
      },
    ],
    answer: 'c',
    explain: {
      az: 'Bir müqəddimə, bir nəticə. Nəticə həmişə xəbər cümləsi olmur — tövsiyə və ya qərar da ola bilər (“velosipedlə getməməlisən”).',
      en: 'One premise, one conclusion. A conclusion is not always a statement of fact — it can be advice or a decision (“you should not cycle”).',
    },
    hint: { az: 'Danışan səndən nə istəyir?', en: 'What does the speaker want from you?' },
    principle: {
      az: 'Nəticə arqumentin səni razı salmaq istədiyi fikirdir; “ona görə də” çox vaxt onu göstərir.',
      en: 'The conclusion is what the argument wants you to accept; “so” often marks it.',
    },
  },
  {
    id: 's2',
    level: 2,
    kind: 'single',
    passage: {
      az: '“Bütün insanlar ölümlüdür. Sokrat insandır. Deməli, Sokrat ölümlüdür.”',
      en: '“All humans are mortal. Socrates is human. Therefore, Socrates is mortal.”',
    },
    question: { az: 'Burada neçə müqəddimə var?', en: 'How many premises are there?' },
    options: [
      {
        id: '1',
        text: { az: 'Bir', en: 'One' },
        why: {
          az: 'İki ayrı fikir dəstək verir: hamının ölümlü olması və Sokratın insan olması. Biri olmasa, nəticə çıxmır.',
          en: 'Two separate claims give support: that all humans are mortal and that Socrates is human. Without either, the conclusion does not follow.',
        },
      },
      {
        id: '2',
        text: { az: 'İki', en: 'Two' },
        why: {
          az: 'Hər ikisi lazımdır; “deməli”dən sonrakı isə nəticədir.',
          en: 'Both are needed; what follows “therefore” is the conclusion.',
        },
      },
      {
        id: '3',
        text: { az: 'Üç', en: 'Three' },
        why: {
          az: '“Deməli”dən sonra gələn cümlə müqəddimə deyil, nəticədir.',
          en: 'The sentence after “therefore” is not a premise but the conclusion.',
        },
      },
    ],
    answer: '2',
    explain: {
      az: 'İki müqəddimə (“bütün insanlar ölümlüdür”, “Sokrat insandır”) və bir nəticə (“deməli…”). Bu, məntiq kitablarının klassik nümunəsidir — Aristotelin sillogizm nəzəriyyəsinin tipik forması.',
      en: 'Two premises (“all humans are mortal”, “Socrates is human”) and one conclusion (“therefore…”). This is the textbook example — a typical form from Aristotle’s theory of the syllogism.',
    },
    hint: { az: 'Əvvəlcə nəticəni tap; qalan cümlələri say.', en: 'Find the conclusion first; then count the rest.' },
    principle: {
      az: 'Müqəddimələri saymaq üçün əvvəl nəticəni ayır.',
      en: 'To count premises, set the conclusion aside first.',
    },
  },
  {
    id: 's1',
    level: 3,
    kind: 'single',
    passage: {
      az: '“Ölüm bizim üçün heç nədir: yaxşı və pis hissdədir, ölüm isə hissin yoxluğudur.”',
      en: '“Death is nothing to us: good and bad lie in sensation, and death is the absence of sensation.”',
    },
    question: { az: 'Nəticə hansıdır?', en: 'Which is the conclusion?' },
    options: [
      {
        id: 'c',
        text: { az: 'Ölüm bizim üçün heç nədir', en: 'Death is nothing to us' },
        why: {
          az: 'Qalan iki cümlə bunu dəstəkləyir; iki nöqtə (:) ardınca səbəblərin gəldiyini göstərir.',
          en: 'The other two sentences support it; the colon signals that reasons follow.',
        },
      },
      {
        id: 'p1',
        text: { az: 'Yaxşı və pis hissdədir', en: 'Good and bad lie in sensation' },
        why: {
          az: 'Bu, səbəblərdən biridir — “ölüm heç nədir” fikrini dəstəkləmək üçün deyilir.',
          en: 'This is one of the reasons — it is offered to support “death is nothing”.',
        },
      },
      {
        id: 'p2',
        text: { az: 'Ölüm hissin yoxluğudur', en: 'Death is the absence of sensation' },
        why: {
          az: 'Bu da səbəbdir. Nəticə cümlənin əvvəlindədir.',
          en: 'This is a reason too. The conclusion comes at the start.',
        },
      },
    ],
    answer: 'c',
    explain: {
      az: 'Qalan iki cümlə səbəbdir: onlar “ölüm bizim üçün heç nədir” fikrini dəstəkləmək üçün deyilir. Epikürün (“Menekeyə məktub”) məqsədi ölüm qorxusunu azaltmaq idi.',
      en: 'The other two sentences are reasons: they are offered to support “death is nothing to us”. Epicurus’ aim (Letter to Menoeceus) was to ease the fear of death.',
    },
    hint: {
      az: 'Nəticənin sonda olması vacib deyil. Hansı cümlə digər ikisinin köməyinə ehtiyac duyur?',
      en: 'The conclusion need not come last. Which sentence needs the other two to back it up?',
    },
    principle: {
      az: 'Nəticə cümlənin əvvəlində də gələ bilər; yeri yox, rolu vacibdir.',
      en: 'A conclusion can come first; its role matters, not its position.',
    },
  },
  {
    id: 's3',
    level: 4,
    kind: 'single',
    passage: {
      az: '“İctimai nəqliyyat pulsuz olsa, yollar boşalar. Buna görə də şəhər onu pulsuz etməlidir — axı tıxac hər il sakinlərin milyonlarla saatını alır.”',
      en: '“If public transport were free, the roads would empty. So the city should make it free — after all, traffic jams take millions of hours from residents every year.”',
    },
    question: { az: 'Nəticə hansıdır?', en: 'Which is the conclusion?' },
    options: [
      {
        id: 'p1',
        text: { az: 'Pulsuz olsa, yollar boşalar', en: 'If it were free, the roads would empty' },
        why: {
          az: 'Bu, müqəddimədir və şübhəli ola bilər — amma arqument onu sübut etməyə yox, ondan istifadə etməyə çalışır.',
          en: 'This is a premise, and a doubtful one — but the argument uses it rather than trying to prove it.',
        },
      },
      {
        id: 'c',
        text: { az: 'Şəhər onu pulsuz etməlidir', en: 'The city should make it free' },
        why: {
          az: '“Buna görə də” onu göstərir; “axı” isə ardınca müqəddimə gəldiyini.',
          en: '“So” marks it; “after all” marks the premise that follows.',
        },
      },
      {
        id: 'p2',
        text: { az: 'Tıxac milyonlarla saat alır', en: 'Traffic jams take millions of hours' },
        why: {
          az: '“Axı” ilə başlayır — bu, səbəb göstəricisidir.',
          en: 'It begins with “after all” — a reason indicator.',
        },
      },
    ],
    answer: 'c',
    explain: {
      az: 'Nəticə ortadadır: “buna görə də” onu göstərir, “axı” isə ardınca gələn müqəddiməni. Birinci cümlə də müqəddimədir — və yoxlanmalıdır: pulsuz nəqliyyat yolları həqiqətən boşaldarmı?',
      en: 'The conclusion sits in the middle: “so” marks it, and “after all” marks the premise that follows. The first sentence is a premise too — and it needs checking: would free transport really empty the roads?',
    },
    hint: {
      az: 'Göstərici sözlərə bax: hansı “deməli” mənasındadır, hansı “çünki” mənasında?',
      en: 'Look at the indicator words: which means “therefore”, which means “because”?',
    },
    principle: {
      az: '“Buna görə də” nəticəni, “axı/çünki” müqəddiməni göstərir — nəticə ortada da ola bilər.',
      en: '“So” marks a conclusion, “after all/because” a premise — the conclusion can sit in the middle.',
    },
  },
  {
    id: 's5',
    level: 5,
    kind: 'single',
    passage: {
      az: '“Tədbiri təxirə salmalıyıq. Natiqlərin yarısı gələ bilmir, zal da hələ hazır deyil. Odur ki, kimsə yeni tarix təklif etsə, yaxşı olar.”',
      en: '“We should postpone the event. Half the speakers can’t come, and the hall isn’t ready yet. So it would be good if someone suggested a new date.”',
    },
    question: {
      az: 'Arqumentin əsas nəticəsi hansıdır?',
      en: 'What is the argument’s main conclusion?',
    },
    options: [
      {
        id: 'first',
        text: { az: 'Tədbiri təxirə salmalıyıq', en: 'We should postpone the event' },
        why: {
          az: 'İki səbəb (natiqlər, zal) məhz bunu dəstəkləyir.',
          en: 'The two reasons (the speakers, the hall) support exactly this.',
        },
      },
      {
        id: 'last',
        text: { az: 'Kimsə yeni tarix təklif etsə, yaxşı olar', en: 'It would be good if someone suggested a new date' },
        why: {
          az: '“Odur ki” ilə başlasa da, səbəblər bunu dəstəkləmir: natiqlərin gəlməməsi tədbirin təxirə salınmalı olduğunu göstərir, yeni tarix təklifinin yaxşı olduğunu yox. Bu, qərardan sonra gələn praktik addımdır (onu əsas nəticəyə söykənən əlavə addım kimi də oxumaq olar).',
          en: 'Although it starts with “so”, the reasons do not support it: absent speakers show the event should be postponed, not that suggesting a date would be good. It is a practical next step after the decision (it can also be read as a further step resting on the main conclusion).',
        },
      },
      {
        id: 'reason',
        text: { az: 'Natiqlərin yarısı gələ bilmir', en: 'Half the speakers can’t come' },
        why: { az: 'Bu, səbəbdir — nəticəni dəstəkləyir.', en: 'This is a reason — it supports the conclusion.' },
      },
    ],
    answer: 'first',
    explain: {
      az: 'Göstərici sözlər kömək edir, amma zəmanət vermir: “odur ki” burada səbəblərin dəstəklədiyi fikri yox, növbəti praktik addımı açır. Həmişə soruş: səbəblər birbaşa hansı fikri dəstəkləyir?',
      en: 'Indicator words help but guarantee nothing: here “so” introduces a practical next step, not the claim the reasons support. Always ask: which claim do the reasons directly support?',
    },
    hint: {
      az: 'Göstərici sözü bir anlığa unut. İki səbəbin hər biri hansı fikri daha inandırıcı edir?',
      en: 'Forget the indicator word for a moment. Which claim does each of the two reasons make more believable?',
    },
    principle: {
      az: 'Göstərici söz ipucudur, sübut deyil: nəticəni səbəblərin dəstəklədiyi fikir müəyyən edir.',
      en: 'An indicator word is a clue, not proof: the conclusion is whatever the reasons support.',
    },
  },
  {
    id: 's6',
    level: 6,
    kind: 'match',
    passage: {
      az: '“Kitabxana bazar günləri bağlıdır. Bu gün bazar günüdür. Deməli, kitabxana bu gün bağlıdır, buna görə də hesabatı evdə yazmalıyam.”',
      en: '“The library is closed on Sundays. Today is Sunday. So the library is closed today, and therefore I have to write the report at home.”',
    },
    question: { az: 'Hər hissənin rolunu seç.', en: 'Choose the role of each part.' },
    labels: [
      { id: 'premise', text: { az: 'Müqəddimə', en: 'Premise' } },
      { id: 'inter', text: { az: 'Ara nəticə', en: 'Intermediate conclusion' } },
      { id: 'main', text: { az: 'Əsas nəticə', en: 'Main conclusion' } },
    ],
    rows: [
      {
        id: 'r1',
        text: { az: 'Kitabxana bazar günləri bağlıdır', en: 'The library is closed on Sundays' },
        answer: 'premise',
        why: { az: 'Ümumi faktdır; heç nədən çıxarılmır.', en: 'A general fact; it is not inferred from anything.' },
      },
      {
        id: 'r2',
        text: { az: 'Bu gün bazar günüdür', en: 'Today is Sunday' },
        answer: 'premise',
        why: { az: 'Faktdır; birinci müqəddimə ilə birlikdə işləyir.', en: 'A fact; it works together with the first premise.' },
      },
      {
        id: 'r3',
        text: { az: 'Kitabxana bu gün bağlıdır', en: 'The library is closed today' },
        answer: 'inter',
        why: {
          az: 'İlk ikisindən çıxır, amma son deyil: növbəti addımın müqəddiməsinə çevrilir.',
          en: 'It follows from the first two, but it is not the end: it becomes the premise of the next step.',
        },
      },
      {
        id: 'r4',
        text: { az: 'Hesabatı evdə yazmalıyam', en: 'I have to write the report at home' },
        answer: 'main',
        why: {
          az: 'Danışanın sonda gəldiyi qərardır; ara nəticəyə söykənir.',
          en: 'The decision the speaker finally reaches; it rests on the intermediate conclusion.',
        },
      },
    ],
    explain: {
      az: 'Bu arqumentdə iki addım var: (1)+(2) → (3), sonra (3) → (4). İkinci addım gizli bir müqəddimə də istəyir — “kitabxana və ev yeganə seçimlərdir”. Bunu 4-cü dərsdə görəcəksən.',
      en: 'This argument has two steps: (1)+(2) → (3), then (3) → (4). The second step also needs a hidden premise — “the library and home are the only options”. You will meet this in lesson 4.',
    },
    hint: {
      az: 'Hansı fikir həm nədənsə çıxır, həm də başqa bir şeyə səbəb olur?',
      en: 'Which claim both follows from something and serves as a reason for something else?',
    },
    principle: {
      az: 'Ara nəticə həm əvvəlki addımın nəticəsi, həm də növbəti addımın müqəddiməsidir.',
      en: 'An intermediate conclusion is both the conclusion of one step and the premise of the next.',
    },
  },
  {
    id: 's7',
    level: 7,
    kind: 'match',
    passage: {
      az: 'Şəhər şurasında bir çıxış: “(A) Bu məsələ çoxdan gündəmdədir. (B) Şəhər mərkəzə maşın girişini məhdudlaşdırmalıdır. (C) Axı mərkəzdə havanın çirklənməsi normadan yuxarıdır, (D) çirkli hava isə xəstəlikləri artırır. (E) Deməli, mərkəzin havası sakinlərin sağlamlığına zərər verir.”',
      en: 'A speech at the city council: “(A) This issue has been on the agenda for a long time. (B) The city should restrict cars from entering the centre. (C) After all, air pollution in the centre is above the safe limit, (D) and polluted air increases illness. (E) So the centre’s air is harming residents’ health.”',
    },
    question: {
      az: 'Arqumenti yenidən qur: hər hissənin rolunu seç.',
      en: 'Reconstruct the argument: choose the role of each part.',
    },
    labels: [
      { id: 'premise', text: { az: 'Müqəddimə', en: 'Premise' } },
      { id: 'inter', text: { az: 'Ara nəticə', en: 'Intermediate conclusion' } },
      { id: 'main', text: { az: 'Əsas nəticə', en: 'Main conclusion' } },
      { id: 'none', text: { az: 'Arqumentin hissəsi deyil', en: 'Not part of the argument' } },
    ],
    rows: [
      {
        id: 'A',
        text: { az: '(A) Məsələ çoxdan gündəmdədir', en: '(A) The issue has long been on the agenda' },
        answer: 'none',
        why: { az: 'Fon məlumatıdır: nəticəni dəstəkləmir.', en: 'Background: it supports nothing.' },
      },
      {
        id: 'B',
        text: { az: '(B) Şəhər maşın girişini məhdudlaşdırmalıdır', en: '(B) The city should restrict cars' },
        answer: 'main',
        why: {
          az: 'Ortada gəlsə də, bütün çıxışın müdafiə etdiyi fikirdir — şura buna səs verməlidir.',
          en: 'Although it comes in the middle, it is what the whole speech defends — what the council should vote for.',
        },
      },
      {
        id: 'C',
        text: { az: '(C) Çirklənmə normadan yuxarıdır', en: '(C) Pollution is above the safe limit' },
        answer: 'premise',
        why: { az: '“Axı” müqəddiməni göstərir; çirklənmə barədə faktdır.', en: '“After all” marks a premise; a fact about pollution.' },
      },
      {
        id: 'D',
        text: { az: '(D) Çirkli hava xəstəlikləri artırır', en: '(D) Polluted air increases illness' },
        answer: 'premise',
        why: { az: 'C ilə birlikdə E-ni dəstəkləyir.', en: 'Together with C, it supports E.' },
      },
      {
        id: 'E',
        text: { az: '(E) Mərkəzin havası sağlamlığa zərər verir', en: '(E) The centre’s air harms health' },
        answer: 'inter',
        why: {
          az: '“Deməli” onu nəticə kimi göstərir, amma son deyil: o, B üçün səbəbdir. Burada “deməli” əsas nəticəni yox, ara addımı göstərir.',
          en: '“So” marks it as a conclusion, but it is not the last step: it is a reason for B. Here “so” marks an intermediate step, not the main conclusion.',
        },
      },
    ],
    explain: {
      az: 'Quruluş: C + D → E → B. Əsas nəticə “deməli” ilə deyil, ortada gəlir; “deməli” isə ara addımı göstərir. Tam yazanda zəif yer də görünür: E-dən B-yə keçmək üçün “çirklənmənin əsas səbəbi maşınlardır” müqəddiməsi lazımdır, çıxışda isə bu deyilmir.',
      en: 'The structure: C + D → E → B. The main conclusion comes in the middle, not after “so”; “so” marks the intermediate step. Written out, the weak spot shows too: getting from E to B needs the premise “cars are the main cause of the pollution”, which the speech never states.',
    },
    hint: {
      az: 'Çıxışın ən sonda nəyə nail olmaq istədiyini soruş: şura nəyə səs verməlidir?',
      en: 'Ask what the speech ultimately wants: what should the council vote for?',
    },
    principle: {
      az: 'Yenidən qurmaq: fonu at, əsas nəticəni tap, sonra hər addımı “bu, nəyə səbəbdir?” sualı ilə bağla.',
      en: 'To reconstruct: drop the background, find the main conclusion, then link each step by asking “what is this a reason for?”',
    },
  },
]

export const validityItems: PracticeItem[] = [
  {
    id: 'v6',
    level: 1,
    kind: 'single',
    passage: {
      az: '“Bütün metallar elektrik keçirir. Mis metaldır. Deməli, mis elektrik keçirir.”',
      en: '“All metals conduct electricity. Copper is a metal. Therefore, copper conducts electricity.”',
    },
    question: { az: 'Bu arqument haqqında hansı doğrudur?', en: 'Which is true of this argument?' },
    options: [
      {
        id: 'sound',
        text: { az: 'Etibarlı və sağlamdır', en: 'Valid and sound' },
        why: {
          az: 'Forma etibarlıdır və hər iki müqəddimə doğrudur — deməli, nəticə də doğrudur.',
          en: 'The form is valid and both premises are true — so the conclusion is true too.',
        },
      },
      {
        id: 'valid-unsound',
        text: { az: 'Etibarlıdır, amma sağlam deyil', en: 'Valid, but not sound' },
        why: {
          az: 'Sağlam olmaması üçün bir müqəddimə yanlış olmalı idi; burada ikisi də doğrudur.',
          en: 'For it to be unsound, a premise would have to be false; here both are true.',
        },
      },
      {
        id: 'invalid',
        text: { az: 'Etibarsızdır', en: 'Invalid' },
        why: {
          az: 'Müqəddimələr doğru olsa, nəticə mütləq doğru olar — bu, etibarlılığın tərifidir.',
          en: 'If the premises are true, the conclusion must be true — that is the definition of validity.',
        },
      },
    ],
    answer: 'sound',
    explain: {
      az: 'Bu, ən yaxşı haldır: forma nəticəni təmin edir, müqəddimələr də həqiqətən doğrudur. Yalnız belə — sağlam — arqument nəticənin doğru olduğunu göstərir.',
      en: 'This is the best case: the form guarantees the conclusion, and the premises really are true. Only such a sound argument shows its conclusion is true.',
    },
    hint: {
      az: 'İki ayrı sual ver: forma düzdürmü? Müqəddimələr həqiqətən doğrudurmu?',
      en: 'Ask two separate questions: is the form right? Are the premises actually true?',
    },
    principle: {
      az: 'Sağlam arqument = etibarlı forma + doğru müqəddimələr.',
      en: 'Sound argument = valid form + true premises.',
    },
  },
  {
    id: 'v1',
    level: 2,
    kind: 'single',
    passage: {
      az: '“Bütün pişiklər uça bilir. Tom pişikdir. Deməli, Tom uça bilir.”',
      en: '“All cats can fly. Tom is a cat. Therefore, Tom can fly.”',
    },
    question: { az: 'Bu arqument haqqında hansı doğrudur?', en: 'Which is true of this argument?' },
    options: [
      {
        id: 'valid-unsound',
        text: { az: 'Etibarlıdır, amma sağlam deyil', en: 'Valid, but not sound' },
        why: {
          az: 'Forma nəticəni təmin edir; yalnız birinci müqəddimə yanlışdır.',
          en: 'The form guarantees the conclusion; only the first premise is false.',
        },
      },
      {
        id: 'invalid',
        text: { az: 'Etibarsızdır', en: 'Invalid' },
        why: {
          az: 'Etibarlılıq müqəddimələrin doğruluğuna yox, formaya baxır. Müqəddimələr doğru olsaydı, nəticə mütləq doğru olardı.',
          en: 'Validity looks at form, not at whether the premises are true. If the premises were true, the conclusion would have to be.',
        },
      },
      {
        id: 'sound',
        text: { az: 'Sağlamdır', en: 'Sound' },
        why: {
          az: 'Sağlam arqumentin bütün müqəddimələri doğru olmalıdır; pişiklər isə uçmur.',
          en: 'A sound argument needs all its premises true; cats do not fly.',
        },
      },
    ],
    answer: 'valid-unsound',
    explain: {
      az: 'Müqəddimələr doğru olsaydı, nəticə də doğru olardı — deməli, etibarlıdır. Amma birinci müqəddimə yanlışdır, ona görə də sağlam deyil.',
      en: 'If the premises were true, the conclusion would be true — so it is valid. But the first premise is false, so it is not sound.',
    },
    hint: {
      az: 'Bir anlığa pişiklərin həqiqətən uçduğunu təsəvvür et. Onda Tom haqqında nəticə mütləq doğru olardımı?',
      en: 'Imagine for a moment that cats really could fly. Would the conclusion about Tom then have to be true?',
    },
    principle: {
      az: 'Yanlış müqəddimə arqumenti etibarsız etmir — onu sağlamlıqdan məhrum edir.',
      en: 'A false premise does not make an argument invalid — it makes it unsound.',
    },
  },
  {
    id: 'v4',
    level: 3,
    kind: 'single',
    passage: {
      az: '“Bəzi heyvanlar uçur. Qartal heyvandır. Deməli, qartal uçur.”',
      en: '“Some animals fly. The eagle is an animal. Therefore, the eagle flies.”',
    },
    question: { az: 'Etibarlıdırmı?', en: 'Is it valid?' },
    options: [
      {
        id: 'valid',
        text: { az: 'Etibarlıdır', en: 'Valid' },
        why: {
          az: 'Bütün cümlələrin doğru olması etibarlılıq demək deyil. Eyni forma pinqvinlə yanlış nəticə verir.',
          en: 'Every sentence being true does not make it valid. The same form with the penguin gives a false conclusion.',
        },
      },
      {
        id: 'invalid',
        text: { az: 'Etibarsızdır', en: 'Invalid' },
        why: {
          az: '“Bəzi heyvanlar uçur” qartalın onlardan biri olduğunu təmin etmir.',
          en: '“Some animals fly” does not guarantee that the eagle is one of them.',
        },
      },
    ],
    answer: 'invalid',
    explain: {
      az: 'Hər cümlə doğrudur, amma arqument etibarsızdır: “bəzi heyvanların” uçması qartalın uçmasını təmin etmir. Pinqvinlə eyni forma yanlış nəticə verir. Nəticənin doğru olması formanın düz olduğunu göstərmir.',
      en: 'Every sentence is true, but the argument is invalid: “some animals” flying does not guarantee that the eagle does. The same form with the penguin gives a false conclusion. A true conclusion does not show the form is right.',
    },
    hint: {
      az: 'Eyni formada “qartal” əvəzinə başqa heyvan qoy. Nəticə yenə də həmişə doğru olurmu?',
      en: 'Keep the form but put another animal in place of “eagle”. Is the conclusion still always true?',
    },
    principle: {
      az: 'Doğru nəticə etibarlılığı sübut etmir: eyni forma yanlış nəticəyə də apara bilirsə, arqument etibarsızdır.',
      en: 'A true conclusion does not prove validity: if the same form can lead to a false conclusion, the argument is invalid.',
    },
  },
  {
    id: 'v2',
    level: 4,
    kind: 'single',
    passage: {
      az: '“Yağış yağırsa, küçə yaş olur. Küçə yaşdır. Deməli, yağış yağıb.”',
      en: '“If it rains, the street gets wet. The street is wet. Therefore, it has rained.”',
    },
    question: { az: 'Etibarlıdırmı?', en: 'Is it valid?' },
    options: [
      {
        id: 'valid',
        text: { az: 'Etibarlıdır', en: 'Valid' },
        why: {
          az: 'Küçə başqa səbəbdən də yaş ola bilər (yuyucu maşın, partlamış boru). Müqəddimələr doğru, nəticə yanlış ola bilər.',
          en: 'The street could be wet for another reason (a cleaning truck, a burst pipe). The premises can be true and the conclusion false.',
        },
      },
      {
        id: 'invalid',
        text: { az: 'Etibarsızdır', en: 'Invalid' },
        why: {
          az: 'Bu, “nəticəni təsdiqləmə” formasıdır: “Əgər A, onda B. B. Deməli, A.”',
          en: 'This is the form called “affirming the consequent”: “If A, then B. B. So A.”',
        },
      },
    ],
    answer: 'invalid',
    explain: {
      az: 'Etibarsızdır: küçəni yuyucu maşın da isladmış ola bilər. Bu, “nəticəni təsdiqləmə” tələsidir: “Əgər A, onda B. B. Deməli, A.”',
      en: 'Invalid: a street-cleaning truck could have wet the street. This is the trap called “affirming the consequent”: “If A, then B. B. So A.”',
    },
    hint: {
      az: 'Yağış yağmadan küçənin yaş ola biləcəyi bir hal təsəvvür edə bilərsənmi?',
      en: 'Can you imagine the street being wet without any rain?',
    },
    principle: {
      az: '“Əgər A, onda B” və “B” birlikdə “A”nı təmin etmir.',
      en: '“If A, then B” together with “B” does not guarantee “A”.',
    },
  },
  {
    id: 'v8',
    level: 5,
    kind: 'single',
    passage: {
      az: 'Nərmin belə bir arqument qurur: “Yağış yağırsa, küçə yaş olur. Yağış yağmır. Deməli, küçə yaş deyil.” Sonra deyir: “Bu arqument etibarlıdır, çünki bu gün hər üç cümlə doğrudur.”',
      en: 'Narmin builds this argument: “If it rains, the street gets wet. It is not raining. So the street is not wet.” Then she says: “This argument is valid, because today all three sentences are true.”',
    },
    question: { az: 'Nərminin qiymətləndirməsində səhv nədir?', en: 'What is wrong with Narmin’s assessment?' },
    options: [
      {
        id: 'form',
        text: {
          az: 'Cümlələrin bu gün doğru olması etibarlılığı göstərmir; forma etibarsızdır — küçə yağışsız da yaş ola bilər',
          en: 'The sentences being true today does not show validity; the form is invalid — the street can be wet without rain',
        },
        why: {
          az: 'Bu, “əvvəlkini inkar etmə” formasıdır: “Əgər A, onda B. A deyil. Deməli, B deyil.” Yağış yağmasa da, yuyucu maşın küçəni isladar — müqəddimələr doğru, nəticə yanlış olar.',
          en: 'This is the form called “denying the antecedent”: “If A, then B. Not A. So not B.” Even without rain, a cleaning truck can wet the street — premises true, conclusion false.',
        },
      },
      {
        id: 'none',
        text: {
          az: 'Səhv yoxdur: müqəddimələr və nəticə doğrudursa, arqument etibarlıdır',
          en: 'Nothing: if the premises and the conclusion are true, the argument is valid',
        },
        why: {
          az: 'Bu, ən çox yayılan səhvdir. Etibarlılıq “bu gün nə doğrudur?” yox, “müqəddimələr doğru olanda nəticə mütləq doğrudurmu?” sualıdır.',
          en: 'This is the most common mistake. Validity is not “what is true today?” but “when the premises are true, must the conclusion be?”',
        },
      },
      {
        id: 'unsound',
        text: { az: 'Arqument etibarlıdır, amma sağlam deyil', en: 'The argument is valid, but not sound' },
        why: {
          az: 'Əksinədir: müqəddimələr doğru ola bilər, amma forma etibarsızdır. Sağlamlıq sualı yalnız etibarlı arqumentlər üçün yaranır.',
          en: 'The reverse: the premises may be true, but the form is invalid. Soundness only comes up for valid arguments.',
        },
      },
      {
        id: 'premise',
        text: {
          az: 'Birinci müqəddimə yanlışdır, ona görə də arqument etibarsızdır',
          en: 'The first premise is false, so the argument is invalid',
        },
        why: {
          az: 'Birinci müqəddimə doğrudur; üstəlik, yanlış müqəddimə arqumenti etibarsız etmir. Problem formadadır.',
          en: 'The first premise is true; besides, a false premise does not make an argument invalid. The problem is the form.',
        },
      },
    ],
    answer: 'form',
    explain: {
      az: 'Etibarlılığı yoxlamağın yolu: müqəddimələrin doğru, nəticənin isə yanlış olduğu bir vəziyyət axtar. Belə vəziyyət varsa (yağış yoxdur, amma küçə yuyulub), arqument etibarsızdır — bu gün nəticə təsadüfən doğru olsa belə.',
      en: 'The way to test validity: look for a situation where the premises are true and the conclusion false. If there is one (no rain, but the street has been washed), the argument is invalid — even if today the conclusion happens to be true.',
    },
    hint: {
      az: 'Müqəddimələr doğru qalsın, nəticə isə yanlış olsun — belə bir səhər təsəvvür edə bilərsənmi?',
      en: 'Keep the premises true and make the conclusion false — can you picture such a morning?',
    },
    principle: {
      az: 'Etibarlılıq bir günün faktlarından yox, formadan asılıdır.',
      en: 'Validity depends on form, not on one day’s facts.',
    },
  },
  {
    id: 'v9',
    level: 6,
    kind: 'multi',
    passage: {
      az: 'İlk dörd arqumentin birinci müqəddiməsi eynidir: “Əgər Lalə imtahandan keçibsə, sertifikat alıb.” Beşinci ayrıca arqumentdir.',
      en: 'The first four arguments share the same first premise: “If Lala passed the exam, she got a certificate.” The fifth is a separate argument.',
    },
    question: { az: 'Hansı arqumentlər etibarlıdır? Hamısını seç.', en: 'Which arguments are valid? Select all that apply.' },
    options: [
      {
        id: 'mp',
        text: { az: '… Lalə imtahandan keçib. Deməli, sertifikat alıb.', en: '… Lala passed the exam. So she got a certificate.' },
        why: {
          az: '“Əgər A, onda B. A. Deməli, B.” Müqəddimələr doğrudursa, nəticə qaçılmazdır.',
          en: '“If A, then B. A. So B.” If the premises are true, the conclusion cannot fail.',
        },
      },
      {
        id: 'mt',
        text: {
          az: '… Lalə sertifikat almayıb. Deməli, imtahandan keçməyib.',
          en: '… Lala did not get a certificate. So she did not pass the exam.',
        },
        why: {
          az: '“Əgər A, onda B. B deyil. Deməli, A deyil.” Keçmiş olsaydı, sertifikat alardı.',
          en: '“If A, then B. Not B. So not A.” Had she passed, she would have got one.',
        },
      },
      {
        id: 'ac',
        text: { az: '… Lalə sertifikat alıb. Deməli, imtahandan keçib.', en: '… Lala got a certificate. So she passed the exam.' },
        why: {
          az: 'Sertifikatı başqa yolla da ala bilərdi (məsələn, əvvəlki kursa görə). Bu, nəticəni təsdiqləmədir.',
          en: 'She could have got it another way (for an earlier course, say). This is affirming the consequent.',
        },
      },
      {
        id: 'da',
        text: {
          az: '… Lalə imtahandan keçməyib. Deməli, sertifikat almayıb.',
          en: '… Lala did not pass the exam. So she did not get a certificate.',
        },
        why: {
          az: 'Keçməsə də, sertifikatı başqa yolla ala bilərdi. Bu, əvvəlkini inkar etmədir.',
          en: 'Even without passing, she could have got one another way. This is denying the antecedent.',
        },
      },
      {
        id: 'ds',
        text: {
          az: '“Lalə ya imtahandan keçib, ya da onu təkrar verəcək. Keçməyib. Deməli, təkrar verəcək.”',
          en: '“Either Lala passed the exam, or she will retake it. She did not pass. So she will retake it.”',
        },
        why: {
          az: '“Ya A, ya B. A deyil. Deməli, B.” Müqəddimələr doğrudursa, nəticə yanlış ola bilməz.',
          en: '“Either A or B. Not A. So B.” If the premises are true, the conclusion cannot be false.',
        },
      },
    ],
    answers: ['mp', 'mt', 'ds'],
    explain: {
      az: '“Əgər”-li arqumentlərdə iki etibarlı forma (A-nı təsdiqləmək, B-ni inkar etmək) və iki tələ (B-ni təsdiqləmək, A-nı inkar etmək) var. Beşinci forma dərsdə adı ilə çəkilməyib, amma tərif kifayətdir: müqəddimələri doğru, nəticəsi yanlış vəziyyət tapmaq mümkün deyil.',
      en: 'With “if” arguments there are two valid forms (affirming A, denying B) and two traps (affirming B, denying A). The fifth form is not named in the lesson, but the definition is enough: no situation makes its premises true and its conclusion false.',
    },
    hint: {
      az: 'Hər biri üçün yeni forma əzbərləmə — tərifi işlət: müqəddimələr doğru, nəticə yanlış ola bilərmi?',
      en: 'Don’t memorise a new form for each — use the definition: can the premises be true and the conclusion false?',
    },
    principle: {
      az: 'Etibarlılığı yoxlamağın universal yolu: müqəddimələri doğru, nəticəsi yanlış olan hal axtarmaq.',
      en: 'The universal test of validity: look for a case with true premises and a false conclusion.',
    },
  },
  {
    id: 'v10',
    level: 7,
    kind: 'match',
    passage: {
      az: 'Dörd arqument Tanrı haqqındadır. Nəticəyə razı olub-olmamağını kənara qoy və yalnız formaya bax.',
      en: 'Four arguments about God. Set aside whether you agree with the conclusion and look only at the form.',
    },
    question: { az: 'Hər birini qiymətləndir.', en: 'Assess each one.' },
    labels: [
      { id: 'valid', text: { az: 'Etibarlıdır', en: 'Valid' } },
      { id: 'invalid', text: { az: 'Etibarsızdır', en: 'Invalid' } },
    ],
    rows: [
      {
        id: 'moral',
        text: {
          az: '“Tanrı yoxdursa, obyektiv əxlaqi dəyərlər də yoxdur. Obyektiv əxlaqi dəyərlər var. Deməli, Tanrı var.”',
          en: '“If God does not exist, objective moral values do not exist. Objective moral values do exist. Therefore, God exists.”',
        },
        answer: 'valid',
        why: {
          az: '“B deyil, deməli, A deyil” formasıdır (A — “Tanrı yoxdur”). Mübahisə müqəddimələrdədir: çox ateist və bəzi teistlər birinci müqəddiməni rədd edir (Platonun “Evtifron” dialoqundan bəri), bəziləri isə ikincini.',
          en: 'It has the form “not B, so not A” (A being “God does not exist”). The dispute is about the premises: many atheists and some theists reject the first (ever since Plato’s Euthyphro), and some reject the second.',
        },
      },
      {
        id: 'order',
        text: {
          az: '“Tanrı varsa, dünyada nizam var. Dünyada nizam var. Deməli, Tanrı var.”',
          en: '“If God exists, there is order in the world. There is order in the world. Therefore, God exists.”',
        },
        answer: 'invalid',
        why: {
          az: 'Nəticəni təsdiqləmədir: nizamın başqa izahı da ola bilər. Nəticə doğru olsa belə, bu forma onu göstərmir.',
          en: 'Affirming the consequent: order could have another explanation. Even if the conclusion is true, this form does not show it.',
        },
      },
      {
        id: 'evil',
        text: {
          az: '“Tanrı varsa, dünyada heç bir mənasız əzab yoxdur. Dünyada mənasız əzab var. Deməli, Tanrı yoxdur.”',
          en: '“If God exists, there is no pointless suffering in the world. There is pointless suffering. Therefore, God does not exist.”',
        },
        answer: 'valid',
        why: {
          az: 'Yenə “B deyil, deməli, A deyil”. Bu, şər probleminin bir formasıdır; teistlər adətən müqəddimələrdən birini — xüsusən hansısa əzabın həqiqətən “mənasız” olduğunu — rədd edir.',
          en: 'Again “not B, so not A”. This is one form of the problem of evil; theists usually reject a premise — especially that any suffering is truly “pointless”.',
        },
      },
      {
        id: 'suffering',
        text: {
          az: '“Tanrı yoxdursa, dünyada əzab var. Dünyada əzab var. Deməli, Tanrı yoxdur.”',
          en: '“If God does not exist, there is suffering in the world. There is suffering. Therefore, God does not exist.”',
        },
        answer: 'invalid',
        why: {
          az: 'Nəticəni təsdiqləmədir: əzab Tanrının olduğu dünyada da ola bilər (teistlərin əksəriyyəti məhz bunu deyir). Forma nəticəni təmin etmir.',
          en: 'Affirming the consequent: suffering could exist in a world with God too (most theists say exactly that). The form does not guarantee the conclusion.',
        },
      },
    ],
    explain: {
      az: 'Etibarlılıq heç bir tərəfə xidmət etmir: hər iki tərəfin həm etibarlı, həm də etibarsız arqumenti ola bilər. Etibarlı arqumentin nəticəsini rədd etmək istəyirsənsə, müqəddimələrdən birini rədd etməli və səbəbini göstərməlisən. Bu tapşırıq Tanrı sualını həll etmir; yalnız mübahisənin harada olduğunu göstərir.',
      en: 'Validity takes no side: both sides can have valid and invalid arguments. To reject the conclusion of a valid argument, you must reject a premise and say why. This exercise does not settle the question of God; it only shows where the dispute lies.',
    },
    hint: {
      az: 'Hər arqumenti “Əgər A, onda B” şəklinə sal. İkinci müqəddimə A-nı təsdiqləyir, B-ni təsdiqləyir, yoxsa onlardan birini inkar edir?',
      en: 'Put each argument in the shape “If A, then B”. Does the second premise affirm A, affirm B, or deny one of them?',
    },
    principle: {
      az: 'Formanı nəticəyə münasibətindən ayrı qiymətləndir: inandırıcı nəticə etibarlılıq, inandırıcı olmayan nəticə isə etibarsızlıq demək deyil.',
      en: 'Judge the form apart from how you feel about the conclusion: a plausible conclusion does not mean valid, an implausible one does not mean invalid.',
    },
  },
]
