import type { Scene } from './types'

/*
 * Chapter V — what the earlier choices did to people.
 *
 * Every chapter-IV scene has its own aftermath, because the roads really do
 * differ: a broken arm (cast), an old credit book (ledger), a rule broken out
 * of kindness (bread), and a person who was left waiting (stairs).
 * The `memory` lines in front of each scene say how things stand on *your*
 * road; the choices are written so that each one is defensible on every road.
 */
export const aftermath: Scene[] = [
  // ───────────────────────────── V-A1 (joined the theft; Rauf was hurt)
  {
    id: 'cast',
    step: 5,
    image: 'cast',
    chapter: { az: 'V · Gips', en: 'V · The cast' },
    title: { az: 'Altı həftə', en: 'Six weeks' },
    memory: [
      {
        when: ['night-stay'],
        text: {
          az: 'O gün təcili yardıma hər şeyi danışdın. Kamal dayı polisə getmədi: “Uşaq qaçdı, böyük qaldı. Böyükdən soruşaram,” dedi. Murad isə iki gündür pilləkəndə yanından keçəndə dişinin altından deyir: “Sən məni satdın.”',
          en: 'That day you told the paramedics everything. Mr Kamal didn’t go to the police: “The child ran, the grown-up stayed. I’ll take it up with the grown-up,” he said. For two days now, whenever Murad passes you on the stairs, he mutters: “You sold me out.”',
        },
      },
      {
        when: ['night-run'],
        text: {
          az: 'Heç kim bilmir ki, o gün sən də orada idin. Kamal dayı Raufa deyib: “Döşəmə yaş idi, sən də baxmadın.”',
          en: 'Nobody knows you were there that day. Mr Kamal told Rauf: “The floor was wet, and you didn’t look.”',
        },
      },
      {
        when: ['night-split'],
        text: {
          az: 'Rauf o gün yanında qalan üzü unutmayıb. Səni qapıda görən kimi soruşur: “O uşaq kim idi? Sən bilirsən.” Sən cavab vermirsən. O da israr etmir — hələlik.',
          en: 'Rauf hasn’t forgotten the face that stayed with him that day. As soon as he sees you at the door he asks: “Who was that kid? You know.” You don’t answer. He doesn’t push — not yet.',
        },
      },
    ],
    body: {
      az: 'İki həftə keçib. Raufun qolu gipsdədir, altı həftə işləyə bilməyəcək. Marketdə rəsmi müqaviləsi yoxdur: işləmədiyi gün pul da yoxdur. Kamal dayı onun yerinə müvəqqəti başqasını götürüb.\n\nRaufun evi Muradgilin binasından iki küçə aralıdır. Mətbəxdə beş yaşlı qızı Aysu boyama kitabını rəngləyir. Rauf tək əli ilə çay dəmləməyə çalışır, çaynikin qapağı iki dəfə yerə düşür.\n\n“Kamal dayı deyir, dərmanın pulunu da mən ödəməliyəm. Mal mənim növbəmdə itib,” deyir. “Mən uşağı qovurdum, vəssalam. Döşəmənin yaş olduğunu bilmirdim.”',
      en: 'Two weeks have passed. Rauf’s arm is in a cast; he can’t work for six weeks. He has no proper contract at the shop: no work, no pay. Mr Kamal has hired someone else for now.\n\nRauf lives two streets from Murad’s building. In the kitchen his five-year-old daughter Aysu is colouring a picture book. Rauf is trying to make tea with one hand; the teapot lid falls to the floor twice.\n\n“Mr Kamal says I should pay for the medicine too. It went missing on my shift,” he says. “I was just chasing a kid. I didn’t know the floor was wet.”',
    },
    prompt: {
      az: 'Sual: dərman Səbinə xalaya çatdı. Bunun qiymətini isə başqası ödəyir.',
      en: 'Sual: the medicine reached Sabina. Someone else is paying for it.',
    },
    choices: [
      {
        id: 'cast-own',
        text: {
          az: 'Öz payımı Raufa açıq danışıram və itirdiyi maaşın bir hissəsini öz pulumdan ödəməyi təklif edirəm. O gün mən də orada idim.',
          en: 'I tell Rauf my part openly and offer to cover some of his lost pay from my own money. I was there that day too.',
        },
        next: 'eve',
        weights: { virtue: 2, kantian: 1 },
        insight: {
          school: 'virtue',
          philosopher: 'Aristotel',
          quote: {
            az: 'Yaxşı olmaq da, pis olmaq da bizim əlimizdədir.',
            en: 'Virtue is in our power, and so too is vice.',
          },
          kind: 'paraphrase',
          source: {
            az: 'Aristotel, “Nikomax etikası”, III.5',
            en: 'Aristotle, Nicomachean Ethics, III.5',
          },
          explain: {
            az: 'Aristotel könüllü hərəkətlə məcburi hərəkəti ayırırdı. Kimsə səni itələsə, günah onundur. Amma sən öz ayağınla marketə getdin — bu sənin hərəkətin idi, nəticəsi də qismən sənindir.\n\nSən zərəri “Muradın işi”, “döşəmənin günahı” deyə bölüşdürmədin, öz payını götürdün. Sual qalır: pul təklif etmək bağışlanma istəməkdir, yoxsa borcu ödəmək?',
            en: 'Aristotle separated voluntary acts from forced ones. If someone pushes you, the fault is theirs. But you walked into the shop on your own feet — that was your act, and part of its result is yours.\n\nYou didn’t divide the harm into “Murad’s doing” and “the wet floor’s fault”; you took your share. A question remains: is offering money a way of asking forgiveness, or of paying a debt?',
          },
          think: {
            az: 'Səhvin nəticəsini ödəmək onu düzəldirmi?',
            en: 'Does paying for a mistake’s consequences undo it?',
          },
        },
        echo: {
          az: 'Rauf uzun müddət susur. Sonra deyir: “Pulunu saxla. Mənə lazım olan — bir daha belə olmamasıdır.” Amma Aysunun ayaqqabısı köhnədir. Bunu ikiniz də görürsünüz.',
          en: 'Rauf is silent for a long time. Then: “Keep your money. What I need is for this never to happen again.” But Aysu’s shoes are worn through. You both see it.',
        },
      },
      {
        id: 'cast-collect',
        text: {
          az: 'Qonşulardan Rauf üçün sakitcə pul yığıram. Kimin günahkar olduğunu indi araşdırmaq onun evinə çörək gətirməz.',
          en: 'I quietly collect money for Rauf from the neighbours. Working out who is to blame right now won’t put bread on his table.',
        },
        next: 'eve',
        weights: { utilitarian: 2, buddhist: 1 },
        insight: {
          school: 'utilitarian',
          philosopher: 'Peter Singer',
          quote: {
            az: 'Pis bir şeyin qarşısını, müqayisə oluna biləcək əxlaqi əhəmiyyətli bir şeyi qurban vermədən ala biliriksə, almalıyıq.',
            en: 'If it is in our power to prevent something bad from happening, without thereby sacrificing anything of comparable moral importance, we ought, morally, to do it.',
          },
          kind: 'quote',
          source: {
            az: 'Piter Sinqer, “Aclıq, rifah və əxlaq” (1972)',
            en: 'Peter Singer, “Famine, Affluence, and Morality” (1972)',
          },
          explain: {
            az: 'Müasir utilitarist Piter Sinqer deyir: ağrının qarşısını ala bilirsənsə və bunun üçün eyni dərəcədə vacib bir şeydən keçmirsənsə, borclusan. Kimin günahkar olduğu sualı vacibdir, amma Aysunun ayaqqabısını gözlətməməlidir.\n\nZəif yeri: sən kömək etdin, amma hekayənin sənə aid hissəsini danışmadın. Yaxşı nəticə həqiqəti əvəz edirmi?',
            en: 'The modern utilitarian Peter Singer says: if you can prevent suffering without giving up something equally important, you are obliged to. Who is to blame matters — but it shouldn’t keep Aysu waiting for shoes.\n\nThe weak spot: you helped, but you left your own part of the story untold. Can a good outcome stand in for the truth?',
          },
          think: {
            az: 'Kömək edəndə nəyisə gizlətmək köməyi azaldırmı?',
            en: 'Does hiding something while you help make the help smaller?',
          },
        },
        echo: {
          az: 'Bir həftəyə yığılan pul Raufun bir aylıq maaşı qədərdir. Rauf zərfi götürür, sonra soruşur: “Bunu niyə edirsən? Sənə nə dəxli var?” Düz cavab verməyə hazır deyilsən.',
          en: 'In a week the neighbours give about a month of Rauf’s pay. He takes the envelope, then asks: “Why are you doing this? What’s it to you?” You aren’t ready to answer honestly.',
        },
      },
      {
        id: 'cast-murad',
        text: {
          az: 'Muradı tapıb deyirəm: “Raufla sən danış. Mən sənin yerinə danışmayacam.” Bu onun hərəkəti idi, cavabı da onundur.',
          en: 'I find Murad and tell him: “You talk to Rauf. I won’t speak for you.” It was his act; the answer is his too.',
        },
        next: 'eve',
        weights: { existential: 2, virtue: 1 },
        insight: {
          school: 'existential',
          philosopher: 'Sartre',
          quote: {
            az: 'İnsan nədirsə, ona görə məsuliyyət daşıyır.',
            en: 'Man is responsible for what he is.',
          },
          kind: 'paraphrase',
          source: {
            az: 'Sartr, “Ekzistensializm humanizmdir” (1946)',
            en: 'Sartre, Existentialism Is a Humanism (1946)',
          },
          explain: {
            az: 'Sartra görə heç kim öz hərəkətini başqasına ötürə bilməz — on üç yaşında da. Sən Muradı uşaq kimi qorumadın, insan kimi ciddi qəbul etdin: “bu sənin seçimin idi.”\n\nBunun riski var. On üç yaşlı uşağın üzərinə böyük yük qoymaq ədalətlidirmi? Onun kasıblığı, anasının xəstəliyi də onun seçiminin içində idi.',
            en: 'For Sartre, nobody can hand their act over to someone else — not even at thirteen. You didn’t shield Murad like a child; you took him seriously as a person: “this was your choice.”\n\nThere is a risk. Is it fair to put such a weight on a thirteen-year-old? His poverty and his mother’s illness were inside his choice too.',
          },
          think: {
            az: 'Neçə yaşından insan öz seçiminə tam cavabdeh olur?',
            en: 'At what age is a person fully answerable for their choices?',
          },
        },
        echo: {
          az: 'Murad bir gün gecikir, sonra gəlir. Raufun qapısında uzun susur. Sonra deyir: “Qolunu mən sındırmamışam. Amma mən qaçmasaydım, sən də qaçmazdın.” Rauf gülmür də, qovmur da. “Gəl, çantaları daşımağa kömək elə. Bir əlim yoxdur,” deyir.',
          en: 'Murad is a day late, but he comes. At Rauf’s door he says nothing for a long time. Then: “I didn’t break your arm. But if I hadn’t run, you wouldn’t have run either.” Rauf doesn’t laugh, and doesn’t send him away. “Come and help me carry the shopping. I’m one hand short,” he says.',
        },
      },
    ],
  },

  // ───────────────────────────── V-A2 (refused the theft; Mr Kamal)
  {
    id: 'ledger',
    step: 5,
    image: 'ledger',
    chapter: { az: 'V · Nisyə dəftəri', en: 'V · The credit book' },
    title: { az: 'Köhnə dəftər', en: 'The old notebook' },
    memory: [
      {
        when: ['owner-name'],
        text: {
          az: 'Kamal dayı sözünü tutub — polisə getməyib, Səbinə xala ilə danışıb. Amma o gündən Səbinə xala marketə girmir. Çörəyi qonşu qızı alır. Murad isə səninlə salamlaşmır.',
          en: 'Mr Kamal kept his word — no police; he talked to Sabina. But since that day Sabina won’t set foot in the shop. A neighbour’s girl buys her bread. And Murad won’t say hello to you.',
        },
      },
      {
        when: ['owner-silent'],
        text: {
          az: 'Oğurluq dayanıb — ya Murad qorxub, ya da başqa yol tapıb. Bilmirsən. Kamal dayı sənə soyuq salam verir, amma bu gün özü səni çağırıb.',
          en: 'The stealing has stopped — either Murad got scared, or he found another way. You don’t know which. Mr Kamal greets you coolly, but today he sent for you himself.',
        },
      },
      {
        when: ['owner-help'],
        text: {
          az: 'Üç şənbədir marketdəsən. Kamal dayı sözünü tutub: hər həftə Muradgilə bir zənbil gedir, Murad da bəzən gəlib qutu daşıyır. Amma dünən üçüncü mərtəbədən Nərgiz soruşdu: “Bəs bizə niyə yox? Mənim də iki uşağım var.”',
          en: 'You’ve worked three Saturdays at the shop. Mr Kamal kept his word: every week a basket goes to Murad’s family, and Murad sometimes comes to carry boxes. But yesterday Nargiz from the third floor asked: “Why them and not us? I have two children too.”',
        },
      },
    ],
    body: {
      az: 'Kamal dayı piştaxtanın altından üzü cırılmış köhnə bir dəftər çıxarır. Səhifələrdə soyadlar, rəqəmlər, tarixlər: 1994, 1995, 1996.\n\n“Nisyə dəftəridir,” deyir. “O illərdə yarı məhəllə borca yazılırdı. Kimi qaytardı, kimi köçüb getdi. Sonra dəftəri bağladım. Kimə yox desəm, düşmən olurdu. Kimə hə desəm, o biri inciyirdi.”\n\nBarmağını bir sətrin üstünə qoyur. Səbinə xalanın atasının adıdır. Borcun yanında köhnə mürəkkəblə yazılıb: “qaytarıldı.”\n\n“İndi fikirləşirəm: yenə açım? Səbinəyə yazım? Bəs o biri qonşular? Metronun yanındakı supermarket heç kimə nisyə vermir. Mən versəm, hamı gələcək. Mən də varlı adam deyiləm, bala.”',
      en: 'Mr Kamal pulls an old notebook with a torn cover from under the counter. On its pages: surnames, sums, dates — 1994, 1995, 1996.\n\n“My credit book,” he says. “Back in those years half the neighbourhood bought on credit. Some paid back, some moved away. Then I closed the book. Whoever I said no to became my enemy. Whoever I said yes to, the next one took offence.”\n\nHe puts his finger on a line. It is Sabina’s father’s name. Next to the debt, in old ink: “repaid.”\n\n“Now I’m thinking: should I open it again? Put Sabina in it? And the other neighbours? That supermarket by the metro gives nobody credit. If I do, everyone will come. I’m not a rich man, son.”',
    },
    prompt: {
      az: 'Kamal dayı dəftəri sənə tərəf çevirir: “Sən olsan, nə edərdin?”',
      en: 'Mr Kamal turns the notebook towards you: “What would you do?”',
    },
    choices: [
      {
        id: 'ledger-open',
        text: {
          az: 'Dəftəri ehtiyacı olan hər kəs üçün açsın, eyni yazılı şərtlərlə: ayda bu qədər, bu müddətə. Kimin üzü olursa olsun, qayda eyni olsun.',
          en: 'Open the book to anyone in need, on the same written terms: this much a month, for this long. Whoever’s face it is, the rule stays the same.',
        },
        next: 'eve',
        weights: { kantian: 2, virtue: 1 },
        insight: {
          school: 'kantian',
          philosopher: 'Kant',
          quote: {
            az: 'Gücün çatdığı qədər ehtiyacı olana kömək etmək, əvəzində heç nə gözləmədən, hər kəsin borcudur.',
            en: 'To help others in need according to one’s means, without hoping for anything in return, is everyone’s duty.',
          },
          kind: 'paraphrase',
          source: {
            az: 'Kant, “Əxlaq metafizikası”, Fəzilət təlimi (1797), §30, 6:453',
            en: 'Kant, The Metaphysics of Morals, Doctrine of Virtue (1797), §30, 6:453',
          },
          explain: {
            az: 'Kant kömək etməyi borc sayırdı, amma bir şərtlə: kömək edən o birini özündən asılı vəziyyətə salmamalıdır. Hamı üçün eyni yazılı şərt bunun bir yoludur: heç kim “mənə xüsusi lütf etdilər” deyə borclu hiss etmir.\n\nZəif yeri “gücün çatdığı qədər” sözündədir. Kamal dayının gücü hamıya çatmaya bilər. Onda qayda ədalətli qalır, amma rəf boşalır.',
            en: 'Kant held helping to be a duty — with one condition: the helper must not put the other person in his debt. The same written terms for everyone is one way to do that: nobody has to feel they received a special favour.\n\nThe weak spot is in “according to one’s means”. Mr Kamal’s means may not stretch to everyone. Then the rule stays fair, and the shelf runs empty.',
          },
          think: {
            az: 'Kömək nə vaxt insanı alçaldır?',
            en: 'When does help humiliate the person who receives it?',
          },
        },
        echo: {
          az: 'Kamal dayı qələmi götürür, yeni səhifənin başına şərtləri yazır. Altdakı sətirlər boşdur. “Görək kim birinci gələcək,” deyir.',
          en: 'Mr Kamal picks up a pen and writes the terms at the top of a fresh page. The lines below are empty. “Let’s see who comes first,” he says.',
        },
      },
      {
        id: 'ledger-sabina',
        text: {
          az: 'Hələlik yalnız Səbinə xalaya, səssizcə. Ən çox ehtiyacı olan odur. Ümumi qaydanı sonra fikirləşərik.',
          en: 'Only Sabina for now, quietly. She needs it most. We can think about a general rule later.',
        },
        next: 'eve',
        weights: { buddhist: 2, utilitarian: 1 },
        insight: {
          school: 'buddhist',
          philosopher: 'Şantideva',
          quote: {
            az: 'Xəstələr üçün dərman və həkim olum.',
            en: 'May I be the medicine and the physician for the sick.',
          },
          kind: 'paraphrase',
          source: {
            az: 'Şantideva, “Bodhisattva yoluna giriş” (Bodhiçaryavatara), III.7',
            en: 'Shantideva, The Way of the Bodhisattva (Bodhicaryavatara), III.7',
          },
          explain: {
            az: 'VIII əsrin hind buddist rahibi Şantideva mərhəməti ən yaxındakı ağrıdan başlayan iş kimi təsvir edirdi: qarşındakı xəstəyə dərman ol. Sən siyasət yox, bir insanın qışı haqqında düşündün.\n\nAmma səssiz kömək görünəndə başqa sual doğur: “Niyə ona olar, bizə yox?” Mərhəmət birinə yönələndə o birinin incikliyi də ağrıdır.',
            en: 'Shantideva, an eighth-century Indian Buddhist monk, described compassion as work that begins with the nearest pain: be medicine for the sick person in front of you. You thought not about a policy but about one person’s winter.\n\nBut quiet help, once noticed, raises another question: “Why her and not us?” When compassion turns towards one person, another person’s resentment is pain too.',
          },
          think: {
            az: 'Birinə xüsusi kömək başqasına qarşı haqsızlıqdırmı?',
            en: 'Is special help for one person unfair to another?',
          },
        },
        echo: {
          az: 'Kamal dayı başını yelləyir. Bir həftə sonra Nərgiz Səbinə xalanın zənbilini pilləkəndə görür. Səs-küy düşür: “Demək, bəzilərinə olar?”',
          en: 'Mr Kamal nods. A week later Nargiz sees Sabina’s basket on the stairs. Voices rise: “So it’s allowed for some people?”',
        },
      },
      {
        id: 'ledger-ask',
        text: {
          az: 'Səbinə xalanın yerinə qərar verməyək. Gedib özündən soruşaq: nisyə istəyir, yoxsa yox? Bu onun borcu, onun adı olacaq.',
          en: 'Let’s not decide for Sabina. Let’s go and ask her: does she want credit or not? It will be her debt, and her name.',
        },
        next: 'eve',
        weights: { existential: 2, virtue: 1 },
        insight: {
          school: 'existential',
          philosopher: 'Beauvoir',
          quote: {
            az: 'Özünü azad istəmək başqalarını da azad istəmək deməkdir.',
            en: 'To will oneself free is also to will others free.',
          },
          kind: 'quote',
          source: {
            az: 'Simona de Bovuar, “Qeyri-müəyyənlik etikası” (1947)',
            en: 'Simone de Beauvoir, The Ethics of Ambiguity (1947)',
          },
          explain: {
            az: 'Fransız filosofu Simona de Bovuar deyirdi: azadlıq tək-tək olmur. Mənim azadlığım səninkini ciddi qəbul etməyi tələb edir. Səbinə xala xəstədir, kasıbdır — amma qərarı onun əlindən almaq onu bir daha kiçiltmək olardı.\n\nRiski də var: yorğun, utanan insan “yox” deyə bilər, hətta ehtiyacı olanda. Onda onun azadlığına hörmət uşaqların ac qalmasına icazə vermək demək ola bilər.',
            en: 'The French philosopher Simone de Beauvoir said freedom doesn’t come one person at a time. My freedom requires taking yours seriously. Sabina is ill and poor — but taking the decision out of her hands would make her smaller once more.\n\nThere is a risk: a tired, ashamed person may say “no” even when she needs help. Then respecting her freedom might mean letting her children go hungry.',
          },
          think: {
            az: 'Kiminsə yerinə qərar vermək nə vaxt qayğıdır, nə vaxt hörmətsizlik?',
            en: 'When is deciding for someone care, and when is it disrespect?',
          },
        },
        echo: {
          az: 'Səbinə xala qapını yarıaçıq saxlayır. Uzun susur, sonra deyir: “Nisyə yox. Kamal dayıya de ki, sağalanda gəlib kassada işləyərəm. Borcumu belə qaytararam.” Kamal dayı bunu eşidəndə qaşlarını qaldırır: “Atası da belə idi.”',
          en: 'Sabina keeps the door half open. She is silent for a long time, then says: “Not credit. Tell Mr Kamal that when I’m better I’ll come and work the till. That’s how I’ll pay.” When Mr Kamal hears it, he raises his eyebrows: “Her father was just the same.”',
        },
      },
    ],
  },

  // ───────────────────────────── V-B (told the truth; a rule broken out of kindness)
  {
    id: 'bread',
    step: 5,
    image: 'bread',
    chapter: { az: 'V · Silinmiş çörək', en: 'V · Written-off bread' },
    title: { az: 'Gecə saat on birdə', en: 'Eleven at night' },
    memory: [
      {
        when: ['statement-sign'],
        text: {
          az: 'İmzaladığın vərəqdən sonra Murad marketə buraxılmır. Çörəyi indi metronun yanındakı supermarketdən alır — piyada, iyirmi dəqiqə.',
          en: 'Since the statement you signed, Murad isn’t allowed in the shop. He buys bread at the supermarket by the metro now — twenty minutes on foot.',
        },
      },
      {
        when: ['statement-fact'],
        text: {
          az: 'Yazdığın vərəqdə “oğru” sözü yoxdur. Kamal dayı polisə getməyib, amma Muradı kassanın yanına buraxmır — onu görəndə gözləri ilə izləyir.',
          en: 'The word “thief” isn’t on the sheet you wrote. Mr Kamal didn’t go to the police, but he keeps Murad away from the till — he follows him with his eyes.',
        },
      },
      {
        when: ['pharmacy-same'],
        text: {
          az: 'Kamal dayı səni “yeganə düz şahid” adlandırır. Bu həftə səndən xahiş edib ki, axşamlar anbarın siyahısına baxasan. Pulunu da verir.',
          en: 'Mr Kamal calls you “the only honest witness”. This week he asked you to check the stockroom list in the evenings. He pays you for it.',
        },
      },
      {
        when: ['pharmacy-bend'],
        text: {
          az: 'Kamal dayı o gündən səninlə az danışır. Amma Rauf sənə başqa gözlə baxır — o gün Leyla xalanı buraxmağı sən istəmişdin.',
          en: 'Since that day Mr Kamal barely talks to you. But Rauf looks at you differently — you were the one who asked them to let Leyla go.',
        },
      },
      {
        when: ['pharmacy-pay'],
        text: {
          az: 'Leyla xala hər həftə qapına gəlir, insulinin pulunu beş-on manat qaytarır. Sən “lazım deyil” deyirsən. O isə hər dəfə daha az danışır.',
          en: 'Every week Leyla comes to your door and pays back five or ten manat of the insulin money. You say “there’s no need”. Each time, she says less.',
        },
      },
    ],
    body: {
      az: 'Gecə saat on birdir. Marketin yanından keçirsən. Arxa qapının qaranlığında Raufu görürsən, əlində torba. Torbada bu günün “silinmiş” çörəkləri var: vaxtı keçməyə bir gün qalıb, qaydaya görə atılmalıdır.\n\nRauf torbanı Səbinə xalanın qapısının dəstəyindən asır, zəngi basmadan geri çəkilir. Səni görəndə donur.\n\n“İki həftədir belə edirəm,” deyir. “Onsuz da zibilə gedəcəkdi. Keçən il bir müştəri köhnə kolbasadan zəhərlənmişdi, müfəttiş gəlmişdi. O vaxtdan qayda sərtdir: silinən hər şey yazılır və atılır. Kamal dayı bilsə, məni qovar.”\n\nBir az susur. “O uşağı mən tutdum. Sonra gəlib evlərinə baxdım. Sən düz adamsan. Kamal dayıya deyəcəksən?”',
      en: 'It is eleven at night. You walk past the shop. In the dark by the back door you see Rauf with a bag. In it is today’s “written-off” bread: a day from its date, so by the rules it must be thrown away.\n\nRauf hangs the bag on Sabina’s door handle and steps back without ringing. When he sees you, he freezes.\n\n“I’ve been doing this for two weeks,” he says. “It would go in the bin anyway. Last year a customer got food poisoning from old sausage, and an inspector came. Since then the rule is strict: everything written off gets logged and thrown out. If Mr Kamal finds out, he’ll sack me.”\n\nHe pauses. “I’m the one who caught that kid. Then I came and saw how they live. You’re an honest person. Are you going to tell Mr Kamal?”',
    },
    prompt: {
      az: 'Sual: Muradı tutan adam indi qaydanı onun üçün pozur.',
      en: 'Sual: the man who caught Murad is now breaking the rule for him.',
    },
    choices: [
      {
        id: 'bread-rule',
        text: {
          az: 'Kamal dayıya düzünü deyirəm. Amma Raufun adını cəza üçün yox, qaydanı dəyişmək üçün çəkirəm: silinən çörək açıq şəkildə, siyahı ilə ehtiyacı olana verilsin.',
          en: 'I tell Mr Kamal the truth. But I bring up Rauf not to get him punished — to change the rule: written-off bread should go openly, on a list, to people who need it.',
        },
        next: 'eve',
        weights: { kantian: 2, utilitarian: 1 },
        insight: {
          school: 'kantian',
          philosopher: 'John Rawls',
          quote: {
            az: 'Ədalət ictimai institutların birinci fəzilətidir, necə ki həqiqət düşüncə sistemlərinin.',
            en: 'Justice is the first virtue of social institutions, as truth is of systems of thought.',
          },
          kind: 'quote',
          source: {
            az: 'Con Rouls, “Ədalət nəzəriyyəsi” (1971), §1',
            en: 'John Rawls, A Theory of Justice (1971), §1',
          },
          tradition: {
            az: 'İctimai müqavilə — Kant ənənəsi',
            en: 'Social contract — the Kantian tradition',
          },
          explain: {
            az: 'Amerikalı filosof Con Rouls Kantın ideyasını cəmiyyətə tətbiq edirdi: ədalətsiz qayda gizli istisnalarla yaşamamalı, açıq şəkildə dəyişdirilməlidir. Sən Raufun gizli mərhəmətini açıq qaydaya çevirməyə çalışdın.\n\nAmma bunun qiyməti Raufdur: qayda dəyişənə qədər o, qaydanı pozan adam kimi görünəcək. Sənin düzlüyün onun etibarına başa gəlir.',
            en: 'The American philosopher John Rawls applied Kant’s idea to society: an unjust rule shouldn’t survive on hidden exceptions; it should be changed openly. You tried to turn Rauf’s secret kindness into an open rule.\n\nBut the cost falls on Rauf: until the rule changes, he is the man who broke it. Your honesty is paid for with his trust.',
          },
          think: {
            az: 'Pis qaydanı gizlicə pozmaq, yoxsa açıq şəkildə dəyişməyə çalışmaq?',
            en: 'Break a bad rule in secret, or try to change it in the open?',
          },
        },
        echo: {
          az: 'Kamal dayı əvvəl qızarır, sonra uzun-uzun dəftərə baxır. “Raufa töhmət,” deyir. “Qayda barədə isə... sabah bir də danışarıq.” Rauf səninlə üç gün danışmır.',
          en: 'Mr Kamal flushes red, then stares at his ledger for a long time. “Rauf gets a warning,” he says. “As for the rule... we’ll talk again tomorrow.” Rauf doesn’t speak to you for three days.',
        },
      },
      {
        id: 'bread-keep',
        text: {
          az: 'Heç nə görmədim. Atılacaq çörək ac qapıya gedir — burada zərər çəkən kimdir?',
          en: 'I saw nothing. Bread that would be binned goes to a hungry door — who exactly is harmed here?',
        },
        next: 'eve',
        weights: { utilitarian: 2, buddhist: 1 },
        insight: {
          school: 'utilitarian',
          philosopher: 'Bentham',
          quote: {
            az: 'Faydalılıq prinsipi hər hərəkəti, maraqları işə aid olanların xoşbəxtliyini artırıb-azaltmasına görə bəyənir və ya bəyənmir.',
            en: 'The principle of utility approves or disapproves of every action according to the tendency it appears to have to augment or diminish the happiness of the party whose interest is in question.',
          },
          kind: 'paraphrase',
          source: {
            az: 'Bentam, “Əxlaq və qanunvericiliyin prinsiplərinə giriş” (1789), I.2',
            en: 'Bentham, An Introduction to the Principles of Morals and Legislation (1789), I.2',
          },
          explain: {
            az: 'Bentam üçün sual sadədir: bu hərəkətdən kimin xoşbəxtliyi artır, kiminki azalır? Atılacaq çörək kiminsə süfrəsinə gedir; Kamal dayı heç nə itirmir. Hesab aydındır.\n\nAmma qayda boş yerə yaranmayıb: bir dəfə köhnə yemək kimisə zəhərləyib. Və bir də: sən indi Kamal dayının anbar siyahısına baxan adamsan. Susmaq sənin sözünün dəyərini də hesaba daxil edir.',
            en: 'For Bentham the question is simple: whose happiness does this act increase, whose does it reduce? Bread meant for the bin ends up on someone’s table; Mr Kamal loses nothing. The sum is clear.\n\nBut the rule didn’t come from nowhere: old food once made someone ill. And something else: silence puts the value of your own word into the sum as well.',
          },
          think: {
            az: 'Heç kimin zərər çəkmədiyi qayda pozuntusu olurmu?',
            en: 'Can a rule be broken with nobody harmed at all?',
          },
        },
        echo: {
          az: 'Rauf başını yelləyir. Sən evə gedirsən. Sabah Kamal dayı anbar siyahısını sənə uzadanda “silindi” sözünün yanında bir az çox dayanırsan.',
          en: 'Rauf nods. You go home. Tomorrow, when Mr Kamal hands you the stock list, your eyes rest a little too long on the word “written off”.',
        },
      },
      {
        id: 'bread-together',
        text: {
          az: 'Raufa deyirəm: “Sənin üçün yalan danışmaram, səni satmaram da. Sabah Kamal dayıya özün de — mən yanında olacam.”',
          en: 'I tell Rauf: “I won’t lie for you, and I won’t sell you out either. Tomorrow you tell Mr Kamal yourself — I’ll be there with you.”',
        },
        next: 'eve',
        weights: { virtue: 2, existential: 1 },
        insight: {
          school: 'virtue',
          philosopher: 'Aristotel',
          quote: {
            az: 'İnsaf qanunun düzəlişidir: qanun ümumi danışdığı üçün səhv etdiyi yerdə.',
            en: 'Equity is a correction of law where it is defective owing to its universality.',
          },
          kind: 'quote',
          source: {
            az: 'Aristotel, “Nikomax etikası”, V.10',
            en: 'Aristotle, Nicomachean Ethics, V.10',
          },
          explain: {
            az: 'Aristotel bilirdi ki, qanun ümumi yazılır və hər halı qabaqcadan görə bilmir. Onun cavabı “insaf” idi: qanunu yazan özü burada olsaydı, nə deyərdi? Zəhərlənmədən qorunmaq üçün yazılan qayda ac qapını görmək üçün yazılmayıb.\n\nSən Raufu nə gizlətdin, nə satdın — onu insafı açıq istəməyə çağırdın. Bu çətindir: qorxan adama “özün de” demək asandır, yanında durmaq çətin.',
            en: 'Aristotle knew that law is written in general terms and can’t foresee every case. His answer was “equity”: what would the lawmaker say if he were here? A rule written to prevent food poisoning wasn’t written with a hungry doorstep in mind.\n\nYou neither covered for Rauf nor sold him out — you asked him to seek equity in the open. That is hard: telling a frightened man “say it yourself” is easy; standing next to him is not.',
          },
          think: {
            az: 'Qaydanın ruhu ilə sözü toqquşanda hansına sadiq qalırsan?',
            en: 'When a rule’s spirit and its letter collide, which do you stay loyal to?',
          },
        },
        echo: {
          az: 'Səhər Rauf ofisin qapısında səni gözləyir. Kamal dayı dinləyir, sonra soruşur: “Niyə əvvəl demədin?” Rauf: “Qorxdum.” Kamal dayı dəftəri açır: “Onda yazaq. Silinən çörək — Səbinəgilə. Qəbzlə.” Amma bu ay Raufun mükafatı yoxdur.',
          en: 'In the morning Rauf is waiting for you at the office door. Mr Kamal listens, then asks: “Why didn’t you tell me before?” Rauf: “I was afraid.” Mr Kamal opens his ledger: “Then let’s write it down. Written-off bread — to Sabina’s. With a receipt.” But this month there is no bonus for Rauf.',
        },
      },
    ],
  },

  // ───────────────────────────── V-C (stayed quiet; someone was left waiting)
  {
    id: 'stairs',
    step: 5,
    image: 'stairs',
    chapter: { az: 'V · Pilləkən', en: 'V · The stairwell' },
    title: { az: 'Cavabsız mesaj', en: 'The unanswered message' },
    memory: [
      {
        when: ['calls-murad'],
        text: {
          az: 'Rauf işini itirib — indi gecələr taksi sürür. Bu gün pilləkəndə qarşına çıxan odur. “Mən səndən bir saat istəmişdim,” deyir. “Sən heç mesaj da yazmadın. Hamı o uşağın anasına yazığı gəlir. Bəs mənə kim kömək edir? Mənim də qızım var.”',
          en: 'Rauf lost his job — he drives a taxi at night now. Today he’s the one blocking your way on the stairs. “I asked you for one hour,” he says. “You didn’t even text. Everyone feels sorry for that kid’s mother. Who helps me? I have a daughter too.”',
        },
      },
      {
        when: ['calls-rauf'],
        text: {
          az: 'Rauf işini saxlayıb. Səbinə xala isə o gecə qonşuların maşınında xəstəxanaya gedib, dəhlizdə iki saat növbə gözləyib. Bu gün pilləkəndə qarşına çıxan Muraddır. “Sən deyirdin, mənimlə danışacaqsan,” deyir. “Danışmadın. Sonra anam yıxılanda iş seçdin.”',
          en: 'Rauf kept his job. But that night Sabina went to hospital in a neighbour’s car and waited two hours in the corridor. Today it’s Murad blocking your way on the stairs. “You said you’d talk to me,” he says. “You didn’t. Then when Mum collapsed, you picked a job.”',
        },
      },
      {
        when: ['calls-both'],
        text: {
          az: 'O gecə xəstəxanaya gec çatdın, səhər ofisə yuxusuz getdin. Rauf sınaq müddətinə salınıb. Murad deyir ki, sən gələndə anası artıq palatada idi. Bu gün pilləkəndə ikisi də var. Rauf: “Yarımçıq şahid oldun.” Murad: “Yarımçıq gəldin.”',
          en: 'That night you reached the hospital late, and went to the office in the morning without sleep. Rauf has been put on probation. Murad says that by the time you arrived, his mother was already on the ward. Today they are both on the stairs. Rauf: “You were half a witness.” Murad: “You half came.”',
        },
      },
      {
        when: ['tea-limit'],
        at: 'end',
        text: {
          az: 'Nənənin sualı yadına düşür: sərhədi kim çəkir?',
          en: 'Your grandmother’s question comes back to you: who draws the line?',
        },
      },
    ],
    body: {
      az: 'Bir həftə keçib. Binanın pilləkəni soyuqdur, lampası yanıb-sönür. Əlində çörək torbası var, yuxarı qalxmaq istəyirsən. Amma yol bağlıdır — səndən cavab gözləyirlər.\n\nSən o gecəni bir cür xatırlayırsan: iki zəng, bir maşın, bir qərar. Onlar o gecəni başqa cür xatırlayır.',
      en: 'A week has passed. The stairwell is cold; its bulb flickers. You’re carrying a bag of bread and want to go up. But the way is blocked — they are waiting for your answer.\n\nYou remember that night one way: two calls, one car, one decision. They remember it another way.',
    },
    prompt: {
      az: 'Nə deyirsən?',
      en: 'What do you say?',
    },
    choices: [
      {
        id: 'stairs-sorry',
        text: {
          az: 'Bəhanəsiz üzr istəyirəm. Sonra soruşuram: “İndi nəyi düzəldə bilərəm? Sən de.”',
          en: 'I apologise without excuses. Then I ask: “What can I put right now? You tell me.”',
        },
        next: 'eve',
        weights: { virtue: 2, buddhist: 1 },
        insight: {
          school: 'virtue',
          philosopher: 'Aristotel',
          quote: {
            az: 'Lazım olan vaxtda, lazım olan şeyə, lazım olan insana, lazım olan səbəblə və lazım olan şəkildə hiss etmək — orta və ən yaxşı olan budur.',
            en: 'To feel them at the right times, about the right things, towards the right people, for the right end, and in the right way, is the intermediate and the best.',
          },
          kind: 'paraphrase',
          source: {
            az: 'Aristotel, “Nikomax etikası”, II.6',
            en: 'Aristotle, Nicomachean Ethics, II.6',
          },
          explain: {
            az: 'Aristotelə görə fəzilət təkcə düzgün hərəkət deyil, düzgün hissdir: lazım olan insana, lazım olan qədər. Üzr istəmək burada hissin düzgün ünvanı idi — sən özünü müdafiə etmədin, qarşındakının itkisini gördün.\n\nAmma üzr bir sualla bitdi: “nəyi düzəldə bilərəm?” Bəzən cavab “heç nəyi” olur. Onda üzr kimin üçündür?',
            en: 'For Aristotle, virtue isn’t only right action but right feeling: towards the right person, in the right measure. An apology was the right address for the feeling here — you didn’t defend yourself; you saw the other person’s loss.\n\nBut the apology ended with a question: “what can I put right?” Sometimes the answer is “nothing”. Then who is the apology for?',
          },
          think: {
            az: 'Üzr istəmək nəyi dəyişir — keçmişi, yoxsa münasibəti?',
            en: 'What does an apology change — the past, or the relationship?',
          },
        },
        echo: {
          az: 'Cavab dərhal gəlmir. Sonra: “Bilmirəm. Amma soruşdun — bu da bir şeydir.” Yol açılır. Hələ bağışlanmamısan, amma qapı da bağlanmayıb.',
          en: 'The answer doesn’t come at once. Then: “I don’t know. But you asked — that’s something.” The way opens. You haven’t been forgiven yet, but the door hasn’t closed either.',
        },
      },
      {
        id: 'stairs-stand',
        text: {
          az: 'Onların ağrısını inkar etmirəm. Amma düzünü deyirəm: “O gecə yenə təkrarlansa, bəlkə yenə belə edərdim. Bunu səndən gizlətməyəcəm.”',
          en: 'I don’t deny their hurt. But I tell the truth: “If that night came again, I might do the same. I won’t hide that from you.”',
        },
        next: 'eve',
        weights: { stoic: 2, existential: 1 },
        insight: {
          school: 'stoic',
          philosopher: 'Mark Avreli',
          quote: {
            az: 'İnsanlar bir-biri üçün var olublar. Ya onlara öyrət, ya da onlara dözüm göstər.',
            en: 'Men exist for the sake of one another. Teach them then or bear with them.',
          },
          kind: 'quote',
          source: {
            az: 'Mark Avreli, “Özümə düşüncələr”, 8.59',
            en: 'Marcus Aurelius, Meditations, 8.59',
          },
          explain: {
            az: 'Stoik baxışda sən öz mühakiməndən məsulsan, başqasının qəzəbindən yox. Sən qərarını gizlətmədin, onu da təntənəli şəkildə müdafiə etmədin. Qəzəbi qəbul etdin — öyrətmədən, dözərək.\n\nBunun da qiyməti var: düzlük bəzən soyuqluq kimi eşidilir. “Yenə belə edərdim” cümləsi doğru ola bilər. Amma pilləkəndə dayanan adama bu lazım idimi?',
            en: 'In the Stoic view you answer for your own judgement, not for someone else’s anger. You didn’t hide your decision, and you didn’t defend it grandly either. You accepted the anger — not lecturing, bearing it.\n\nThat has a price too: honesty can sound like coldness. “I might do the same again” may be true. But was it what the person on the stairs needed to hear?',
          },
          think: {
            az: 'Düz sözün vaxtı olurmu?',
            en: 'Is there a right time for an honest word?',
          },
        },
        echo: {
          az: 'Sükut uzanır. “Heç olmasa düz deyirsən,” deyib yol verirlər. Bu cümlə nə barışıqdır, nə dava. Ortada qalır.',
          en: 'The silence stretches. “At least you’re honest,” they say, and let you pass. That sentence is neither peace nor a fight. It just hangs there.',
        },
      },
      {
        id: 'stairs-fix',
        text: {
          az: 'Sözlə yox, işlə cavab verirəm: həftədə iki dəfə zərər dəyən yerdə kömək edirəm — iş axtarışında, xəstəxana növbəsində, nə lazımdırsa.',
          en: 'Not with words but with work: twice a week I help where the damage is — a job search, a hospital queue, whatever is needed.',
        },
        next: 'eve',
        weights: { utilitarian: 2, virtue: 1 },
        insight: {
          school: 'utilitarian',
          philosopher: 'Mill',
          quote: {
            az: 'Çox vaxt insan bütün cəmiyyəti yox, bir neçə nəfərin xoşbəxtliyini düşünməlidir.',
            en: 'In most cases a person need attend only to the interest or happiness of some few persons.',
          },
          kind: 'paraphrase',
          source: {
            az: 'Mill, “Utilitarizm” (1861), 2-ci fəsil',
            en: 'Mill, Utilitarianism (1861), ch. 2',
          },
          explain: {
            az: 'Mill utilitarizmi “bütün dünyanı xilas et” tələbindən qoruyurdu: adi həyatda yaxşılıq ən çox bir neçə nəfərin həyatını yaxşılaşdırmaqdır. Sən də böyük söz yox, konkret saatlar verdin.\n\nAmma iş üzrün yerini tutmur. İnsan bəzən kömək yox, “sən haqlısan” sözünü gözləyir. Nəticəyə baxan göz bu ehtiyacı görməyə bilər.',
            en: 'Mill protected utilitarianism from the demand to “save the whole world”: in ordinary life, doing good mostly means making a few people’s lives better. You too gave not grand words but concrete hours.\n\nBut work doesn’t replace an apology. Sometimes a person is waiting not for help but for “you’re right”. An eye fixed on outcomes can miss that need.',
          },
          think: {
            az: 'Kömək etmək üzr istəməyi əvəz edə bilərmi?',
            en: 'Can helping take the place of saying sorry?',
          },
        },
        echo: {
          az: 'Növbəti həftə sən artıq xəstəxana növbəsindəsən, ya da Raufla iş elanlarına baxırsan. Kömək işləyir. Amma bir axşam fikirləşirsən: “bağışla” sözünü heç kim deməyib — nə sən, nə onlar.',
          en: 'The next week you’re already in the hospital queue, or going through job ads with Rauf. The help works. But one evening it occurs to you: nobody has said “I’m sorry” — not you, not them.',
        },
      },
    ],
  },
]
