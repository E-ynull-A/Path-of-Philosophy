import type { Scene } from './types'

/**
 * Chapter VII — every road in the main story ends here.
 * The `memory` lines say how things stand after chapter V (one line) and what
 * you did the night before (one line). One choice — handing the shelf to
 * Murad — is only on offer if Murad has already taken responsibility earlier.
 * What the decision does to the courtyard is in src/epilogue.ts.
 */
export const finale: Scene = {
  id: 'meeting',
  step: 7,
  image: 'meeting',
  chapter: { az: 'VII · Həyət', en: 'VII · The courtyard' },
  title: { az: 'Məhəllə yığıncağı', en: 'The neighbourhood meeting' },
  memory: [
    // — chapter V: how things stand with the people on your road —
    {
      when: ['cast-own'],
      text: {
        az: 'Rauf da gəlib, qolu hələ gipsdədir. Səndən pul almadı, amma bu gün sənin yanında dayanıb.',
        en: 'Rauf has come too, his arm still in plaster. He wouldn’t take your money, but today he is standing next to you.',
      },
    },
    {
      when: ['cast-collect'],
      text: {
        az: 'Rauf da gəlib. Zərfin kimdən gəldiyini bilir. Niyə gəldiyini isə hələ də soruşur — gözləri ilə.',
        en: 'Rauf has come too. He knows who the envelope came from. Why it came — he is still asking that, with his eyes.',
      },
    },
    {
      when: ['cast-murad'],
      text: {
        az: 'Rauf da gəlib. Yanında Murad var — üç həftədir çantalarını o daşıyır. Kimsə soruşanda ikisi də “belə alındı” deyir.',
        en: 'Rauf has come too. Murad is beside him — he has carried Rauf’s shopping for three weeks. When anyone asks, they both say, “That’s just how it turned out.”',
      },
    },
    {
      when: ['ledger-open'],
      text: {
        az: 'Kamal dayının dəftərində artıq yeddi ad var. Səbinə xalanın adı yoxdur — hələ gəlməyib.',
        en: 'There are already seven names in Mr Kamal’s book. Sabina’s isn’t one of them — she hasn’t come.',
      },
    },
    {
      when: ['ledger-sabina'],
      text: {
        az: 'Nərgiz Səbinə xalanın zənbilini unutmayıb. Yığıncağa qollarını sinəsində çarpazlayıb gəlib.',
        en: 'Nargiz hasn’t forgotten Sabina’s basket. She has come to the meeting with her arms folded.',
      },
    },
    {
      when: ['ledger-ask'],
      text: {
        az: 'Səbinə xala da gəlib, paltosunun yaxasını qaldırıb. Hələ zəifdir, amma deyir ki, gələn ay kassada dayanacaq.',
        en: 'Sabina has come too, her coat collar turned up. She is still weak, but says that next month she’ll be at the till.',
      },
    },
    {
      when: ['bread-rule'],
      text: {
        az: 'Rauf səndən aralı dayanıb. Amma marketin qapısındakı yeni kağızı hamı oxuyub: “Silinən çörək — siyahı ilə, ehtiyacı olana.”',
        en: 'Rauf stands apart from you. But everyone has read the new notice on the shop door: “Written-off bread — on a list, for those in need.”',
      },
    },
    {
      when: ['bread-keep'],
      text: {
        az: 'Rauf sənə göz vurur. Səbinə xalanın qapısında hər gecə torba asılır, və bunu ikinizdən başqa heç kim bilmir.',
        en: 'Rauf gives you a wink. Every night a bag hangs on Sabina’s door, and nobody but the two of you knows.',
      },
    },
    {
      when: ['bread-together'],
      text: {
        az: 'Rauf yanında dayanıb. Mükafatsız qalan ay barədə bir söz demir.',
        en: 'Rauf stands beside you. He says nothing about the month without a bonus.',
      },
    },
    {
      when: ['stairs-sorry'],
      text: {
        az: 'Pilləkəndəki söhbət bitməyib. Amma bu gün kimsə yanında sənin üçün yer saxlayıb.',
        en: 'The conversation on the stairs isn’t over. But today someone has kept a place for you beside them.',
      },
    },
    {
      when: ['stairs-stand'],
      text: {
        az: 'Pilləkəndən sonra səninlə az danışırlar. Amma heç kim deyə bilməz ki, onlara yalan demisən.',
        en: 'Since the stairs, they don’t say much to you. But nobody can say you lied to them.',
      },
    },
    {
      when: ['stairs-fix'],
      text: {
        az: 'İki həftədir sözünü işlə tutursan. Bu gün də əlin boş gəlməyib — bir qutu düyü gətirmisən.',
        en: 'For two weeks you’ve kept your word with work. Today, too, you haven’t come empty-handed — you’ve brought a box of rice.',
      },
    },
    // — chapter VI: what you did last night —
    {
      when: ['eve-count'],
      text: {
        az: 'Cibində dünənki kağızlar var: on doqquz ailə, iyirmi qutu. Bir də heç nə yazmayanlar.',
        en: 'Yesterday’s slips are in your pocket: nineteen families, twenty boxes. And the ones who wrote nothing.',
      },
    },
    {
      when: ['eve-bridge'],
      text: {
        az: 'Tofiq müəllimlə Nərgiz bu dəfə yan-yana dayanıb. Razı deyillər, amma bir-birinin sözünü kəsmirlər.',
        en: 'This time Mr Tofig and Nargiz stand side by side. They don’t agree, but they don’t interrupt each other.',
      },
    },
    {
      when: ['eve-dignity'],
      text: {
        az: 'Qapıda adlar yazılmış vərəq yoxdur. Rəfin üstündə Leyla xalanın bal bankası durur.',
        en: 'There is no list of names on the door. On top of the shelf stands Leyla’s jar of honey.',
      },
    },
    {
      when: ['eve-step'],
      text: {
        az: 'Dünən kənara çəkildin. Amma bu gün Kamal dayı yenə sənə dönür: “Hamını dinləyən sən idin.”',
        en: 'Last night you stepped back. But today Mr Kamal turns to you again: “You were the one who listened to everybody.”',
      },
    },
    // — your grandmother, if you went to her for tea (chapter IV) —
    {
      when: ['tea-sooner'],
      at: 'end',
      text: {
        az: 'Nənən də gəlib, kənarda dayanıb. Gözləri səndədir. Yanından keçəndə yavaşca soruşur: “Daha tez seçəcəkdin. Seçdinmi?”',
        en: 'Your grandmother has come too and stands at the edge. Her eyes are on you. As you pass, she asks quietly: “You said you’d choose sooner. Did you?”',
      },
    },
    {
      when: ['tea-limit'],
      at: 'end',
      text: {
        az: 'Nənən də gəlib, termosda çay gətirib. Sənə bir stəkan uzadır və yalnız bunu soruşur: “Bu gün dairən nə qədərdir?”',
        en: 'Your grandmother has come too, with tea in a flask. She hands you a glass and asks only this: “How wide is your circle today?”',
      },
    },
    {
      when: ['tea-both'],
      at: 'end',
      text: {
        az: 'Nənən də gəlib. Qulağına pıçıldayır: “Bu gün qayda, yoxsa insan?” Cavab gözləmir.',
        en: 'Your grandmother has come too. She whispers in your ear: “Today — the rule, or the person?” She doesn’t wait for an answer.',
      },
    },
  ],
  body: {
    az: 'Qış gəlib. Həyətdə ilk qar yağır. Binanın sakinləri yığışıb: Kamal dayı, Rauf, Səbinə xala, Murad, Tofiq müəllim, Nərgiz, Leyla xala, qonşular.\n\nKamal dayının fikri sadədir: marketin qabağına “xeyir rəfi” qoyulsun. Kim istəyir, ora ərzaq qoyur, ehtiyacı olan götürür. Amma ərzaq azdır, ehtiyacı olan isə çox. Dünən hər kəs öz fikrini dedi. Bu gün qərar lazımdır.\n\n“Sən bu hekayəni yaxından görmüsən,” deyir Kamal dayı. “De görək, rəfi necə idarə edək?”\n\nSual bu dəfə pıçıldamır: “Artıq təkcə özün üçün seçmirsən.”',
    en: 'Winter has come. The first snow falls on the courtyard. The residents have gathered: Mr Kamal, Rauf, Sabina, Murad, Mr Tofig, Nargiz, Leyla, the neighbours.\n\nMr Kamal’s idea is simple: put a “kindness shelf” outside the shop. Anyone can leave food there; anyone in need can take some. But there is little food and many people in need. Last night everyone had their say. Today a decision is needed.\n\n“You’ve seen this story up close,” says Mr Kamal. “So tell us — how should we run the shelf?”\n\nThis time Sual doesn’t whisper: “You are no longer choosing only for yourself.”',
  },
  prompt: {
    az: 'Həyət susur. Hamı sənə baxır.',
    en: 'The courtyard goes quiet. Everyone is looking at you.',
  },
  choices: [
    {
      id: 'meeting-rule',
      text: {
        az: 'Hamı üçün bir qayda: hər ailə həftədə bir dəfə, eyni miqdarda götürür, növbəni püşk müəyyən edir. İstisna yoxdur — mənim üçün də.',
        en: 'One rule for all: each family takes once a week, the same amount, in an order set by drawing lots. No exceptions — not even for me.',
      },
      next: 'ending',
      weights: { kantian: 2, stoic: 1 },
      insight: {
        school: 'kantian',
        philosopher: 'Kant',
        quote: {
          az: 'İnsanı heç vaxt yalnız vasitə kimi yox, həmişə həm də məqsəd kimi gör.',
          en: 'Treat people never merely as a means, but always also as an end.',
        },
        kind: 'quote',
        source: {
          az: 'Kant, “Əxlaq metafizikasının əsası” (1785), 4:429',
          en: 'Kant, Groundwork of the Metaphysics of Morals (1785), 4:429',
        },
        explain: {
          az: 'Sən qaydanı insanlardan yuxarı qoymadın — hamıdan eyni məsafəyə qoydun. Kant üçün ədalətin özəyi budur: qayda kimin üzünə baxdığını bilməməlidir. Özünü də içəri yazdın. Bu vacibdir: qaydanı yazan özünü istisna edəndə, o artıq qayda yox, imtiyaz olur.\n\nZəif yeri də var: eyni pay xəstəyə də, sağlama da eyni gəlir. Bərabər həmişə ədalətli deyil.',
          en: 'You didn’t put the rule above people — you put it at the same distance from everyone. For Kant, this is the heart of justice: a rule shouldn’t know whose face it is looking at. You included yourself. That matters: when the rule-maker exempts himself, it becomes a privilege, not a rule.\n\nThere is a weak spot: the same share goes to the sick and the healthy. Equal is not always fair.',
        },
        think: {
          az: 'Bərabərlik və ədalət eyni şeydirmi?',
          en: 'Are equality and fairness the same thing?',
        },
      },
      echo: {
        az: 'Kamal dayı qaydanı kağıza yazıb rəfin üstünə yapışdırır. Bəziləri deyinir. Amma heç kim deyə bilmir ki, kimsə ondan çox alıb.',
        en: 'Mr Kamal writes the rule down and tapes it to the shelf. Some grumble. But nobody can say anyone got more than them.',
      },
    },
    {
      id: 'meeting-need',
      text: {
        az: 'Əvvəl uşaqlı, xəstə və yaşlı ailələr. Qalanı sonra. Kimsə az alacaq, amma ən çox ehtiyacı olan doyacaq.',
        en: 'Families with children, the sick and the elderly first. The rest after. Some get less, but those most in need will eat.',
      },
      next: 'ending',
      weights: { utilitarian: 2 },
      insight: {
        school: 'utilitarian',
        philosopher: 'Bentham',
        quote: {
          az: 'Hər kəs bir nəfər sayılır, heç kim birdən artıq sayılmır.',
          en: 'Everybody to count for one, nobody for more than one.',
        },
        kind: 'quote',
        source: {
          az: 'Mill bunu Bentamın şüarı kimi gətirir: “Utilitarizm”, 5-ci fəsil',
          en: 'Mill cites it as Bentham’s dictum: Utilitarianism, ch. 5',
        },
        explain: {
          az: 'Sən ehtiyaca görə böldün və nəticəyə baxdın: qışın sonunda kim daha yaxşı olacaq? Utilitarizm burada ən güclü üzünü göstərir — soyuq hesab yox, ən zəifə ən çox kömək.\n\nAmma sual qalır: “ehtiyacı” kim ölçəcək? Kimsə özünü daha kasıb göstərəcək, kimsə inciyəcək. Rəqəm yaxşı köməkçidir, amma pis hakim ola bilər.',
          en: 'You divided by need and looked at the outcome: who will be better off at the end of winter? Here utilitarianism shows its best face — not cold maths, but the most help for the weakest.\n\nBut a question remains: who measures “need”? Some will pretend to be poorer, some will feel hurt. Numbers make good helpers but can make bad judges.',
        },
        think: {
          az: 'Ehtiyacı ədalətli şəkildə necə ölçmək olar?',
          en: 'How could need be measured fairly?',
        },
      },
      echo: {
        az: 'Kamal dayı siyahı yazmağa başlayır. Ən başda uşaqların adları. Bir qonşu narazı mızıldanır, amma razılaşır.',
        en: 'Mr Kamal starts a list. Children’s names come first. One neighbour mutters, but agrees.',
      },
    },
    {
      id: 'meeting-peace',
      text: {
        az: 'Rəfdən əvvəl bu həyətin küsülərini açaq. Kimin üzr borcu varsa, desin; kimin üzr eşitməsi lazımdırsa, eşitməyə çalışsın. Küsülü məhəllədə rəf işləməz.',
        en: 'Before the shelf, let’s untie the grudges in this courtyard. Whoever owes an apology, say it; whoever is owed one, try to hear it. A shelf won’t work in a neighbourhood full of grudges.',
      },
      next: 'ending',
      weights: { buddhist: 2, virtue: 1 },
      insight: {
        school: 'buddhist',
        philosopher: 'Budda',
        quote: {
          az: '“Məni təhqir etdi, məni incitdi” — bu fikri ürəyində saxlayanın nifrəti sönmür.',
          en: '“He insulted me, he hurt me” — in those who hold such thoughts, hatred never ends.',
        },
        kind: 'quote',
        source: {
          az: '“Dhammapada”, 3-cü beyt',
          en: 'Dhammapada, verse 3',
        },
        explain: {
          az: 'Sən ərzaqdan əvvəl ərzağın ətrafındakı ağrını gördün. Buddist baxışda əziyyətin kökü çox vaxt aclıq yox, kin və inaddır: “o mənə borcludur”, “o oğrudur”, “mən haqlıyam”. Bu düyün açılmasa, ən ədalətli qayda da davaya çevrilir.\n\nTəhlükəsi: barışığı məcbur etmək olmur. Kimsə üzr istəməsə, ac qalanlar gözləməlidirmi?',
          en: 'Before the food, you saw the pain around the food. In the Buddhist view, suffering often comes not from hunger but from grudges and stubbornness: “he owes me”, “he is a thief”, “I am right”. If that knot isn’t untied, even the fairest rule turns into a fight.\n\nThe danger: you can’t force reconciliation. If someone won’t apologise, should hungry people wait?',
        },
        think: {
          az: 'Kimi hələ də bağışlamamısan? Bu, kimə daha çox ağır gəlir — sənə, yoxsa ona?',
          en: 'Who haven’t you forgiven yet? Who does that weigh on more — you or them?',
        },
      },
      echo: {
        az: 'Uzun sükut. Sonra ilk addımı heç kimin gözləmədiyi adam atır. Hələ heç kim heç nə deməyib, amma həyət bir az isinib.',
        en: 'A long silence. Then the first step comes from the person nobody expected. Nobody has said a word yet, but the courtyard feels a little warmer.',
      },
    },
    {
      id: 'meeting-volunteer',
      text: {
        az: 'Mən hökm verməyəcəm — kömək edəcəm. Hər şənbə rəfi özüm dolduracam. Qərarı birlikdə verin, mən işimlə yanınızdayam.',
        en: 'I won’t pass judgment — I’ll help. Every Saturday I’ll fill the shelf myself. Decide together; I’ll be with you through my work.',
      },
      next: 'ending',
      weights: { virtue: 2, stoic: 1 },
      insight: {
        school: 'virtue',
        philosopher: 'Aristotel',
        quote: {
          az: 'İnsan təbiətcə cəmiyyət içində yaşayan varlıqdır.',
          en: 'Man is by nature a social animal.',
        },
        kind: 'paraphrase',
        source: {
          az: 'Aristotel, “Siyasət”, I.2 — sözbəsöz: insan təbiətcə polis (şəhər-dövlət) varlığıdır',
          en: 'Aristotle, Politics, I.2 — literally: a human being is by nature a creature of the polis (city-state)',
        },
        explain: {
          az: 'Sən hakim olmaq əvəzinə cəmiyyətin bir parçası olmağı seçdin. Aristotel deyirdi: xarakter tənhalıqda yox, insanların arasında formalaşır. Yaxşı həyat bir böyük qərar deyil — hər həftə doldurulan rəfdir.\n\nAmma məhəllə səndən qərar istəmişdi. Bəzən təvazökarlıq da məsuliyyətdən qaçmaq ola bilər.',
          en: 'Instead of being the judge, you chose to be part of the community. Aristotle said character is formed among people, not alone. A good life is not one big decision — it is a shelf filled every week.\n\nBut the neighbourhood asked you for a decision. Sometimes modesty can also be a way of dodging responsibility.',
        },
        think: {
          az: 'Sən hansı icmanın — ailə, sinif, məhəllə — bir parçasısan? Ona nə verirsən?',
          en: 'Which community — family, class, neighbourhood — are you part of? What do you give it?',
        },
      },
      echo: {
        az: 'Kamal dayı təəccüblə baxır, sonra sənə bir qutu uzadır: “Onda şənbə səhər birinci qutu səndən.”',
        en: 'Mr Kamal looks surprised, then hands you a box: “Then on Saturday morning, the first box is yours.”',
      },
    },
    {
      id: 'meeting-vote',
      text: {
        az: 'Mən sizin yerinizə seçməyəcəm. Hər kəs fikrini desin, sonra səsverməyə qoyaq. Qərar hamınızındır — sonra heç kim “məni məcbur etdilər” deməsin.',
        en: 'I won’t choose for you. Everyone speaks, then we vote. The decision belongs to all of you — and afterwards nobody gets to say “they made me.”',
      },
      next: 'ending',
      weights: { existential: 2, stoic: 1 },
      insight: {
        school: 'existential',
        philosopher: 'Sartre',
        quote: {
          az: 'İnsan azad olmağa məhkumdur.',
          en: 'Man is condemned to be free.',
        },
        kind: 'quote',
        source: {
          az: 'Sartr, “Ekzistensializm humanizmdir” (1946)',
          en: 'Sartre, Existentialism Is a Humanism (1946)',
        },
        explain: {
          az: 'Sən qərarı insanlara qaytardın. Sartre deyərdi: azadlıqdan qaçmaq olmur — onu başqasına ötürmək də bir seçimdir. Sən insanları öz qərarlarının müəllifi etdin, bəhanəsiz.\n\nZəif yeri: ac insan sakit müzakirə etmir. Səsi uca olan çox alacaq, utancaq olan az. Azadlıq hamıya bərabər paylanmır — bunu da görməlisən.',
          en: 'You handed the decision back to the people. Sartre would say: you can’t escape freedom — handing it to someone else is also a choice. You made people the authors of their own decision, with no excuses.\n\nThe weak spot: hungry people don’t debate calmly. The loud get more, the shy get less. Freedom isn’t shared out equally — you have to see that too.',
        },
        think: {
          az: 'Səsvermə həmişə ədalətli nəticə verirmi?',
          en: 'Does voting always produce a fair result?',
        },
      },
      echo: {
        az: 'Bir anlıq sükut. Sonra bir qadın danışmağa başlayır, sonra başqası. Səs-küy artır. Bu, sənin qərarın deyil. Onlarındır.',
        en: 'A moment of silence. Then one woman starts speaking, then another. The noise grows. This isn’t your decision. It’s theirs.',
      },
    },
    {
      id: 'meeting-murad',
      // Only if Murad has already taken responsibility on this road.
      when: ['cast-murad', 'owner-help'],
      text: {
        az: 'Rəfi Murad idarə etsin, Rauf da yanında. Bir vaxt marketdən götürən uşaq indi rəfə cavabdeh olsun. Etibar görmədən etibarlı olmaq çətindir.',
        en: 'Let Murad run the shelf, with Rauf beside him. The boy who once took from the shop can now answer for the shelf. It’s hard to become trustworthy without being trusted.',
      },
      next: 'ending',
      weights: { virtue: 2, existential: 1 },
      insight: {
        school: 'virtue',
        philosopher: 'Aristotel',
        quote: {
          az: 'Fəzilətləri əvvəlcə onları icra etməklə qazanırıq — sənətlərdə olduğu kimi.',
          en: 'The virtues we get by first exercising them, as also happens in the case of the arts.',
        },
        kind: 'quote',
        source: {
          az: 'Aristotel, “Nikomax etikası”, II.1',
          en: 'Aristotle, Nicomachean Ethics, II.1',
        },
        explain: {
          az: 'Aristotelə görə insan dürüstlüyü kitabdan öyrənmir — onu edərək öyrənir, necə ki bənna tikə-tikə bənna olur. Sən Murada keçmişinə görə yox, olacağı insana görə məsuliyyət verdin.\n\nRisk açıqdır: bəziləri bunu oğurluğa mükafat sayacaq, və on üç yaşlı uşağın çiyninə bütün həyətin gözü düşür. Etibar həm hədiyyədir, həm yük.',
          en: 'For Aristotle, a person doesn’t learn honesty from a book — they learn it by doing, just as builders become builders by building. You gave Murad responsibility not because of his past but for the sake of the person he could become.\n\nThe risk is plain: some will see it as rewarding theft, and the whole courtyard’s eyes now rest on a thirteen-year-old. Trust is a gift and a weight.',
        },
        think: {
          az: 'Səhv etmiş insana ikinci şans nə vaxt ədalətlidir — və kimə qarşı?',
          en: 'When is a second chance fair — and fair to whom?',
        },
      },
      echo: {
        az: 'Həyətdə pıçıltı gəzir. Tofiq müəllim qaşlarını çatır. Murad qızarır, sonra açarı alır. Əli bir az titrəyir.',
        en: 'A murmur runs round the courtyard. Mr Tofig frowns. Murad goes red, then takes the key. His hand trembles a little.',
      },
    },
  ],
}
