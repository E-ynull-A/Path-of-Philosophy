import type { Study } from './types'

/* Lesson 3 — Validity and truth (id: validity). Examples are illustrations made up for teaching. */

export const validity: Study = {
  overview: {
    az: 'Bu dərsdə nəticənin müqəddimələrdən həqiqətən çıxıb-çıxmadığını onların doğruluğundan ayrı yoxlamağı, etibarlı arqumentlə sağlam arqumenti fərqləndirməyi öyrənəcəksən.',
    en: 'In this lesson you will learn to check whether a conclusion really follows from the premises separately from whether they are true, and to tell a valid argument from a sound one.',
  },

  intro: [
    {
      az: 'Arqumentə iki tamamilə fərqli sual vermək olar. Birincisi: müqəddimələr doğrudurmu? İkincisi: müqəddimələr doğru olsaydı, nəticə də mütləq doğru olardımı? Gündəlik mübahisələrdə bu iki sual tez-tez qarışır.',
      en: 'You can ask an argument two quite different questions. First: are the premises true? Second: if the premises were true, would the conclusion have to be true as well? In everyday disputes these two questions are often mixed up.',
    },
    {
      az: 'Nəticəsini bəyəndiyimiz arqumenti asanlıqla qəbul edirik, nəticəsini bəyənmədiyimizi isə hansısa müqəddiməsinə görə tam rədd edirik. Bu dərs bu iki suala ayrı-ayrı cavab verməyi öyrədir. Bu, həm daha dəqiq, həm də daha ədalətli düşünməkdir: rəqibin arqumentinin yaxşı qurulduğunu qəbul edib müqəddiməsinə etiraz etmək mümkündür.',
      en: 'We readily accept an argument whose conclusion we like, and throw out one whose conclusion we dislike because of some premise. This lesson teaches you to answer the two questions separately. That is both more precise and fairer: you can grant that an opponent’s argument is well built and still dispute a premise.',
    },
  ],

  idea: [
    {
      az: 'Etibarlılıq formaya aiddir. Arqument etibarlıdırsa, müqəddimələrin hamısının doğru, nəticənin isə yanlış olması mümkün deyil. Bu, müqəddimələrin həqiqətən doğru olduğunu demir — yalnız onların nəticəyə necə bağlandığını deyir.',
      en: 'Validity is about form. If an argument is valid, it is impossible for all its premises to be true and its conclusion false. This does not say the premises are actually true — only how they are connected to the conclusion.',
    },
    {
      az: 'Doğruluq isə ayrı-ayrı cümlələrə aiddir: cümlə dünyaya uyğundursa, doğrudur. Ona görə də dəqiq danışanda “doğru arqument” demirik: cümlələr doğru və ya yanlış olur, arqumentlər isə etibarlı və ya etibarsız. Hər ikisi bir yerdə olanda — arqument etibarlıdır və müqəddimələri doğrudur — ona sağlam arqument deyilir. Yalnız sağlam arqument nəticənin doğru olduğunu göstərir.',
      en: 'Truth, by contrast, belongs to individual statements: a statement is true if it fits the world. So, speaking precisely, we don’t say “a true argument”: statements are true or false, arguments valid or invalid. When both come together — the argument is valid and its premises true — it is called sound. Only a sound argument shows that its conclusion is true.',
    },
    {
      az: 'Bu dərsdə nəticənin müqəddimələrdən mütləq çıxdığını iddia edən arqumentlərdən — deduktiv arqumentlərdən danışırıq. Gündəlik arqumentlərin çoxu nəticəni yalnız ehtimallı edir; onları “güclü” və ya “zəif” adlandırırıq. Etibarlılıq anlayışı isə ən dəqiq ölçüdür və digərlərini anlamağa kömək edir.',
      en: 'This lesson is about arguments that claim their conclusion follows necessarily — deductive arguments. Most everyday arguments only make their conclusion probable; we call those “strong” or “weak”. Validity is the strictest measure, and it helps in understanding the others.',
    },
  ],

  concepts: [
    {
      term: { az: 'Etibarlılıq', en: 'Validity' },
      def: {
        az: 'Arqumentin elə qurulması ki, müqəddimələr doğru olduqda nəticə yanlış ola bilməsin.',
        en: 'An argument’s being built so that, if the premises are true, the conclusion cannot be false.',
      },
      body: [
        {
          az: 'Yoxlamaq üçün tərifə qayıt: müqəddimələrin hamısı doğru, nəticə isə yanlış olan bir vəziyyət təsəvvür etmək mümkündürmü? Mümkün deyilsə, arqument etibarlıdır. Mümkündürsə — hətta bu vəziyyət real olmasa da — etibarsızdır.',
          en: 'To check, go back to the definition: can you imagine a situation in which all the premises are true and the conclusion false? If not, the argument is valid. If so — even if that situation isn’t actual — it is invalid.',
        },
      ],
      example: {
        az: '“Bütün pişiklər uçur. Tom pişikdir. Deməli, Tom uçur.” — müqəddimə yanlışdır, amma arqument etibarlıdır.',
        en: '“All cats can fly. Tom is a cat. Therefore, Tom can fly.” — a premise is false, but the argument is valid.',
      },
    },
    {
      term: { az: 'Sağlamlıq', en: 'Soundness' },
      def: { az: 'Arqumentin həm etibarlı olması, həm də bütün müqəddimələrinin doğru olması.', en: 'An argument’s being both valid and having all true premises.' },
      body: [
        {
          az: 'Sağlam arqumentin nəticəsi mütləq doğrudur. Amma bunun əksi doğru deyil: nəticəsi doğru olan arqument sağlam olmaya bilər — nəticə təsadüfən doğru ola bilər.',
          en: 'The conclusion of a sound argument must be true. But the reverse doesn’t hold: an argument with a true conclusion need not be sound — the conclusion may be true by luck.',
        },
      ],
    },
    {
      term: { az: 'Forma', en: 'Form' },
      def: { az: 'Arqumentin konkret sözlər çıxarılandan sonra qalan skeleti.', en: 'The skeleton of an argument left once the specific words are removed.' },
      body: [
        {
          az: 'Formanı görmək üçün təkrarlanan ifadələri hərflərlə əvəz et: “Əgər yağış yağırsa, yol yaş olur. Yağış yağır. Deməli, yol yaşdır.” → “Əgər A, onda B. A. Deməli, B.” Etibarlılıq formadan asılı olduğu üçün, eyni formada olan bütün arqumentlər ya birlikdə etibarlıdır, ya da birlikdə etibarsız.',
          en: 'To see the form, replace the repeated phrases with letters: “If it rains, the road gets wet. It is raining. So the road is wet.” → “If A, then B. A. So B.” Since validity depends on form, all arguments of the same form are valid together or invalid together.',
        },
        {
          az: 'İki etibarlı forma: “Əgər A, onda B. A. Deməli, B.” və “Əgər A, onda B. B deyil. Deməli, A deyil.” İki tələ: “Əgər A, onda B. B. Deməli, A.” və “Əgər A, onda B. A deyil. Deməli, B deyil.”',
          en: 'Two valid forms: “If A, then B. A. So B.” and “If A, then B. Not B. So not A.” Two traps: “If A, then B. B. So A.” and “If A, then B. Not A. So not B.”',
        },
      ],
    },
    {
      term: { az: 'Eyni formada əks-nümunə', en: 'Counterexample by form' },
      def: {
        az: 'Arqumentin etibarsız olduğunu göstərmək üçün eyni formada, müqəddimələri açıq-aşkar doğru, nəticəsi isə açıq-aşkar yanlış arqument qurmaq.',
        en: 'Showing an argument is invalid by building one of the same form with obviously true premises and an obviously false conclusion.',
      },
      body: [
        {
          az: 'Bu üsul nəticənin özünü mübahisə etmədən işləyir: “sənin nəticən yanlışdır” demirik, “bu forma etibarlı nəticə vermir” deyirik. Ona görə də o, mübahisəni şəxsi zövqdən çıxarıb formaya yönəldir.',
          en: 'This method works without disputing the conclusion itself: we don’t say “your conclusion is false”, we say “this form doesn’t yield a valid conclusion”. So it moves the dispute away from personal taste and towards form.',
        },
      ],
    },
  ],

  compare: {
    title: { az: 'İki qarışdırılan hal', en: 'Two cases people confuse' },
    a: {
      label: { az: 'Hamısı doğrudur, amma etibarsızdır', en: 'All true, but invalid' },
      tone: 'bad',
      quote: { az: 'Bəzi heyvanlar uçur. Qartal heyvandır. Deməli, qartal uçur.', en: 'Some animals fly. The eagle is an animal. Therefore, the eagle flies.' },
      note: {
        az: 'Hər cümlə doğrudur, amma nəticə müqəddimələrdən çıxmır. Eyni forma: “Bəzi heyvanlar uçur. Pinqvin heyvandır. Deməli, pinqvin uçur.” — müqəddimələr doğru, nəticə yanlış.',
        en: 'Every statement is true, but the conclusion doesn’t follow. Same form: “Some animals fly. The penguin is an animal. So the penguin flies.” — true premises, false conclusion.',
      },
    },
    b: {
      label: { az: 'Müqəddimə yanlışdır, amma etibarlıdır', en: 'A false premise, but valid' },
      tone: 'neutral',
      quote: { az: 'Bütün balinalar balıqdır. Bütün balıqlar suda yaşayır. Deməli, bütün balinalar suda yaşayır.', en: 'All whales are fish. All fish live in water. Therefore, all whales live in water.' },
      note: {
        az: 'Birinci müqəddimə yanlışdır (balina məməlidir), amma forma etibarlıdır: müqəddimələr doğru olsaydı, nəticə də mütləq doğru olardı. Arqument etibarlıdır, sağlam deyil.',
        en: 'The first premise is false (whales are mammals), but the form is valid: if the premises were true, the conclusion would have to be true. The argument is valid but not sound.',
      },
    },
    after: [
      {
        az: 'Göründüyü kimi, doğru cümlələrdən etibarsız arqument, yanlış cümlədən isə etibarlı arqument qurmaq olur. Ona görə də arqumentə həmişə iki sual verilir və cavablar bir-birini əvəz etmir.',
        en: 'As you can see, true statements can make an invalid argument, and a false one can sit in a valid argument. So an argument always gets two questions, and one answer cannot stand in for the other.',
      },
    ],
  },

  real: {
    title: { az: 'Gündəlik nümunə: gecikən dost', en: 'An everyday example: the late friend' },
    setting: {
      az: 'Səid düşünür: “Əgər qatar gecikibsə, Leyla gecikəcək. Leyla gecikdi. Deməli, qatar gecikib.”',
      en: 'Said reasons: “If the train is late, Leyla will be late. Leyla is late. So the train is late.”',
    },
    parts: [
      { role: 'premise', label: { az: 'Müqəddimə 1', en: 'Premise 1' }, text: { az: 'Əgər qatar gecikibsə, Leyla gecikəcək.', en: 'If the train is late, Leyla will be late.' } },
      { role: 'premise', label: { az: 'Müqəddimə 2', en: 'Premise 2' }, text: { az: 'Leyla gecikdi.', en: 'Leyla is late.' } },
      { role: 'conclusion', label: { az: 'Nəticə', en: 'Conclusion' }, text: { az: 'Qatar gecikib.', en: 'The train is late.' } },
    ],
    notes: [
      {
        az: 'Forma: “Əgər A, onda B. B. Deməli, A.” Bu forma etibarsızdır: hər iki müqəddimə doğru ola bilər, amma Leyla başqa səbəbdən — məsələn, yuxuya qaldığı üçün — gecikmiş ola bilər. Nəticə doğru da çıxa bilər, amma arqument bunu göstərmir.',
        en: 'Form: “If A, then B. B. So A.” This form is invalid: both premises can be true while Leyla is late for another reason — say, she overslept. The conclusion might even turn out true, but the argument doesn’t show it.',
      },
      {
        az: 'Etibarlı versiya isə belə olardı: “Əgər qatar gecikibsə, Leyla gecikəcək. Leyla vaxtında gəldi. Deməli, qatar gecikməyib.” Bu, “Əgər A, onda B. B deyil. Deməli, A deyil” formasıdır.',
        en: 'A valid version would be: “If the train is late, Leyla will be late. Leyla arrived on time. So the train isn’t late.” That is the form “If A, then B. Not B. So not A.”',
      },
    ],
  },

  mistakes: [
    {
      title: { az: 'Nəticə doğrudursa, arqument də etibarlıdır', en: '“The conclusion is true, so the argument is valid”' },
      body: { az: 'Nəticənin doğru olması onun müqəddimələrdən çıxdığını göstərmir.', en: 'A true conclusion does not show that it follows from the premises.' },
      example: { az: 'Qartal haqqındakı arqumentin nəticəsi doğrudur, amma arqument etibarsızdır.', en: 'The eagle argument has a true conclusion, but it is invalid.' },
    },
    {
      title: { az: 'Müqəddimə yanlışdırsa, arqument etibarsızdır', en: '“A premise is false, so the argument is invalid”' },
      body: { az: 'Yanlış müqəddimə arqumenti sağlam olmaqdan çıxarır, etibarlı olmaqdan yox.', en: 'A false premise makes an argument unsound, not invalid.' },
      example: { az: '“Bütün pişiklər uçur…” arqumenti etibarlıdır, sağlam deyil.', en: 'The “all cats can fly…” argument is valid, not sound.' },
    },
    {
      title: { az: 'Etibarlılığı sağlamlıqla qarışdırmaq', en: 'Confusing validity with soundness' },
      body: {
        az: 'Etibarlı arqument nəticəni yalnız müqəddimələr doğrudursa təmin edir. Nəticəyə inanmaq üçün müqəddimələri də yoxlamaq lazımdır.',
        en: 'A valid argument guarantees the conclusion only if the premises are true. To believe the conclusion you must check the premises too.',
      },
    },
    {
      title: { az: 'Nəticəni təsdiqləyib əsası çıxarmaq', en: 'Affirming the consequent' },
      body: { az: '“Əgər A, onda B. B. Deməli, A.” — B başqa səbəbdən də doğru ola bilər.', en: '“If A, then B. B. So A.” — B may be true for another reason.' },
      example: {
        az: '“Əgər telefon şarj olunubsa, ekran yanır. Ekran yanır. Deməli, şarj olunub.” — ekran az şarjla da yana bilər.',
        en: '“If the phone is charged, the screen lights up. The screen lights up. So it is charged.” — it can light up on a low charge too.',
      },
    },
    {
      title: { az: 'Əsası inkar edib nəticəni inkar etmək', en: 'Denying the antecedent' },
      body: { az: '“Əgər A, onda B. A deyil. Deməli, B deyil.” — B başqa yolla da baş verə bilər.', en: '“If A, then B. Not A. So not B.” — B can come about another way.' },
      example: {
        az: '“Əgər yağış yağırsa, yol yaş olur. Yağış yağmır. Deməli, yol yaş deyil.” — yolu su maşını yuya bilər.',
        en: '“If it rains, the road gets wet. It isn’t raining. So the road isn’t wet.” — a street-cleaner may have washed it.',
      },
    },
    {
      title: { az: 'İnandırıcılığı etibarlılıq saymaq', en: 'Taking persuasiveness for validity' },
      body: {
        az: 'Arqument inandırıcı səslənə bilər, çünki nəticəsi bizə doğru görünür. Formanı yoxlamaq üçün nəticəni unudub soruş: müqəddimələr doğru, nəticə yanlış ola bilərmi?',
        en: 'An argument can sound convincing because its conclusion seems true to us. To check the form, forget the conclusion and ask: could the premises be true and the conclusion false?',
      },
    },
  ],

  check: {
    prompt: {
      az: 'Hər arqument etibarlıdırmı? Müqəddimələrin doğru olub-olmadığına yox, nəticənin onlardan mütləq çıxıb-çıxmadığına bax.',
      en: 'Is each argument valid? Look not at whether the premises are true, but at whether the conclusion must follow from them.',
    },
    labels: [
      { id: 'valid', text: { az: 'Etibarlı', en: 'Valid' } },
      { id: 'invalid', text: { az: 'Etibarsız', en: 'Invalid' } },
    ],
    items: [
      {
        id: 'v1',
        text: { az: 'Bütün insanlar ölümlüdür. Sokrat insandır. Deməli, Sokrat ölümlüdür.', en: 'All humans are mortal. Socrates is human. So Socrates is mortal.' },
        answer: 'valid',
        why: { az: 'Müqəddimələr doğru olsa, nəticə yanlış ola bilməz.', en: 'If the premises are true, the conclusion cannot be false.' },
      },
      {
        id: 'v2',
        text: {
          az: 'Əgər imtahandan keçmisənsə, sertifikat alacaqsan. Sertifikat almadın. Deməli, imtahandan keçməmisən.',
          en: 'If you passed the exam, you will get a certificate. You didn’t get one. So you didn’t pass.',
        },
        answer: 'valid',
        why: { az: '“Əgər A, onda B. B deyil. Deməli, A deyil” — etibarlı formadır.', en: '“If A, then B. Not B. So not A” — a valid form.' },
      },
      {
        id: 'v3',
        text: {
          az: 'Bütün balinalar balıqdır. Bütün balıqlar suda yaşayır. Deməli, bütün balinalar suda yaşayır.',
          en: 'All whales are fish. All fish live in water. So all whales live in water.',
        },
        answer: 'valid',
        why: {
          az: 'Birinci müqəddimə yanlışdır, amma forma etibarlıdır. Etibarlı, lakin sağlam deyil.',
          en: 'The first premise is false, but the form is valid. Valid, but not sound.',
        },
      },
      {
        id: 'v4',
        text: {
          az: 'Bəzi tələbələr idmançıdır. Bəzi idmançılar musiqiçidir. Deməli, bəzi tələbələr musiqiçidir.',
          en: 'Some students are athletes. Some athletes are musicians. So some students are musicians.',
        },
        answer: 'invalid',
        why: {
          az: 'Tələbə olan idmançılarla musiqiçi olan idmançılar fərqli adamlar ola bilər.',
          en: 'The athletes who are students and the athletes who are musicians may be different people.',
        },
      },
      {
        id: 'v5',
        text: {
          az: 'Əgər mağaza açıqdırsa, işıqlar yanır. Mağaza açıq deyil. Deməli, işıqlar yanmır.',
          en: 'If the shop is open, the lights are on. The shop isn’t open. So the lights are off.',
        },
        answer: 'invalid',
        why: { az: 'Əsası inkar etmək: mağaza bağlı olanda da işıqlar yana bilər (məsələn, təmizlik zamanı).', en: 'Denying the antecedent: the lights can be on while the shop is closed (during cleaning, say).' },
      },
      {
        id: 'v6',
        text: {
          az: 'Əgər Bakı Fransadadırsa, Bakı Avropa İttifaqındadır. Bakı Fransadadır. Deməli, Bakı Avropa İttifaqındadır.',
          en: 'If Baku is in France, Baku is in the European Union. Baku is in France. So Baku is in the European Union.',
        },
        answer: 'valid',
        why: {
          az: 'İkinci müqəddimə də, nəticə də yanlışdır, amma forma “Əgər A, onda B. A. Deməli, B” etibarlıdır: müqəddimələr doğru olsaydı, nəticə də doğru olardı.',
          en: 'The second premise and the conclusion are both false, but the form “If A, then B. A. So B” is valid: had the premises been true, the conclusion would have been too.',
        },
      },
    ],
  },

  summary: [
    { az: 'Etibarlılıq: müqəddimələr doğru olsa, nəticə yanlış ola bilməz.', en: 'Validity: if the premises are true, the conclusion cannot be false.' },
    { az: 'Etibarlılıq formaya, doğruluq ayrı cümlələrə aiddir.', en: 'Validity belongs to the form; truth to individual statements.' },
    { az: 'Sağlam arqument = etibarlı + bütün müqəddimələri doğru.', en: 'Sound argument = valid + all premises true.' },
    { az: 'Doğru cümlələrdən etibarsız arqument qurmaq olar.', en: 'True statements can make an invalid argument.' },
    { az: 'Etibarsızlığı göstərmək üçün eyni formada əks-nümunə qur.', en: 'To show invalidity, build a counterexample of the same form.' },
    { az: '“B, deməli A” və “A deyil, deməli B deyil” tələdir.', en: '“B, so A” and “not A, so not B” are traps.' },
  ],

  next: {
    az: 'Gündəlik arqumentlər çox vaxt etibarsız görünür, çünki bir addımı demədən keçir. Növbəti dərsdə həmin deyilməyən müqəddiməni tapmağı öyrənəcəyik.',
    en: 'Everyday arguments often look invalid because they skip a step without saying it. In the next lesson we learn to find that unstated premise.',
  },
}
