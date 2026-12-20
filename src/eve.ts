import type { Scene } from './types'

/*
 * Chapter VI — the evening before the meeting. Every road comes back together
 * here. The neighbours argue about the shelf in their own voices; none of them
 * is simply wrong. The player can count, bring two people together, raise
 * the question of dignity, or step back — and the meeting (VII) and its
 * aftermath remember which.
 */
export const eve: Scene = {
  id: 'eve',
  step: 6,
  image: 'eve',
  chapter: { az: 'VI · Yığıncaqdan əvvəl', en: 'VI · The night before' },
  title: { az: 'İyirmi qutu', en: 'Twenty boxes' },
  memory: [
    // — the first answer, seen again from here —
    {
      when: ['morning-many'],
      text: {
        az: 'Otuzdan çox ailə, iyirmi qutu. Həftələr əvvəl “mümkün qədər çox insana” demişdin. Bu axşam o “çox” bir vərəqdədir, və hər sətrin bir qapı nömrəsi var.',
        en: 'More than thirty families, twenty boxes. Weeks ago you said “as many people as possible”. Tonight that “many” is on a sheet of paper, and every line has a door number.',
      },
    },
    {
      when: ['morning-good'],
      text: {
        az: 'Həftələr əvvəl “yaxşı insan olmaq” demişdin. Bu axşam sual dəyişib: kimə qarşı yaxşı — bu qapıya, yoxsa o birinə?',
        en: 'Weeks ago you said “being a good person”. Tonight the question has changed: good to whom — this door, or that one?',
      },
    },
    {
      when: ['morning-pain'],
      text: {
        az: 'Həftələr əvvəl “daha az ağrı” demişdin. Bu axşam hər səsin arxasında bir ağrı var, və onlar eyni tərəfə çəkmir.',
        en: 'Weeks ago you said “less pain”. Tonight there is a pain behind every voice, and they don’t pull the same way.',
      },
    },
    {
      when: ['morning-free'],
      text: {
        az: 'Həftələr əvvəl “kim olacağımı özüm seçim” demişdin. Bu axşam masada başqalarının seçimi də var.',
        en: 'Weeks ago you said “I choose who I become”. Tonight other people’s choices are on the table too.',
      },
    },
    // — Rauf, as your road left him —
    {
      when: ['night-stay', 'night-run', 'night-split'],
      at: 'end',
      text: {
        az: 'Rauf bütün axşam qapının yanında ayaq üstə dayanıb, gipsli qolunu sinəsinə sıxıb.',
        en: 'All evening Rauf has stood by the door, holding his arm in its cast against his chest.',
      },
    },
    {
      when: ['calls-murad'],
      at: 'end',
      text: {
        az: 'Rauf bura taksi növbəsindən gəlib, açarları hələ əlindədir.',
        en: 'Rauf has come straight from his taxi shift; his keys are still in his hand.',
      },
    },
  ],
  body: {
    az: 'Yığıncaqdan bir gün əvvəl Kamal dayı səni marketin anbarına çağırır. Döşəmədə iyirmi qutu var: un, düyü, yağ, çay, bir az da konserv. Yarısını Kamal dayı özü qoyub, yarısını qonşular. Qapıya isə otuzdan çox ailənin adı yazılmış vərəq yapışdırılıb.\n\nQonşular bir-bir gəlir.\n\nTofiq müəllim — binanın komitə sədri, təqaüdçü mühəndis: “Hamıya bərabər. Növbəni püşk müəyyən etsin. Kimin daha kasıb olduğunu ölçməyə başlasaq, qonşular bir-birinin müfəttişinə çevriləcək.”\n\nNərgiz — iki uşaq anası, əri başqa şəhərdə işləyir: “Beş nəfərlik ailəyə də, tək yaşayan kişiyə də eyni qutu? Bu bərabərlik deyil, Tofiq müəllim. Bu, rahatlıqdır.”\n\nLeyla xala — təqaüdçü müəllim — qapının ağzında dayanıb, içəri girmir: “Mən adımın siyahıda oxunmasını istəmirəm. Bu yaşımda qonşuların qarşısında əl açmaram.”\n\nRauf qutuları sayır: “Rəfi marketin qabağına qoysanız, bir saata boşalar. Kim birinci gəlsə, o aparar — bəlkə də satmaq üçün. Mən də pulsuz gözətçi olmayacam.”\n\nKamal dayı hamını dinləyir, sonra sənə dönür: “Sabah hamı yenə danışacaq. Bu axşam sən nə edirsən?”',
    en: 'The day before the meeting, Mr Kamal calls you to the shop’s stockroom. On the floor are twenty boxes: flour, rice, oil, tea, a few tins. Half came from Mr Kamal, half from the neighbours. Taped to the door is a sheet with the names of more than thirty families.\n\nThe neighbours come in one by one.\n\nMr Tofig — chair of the building committee, a retired engineer: “Equal shares for all. Let a draw decide the order. Once we start measuring who is poorer, neighbours turn into inspectors of each other.”\n\nNargiz — mother of two, her husband works in another city: “The same box for a family of five and for a man who lives alone? That isn’t equality, Mr Tofig. That’s convenience.”\n\nLeyla — a retired teacher — stays in the doorway and won’t come in: “I don’t want my name read out from a list. At my age I won’t hold out my hand in front of the neighbours.”\n\nRauf counts the boxes: “Put the shelf outside the shop and it’ll be empty in an hour. Whoever comes first takes it — maybe to sell. And I’m not standing guard for free.”\n\nMr Kamal hears them all out, then turns to you: “Tomorrow everyone will talk again. What will you do tonight?”',
  },
  prompt: {
    az: 'Sabaha qədər bircə axşam var.',
    en: 'There is one evening before tomorrow.',
  },
  choices: [
    {
      id: 'eve-count',
      text: {
        az: 'Hesablayıram: neçə qutu var, neçə ailənin həqiqətən ehtiyacı var. Hər qapıya adsız kağız qoyuruq: ailədə neçə nəfərdir, nə lazımdır?',
        en: 'I count: how many boxes there are, how many families really need them. We put an anonymous slip under every door: how many people in the family, what do they need?',
      },
      next: 'meeting',
      weights: { utilitarian: 2 },
      insight: {
        school: 'utilitarian',
        philosopher: 'Bentham',
        quote: {
          az: 'Bentam ağrı və həzzi ölçmək üçün meyarlar sadalayırdı: nə qədər güclüdür, nə qədər uzun sürür, nə qədər dəqiqdir, nə qədər yaxındır — və neçə insana toxunur.',
          en: 'Bentham listed ways to weigh pleasure and pain: how intense, how long, how certain, how near — and how many people it reaches.',
        },
        kind: 'summary',
        source: {
          az: 'Bentam, “Əxlaq və qanunvericiliyin prinsiplərinə giriş” (1789), IV fəsil',
          en: 'Bentham, An Introduction to the Principles of Morals and Legislation (1789), ch. IV',
        },
        explain: {
          az: 'Utilitarizm yaxşı niyyətlə kifayətlənmir: əvvəl bil, sonra böl. Sən mübahisəni rəqəmlə əvəz etmədin, amma onu rəqəmsiz də buraxmadın.\n\nKağızın da kölgəsi var. Utanan yazmaz. Ehtiyacı olmayan şişirdə bilər. Ölçmək hər şeyi görmək demək deyil — yalnız ölçüləni görmək deməkdir.',
          en: 'Utilitarianism isn’t satisfied with good intentions: know first, then divide. You didn’t replace the argument with numbers, but you didn’t leave it without numbers either.\n\nThe slips have a shadow too. Someone ashamed won’t fill one in. Someone not in need may exaggerate. Measuring doesn’t mean seeing everything — only seeing what gets measured.',
        },
        think: {
          az: 'Ölçülə bilməyən ehtiyac necə nəzərə alınmalıdır?',
          en: 'How should a need that can’t be measured be counted?',
        },
      },
      echo: {
        az: 'Gecə yarısına qədər kağızlar qayıdır. Otuz bir yox, on doqquz ailə ehtiyacı olduğunu yazıb. Bəziləri heç nə yazmayıb — bəlkə utanıblar. Rəqəm aydınlaşdı. Hamısı yox.',
        en: 'By midnight the slips come back. Not thirty-one families but nineteen say they are in need. Some wrote nothing at all — maybe out of shame. The numbers are clearer. Not all of them.',
      },
    },
    {
      id: 'eve-bridge',
      text: {
        az: 'Tofiq müəllimlə Nərgizi eyni masaya oturdub xahiş edirəm: hər biri o birinin ən güclü fikrini öz sözləri ilə desin.',
        en: 'I sit Mr Tofig and Nargiz at the same table and ask each of them to put the other’s strongest point in their own words.',
      },
      next: 'meeting',
      weights: { virtue: 2, buddhist: 1 },
      insight: {
        school: 'virtue',
        philosopher: 'Aristotel',
        quote: {
          az: 'Dostluq şəhərləri bir yerdə saxlayır, qanunvericilər də ona ədalətdən çox qayğı göstərir.',
          en: 'Friendship seems to hold states together, and lawgivers care more for it than for justice.',
        },
        kind: 'quote',
        source: {
          az: 'Aristotel, “Nikomax etikası”, VIII.1',
          en: 'Aristotle, Nicomachean Ethics, VIII.1',
        },
        explain: {
          az: 'Aristotel deyirdi ki, yalnız qaydalarla bir arada yaşamaq olmur: insanlar bir-birini görməlidir. Sən mübahisəni həll etmədin — onu dəyişdin: “kim haqlıdır?” sualından “o nəyi görür ki, mən görmürəm?” sualına.\n\nAmma barışdırmaq qərar vermək deyil. Səhər hələ də kimsə “bərabər”, kimsə “ehtiyaca görə” deyəcək. Yaxşı söhbət bəzən sadəcə daha yaxşı mübahisədir.',
          en: 'Aristotle said people can’t live together by rules alone: they have to see each other. You didn’t settle the argument — you changed it: from “who is right?” to “what does she see that I don’t?”\n\nBut bringing people together isn’t deciding. In the morning someone will still say “equal”, and someone “by need”. Sometimes a good conversation is simply a better argument.',
        },
        think: {
          az: 'Razı olmadığın birinin ən güclü fikrini deyə bilərsənmi?',
          en: 'Can you state the strongest point of someone you disagree with?',
        },
      },
      echo: {
        az: 'Əvvəl ikisi də gülümsəyir, sonra ciddiləşir. Tofiq müəllim deyir: “Onun uşaqları üçün eyni qutu az ola bilər.” Nərgiz: “Ölçən olanda kimsə incik qalacaq.” Razılaşmırlar. Amma artıq bir-birini eşidirlər.',
        en: 'At first they both smile, then grow serious. Mr Tofig says: “For her children the same box may not be enough.” Nargiz: “Once someone does the measuring, somebody will feel hurt.” They don’t agree. But now they hear each other.',
      },
    },
    {
      id: 'eve-dignity',
      text: {
        az: 'Leyla xalanın sualını hamının sualı edirəm: qayda nə olursa olsun, heç kimin adı ucadan oxunmasın. Əvvəl soruşaq: insan nəyi utanmadan götürə bilər?',
        en: 'I make Leyla’s question everyone’s question: whatever the rule, nobody’s name is read out. First let’s ask: what can a person take without shame?',
      },
      next: 'meeting',
      weights: { kantian: 2, buddhist: 1 },
      insight: {
        school: 'kantian',
        philosopher: 'Kant',
        quote: {
          az: 'Məqsədlər aləmində hər şeyin ya qiyməti, ya da ləyaqəti var. Qiyməti olanı başqa şeylə əvəz etmək olar; hər qiymətdən uca olanın isə ləyaqəti var.',
          en: 'In the kingdom of ends everything has either a price or a dignity. What has a price can be replaced by something else as its equivalent; what is raised above all price has a dignity.',
        },
        kind: 'quote',
        source: {
          az: 'Kant, “Əxlaq metafizikasının əsası” (1785), 4:434',
          en: 'Kant, Groundwork of the Metaphysics of Morals (1785), 4:434',
        },
        explain: {
          az: 'Kanta görə insan qiyməti olan şey deyil — onun ləyaqəti var. Bir qutu düyü əvəz oluna bilər, Leyla xalanın qonşuları qarşısında başı isə yox. Sən bölgünün qaydasından əvvəl bölgünün şəklini soruşdun: insanı necə görəcək?\n\nZəif yeri: ləyaqət ac uşağı doyurmur. Gizlilik bəzən ehtiyacı da gizlədir, və ədaləti yoxlamaq çətinləşir.',
          en: 'For Kant a person isn’t a thing with a price — a person has dignity. A box of rice can be replaced; Leyla’s standing in front of her neighbours cannot. Before the rule for sharing, you asked about its form: how will it make people look?\n\nThe weak spot: dignity doesn’t feed a hungry child. Privacy can hide need as well, and makes fairness harder to check.',
        },
        think: {
          az: 'Kömək almaq nə vaxt utanc gətirir? Bunu kim müəyyən edir?',
          en: 'When does receiving help bring shame? Who decides that?',
        },
      },
      echo: {
        az: 'Kamal dayı qapıdakı vərəqi çıxarıb qatlayır. Leyla xala ilk dəfə içəri girir. “Mən də bir şey gətirərəm,” deyir. “Evdə bal var. Verən də olmaq istəyirəm.”',
        en: 'Mr Kamal takes the sheet off the door and folds it. Leyla steps inside for the first time. “I’ll bring something too,” she says. “I have honey at home. I want to be one of the givers as well.”',
      },
    },
    {
      id: 'eve-step',
      text: {
        az: 'Kənara çəkilirəm: “Bu sizin binanızdır. Mən bu hekayənin bir hissəsini görmüşəm, hamısını yox. Sabah siz danışın, mən dinləyim.”',
        en: 'I step back: “This is your building. I’ve seen part of this story, not all of it. Tomorrow you talk; I’ll listen.”',
      },
      next: 'meeting',
      weights: { stoic: 2, existential: 1 },
      insight: {
        school: 'stoic',
        philosopher: 'Epiktet',
        quote: {
          az: 'Gücünü aşan bir rol götürsən, həm onu pis oynayarsan, həm də oynaya biləcəyin rolu əldən verərsən.',
          en: 'If you take on a role beyond your strength, you both play it badly and neglect the one you could have filled.',
        },
        kind: 'paraphrase',
        source: {
          az: 'Epiktet, “Təlimat” (Enchiridion), 37',
          en: 'Epictetus, Enchiridion, 37',
        },
        explain: {
          az: 'Epiktet deyirdi: hər kəsin öz rolu var, və ağıllı insan götürə bilmədiyi rolu götürmür. Sən bu binanın hakimi deyilsən. Qərarı onlara qaytarmaq təvazökarlıqdır — və onların öz həyatına hörmət.\n\nAmma rol sualı iki tərəflidir. Kamal dayı səni çağırdı, çünki sən hekayənin içində idin. Bəzən “bu mənim rolum deyil” cümləsi də bir roldur.',
          en: 'Epictetus said everyone has a role, and a wise person doesn’t take on one they can’t carry. You are not this building’s judge. Handing the decision back is modesty — and respect for their own lives.\n\nBut the question of roles cuts both ways. Mr Kamal called you because you were inside the story. Sometimes “this isn’t my role” is a role too.',
        },
        think: {
          az: 'Nə vaxt kənara çəkilmək hörmətdir, nə vaxt qaçış?',
          en: 'When is stepping back respect, and when is it escape?',
        },
      },
      echo: {
        az: 'Kamal dayı çiyinlərini çəkir: “Bəlkə də düz deyirsən.” Sən çıxanda Tofiq müəllimlə Nərgizin səsi hələ də gəlir. Sabah nə deyəcəklərini bilmirsən.',
        en: 'Mr Kamal shrugs: “Maybe you’re right.” As you leave, you can still hear Mr Tofig and Nargiz. You don’t know what they will say tomorrow.',
      },
    },
  ],
}
