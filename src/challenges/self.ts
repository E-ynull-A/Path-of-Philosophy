import type { Challenge } from './types'

export const self: Challenge = {
  id: 'self',
  question: 'self',
  title: { az: 'Zaman səni dəyişəndə nə qalır?', en: 'What remains of you as time changes you?' },
  short: {
    az: 'Bədənin, yaddaşın, ruhun — yoxsa heç biri? İyirmi il sonrakı insan nə mənada sən olacaq?',
    en: 'Your body, your memories, your soul — or none of these? In what sense will the person twenty years from now be you?',
  },
  intro: {
    az: 'Bədənindəki maddə illər ərzində dəyişir; xatirələrin solur və dəyişir; inancların, xarakterin də. Bəs iyirmi il sonra güzgüyə baxan insan nə mənada sən olacaq? Bu sual sadəcə maraq deyil: verilən söz, cəza, ölüm qorxusu və gələcəyə ümid — hamısı insanın zamanla eyni qaldığını fərz edir.',
    en: 'The matter in your body changes over the years; your memories fade and shift; so do your beliefs and character. In what sense will the person looking in the mirror twenty years from now be you? This is not idle curiosity: promises, punishment, the fear of death and hope for the future all assume that a person stays the same over time.',
  },
  concepts: ['identity', 'anatta', 'thought-experiment'],
  positions: [
    {
      id: 'psych',
      name: { az: 'Yaddaş və xarakter', en: 'Memory and character' },
      short: {
        az: 'Sən psixoloji davamlılığınsan: xatirələrin, xarakterin, niyyətlərin zəncirisən (Lokk).',
        en: 'You are your psychological continuity: the chain of your memories, character and intentions (Locke).',
      },
      argument: {
        premises: [
          {
            az: 'Təsəvvür et: bir şahzadənin xatirələri, xarakteri və planları bir başmaqçının bədəninə keçir. Oyanan adam şahzadənin həyatını xatırlayır və onun planlarını davam etdirir — o, şahzadədir.',
            en: 'Imagine a prince’s memories, character and plans passing into a cobbler’s body. The man who wakes remembers the prince’s life and carries on his plans — he is the prince.',
          },
          {
            az: 'İnsan bədənsiz də psixologiyasının getdiyi yerə gedə bilirsə, onu eyni insan edən psixoloji davamlılıqdır.',
            en: 'If a person can go wherever their psychology goes, even without their body, then what makes them the same person is psychological continuity.',
          },
        ],
        conclusion: {
          az: 'Deməli, şəxsi eynilik psixoloji davamlılıqdan — yaddaş, xarakter və niyyətlərdən ibarətdir.',
          en: 'Therefore, personal identity consists in psychological continuity — memory, character and intentions.',
        },
        notes: [
          {
            az: 'Ən çox mübahisə olunan addım budur. Çoxları Lokkun mühakiməsini bölüşür. Amma Bernard Uilyams (“Mən və gələcək”, 1970) göstərdi ki, eyni hekayəni başqa sözlərlə danışanda intuisiya tərsinə dönə bilər: “sənin xatirələrin başqasına köçürüləcək, sonra bu bədənə işgəncə veriləcək” — qorxarsanmı?',
            en: 'This is the most disputed step. Many share Locke’s judgment. But Bernard Williams (“The Self and the Future”, 1970) showed that telling the same story in other words can reverse the intuition: “your memories will be moved to someone else, then this body will be tortured” — would you be afraid?',
          },
          {
            az: 'Bu da mübahisəlidir: psixologiya təsəvvür olunan hallarda kifayət etsə belə, real həyatda bədən zəruri ola bilər. Animalistlər deyir ki, təsəvvür etdiyimiz şey insanın yox, informasiyanın köçməsidir.',
            en: 'Also disputed: even if psychology is enough in imagined cases, the body may be necessary in real ones. Animalists say what we imagine is the transfer of information, not of a person.',
          },
        ],
        contested: 0,
        validity: {
          az: 'Etibarlıdır: ikinci müqəddimə şərtdir, birinci isə onun şərt hissəsini təmin edir. Bu arqument bir düşüncə təcrübəsinə söykənir — onun gücü təcrübə haqqındakı mühakiməmizin etibarlı olmasından asılıdır.',
          en: 'Valid: the second premise is a conditional, and the first supplies its “if” part. The argument leans on a thought experiment — its strength depends on whether our judgment about the case can be trusted.',
        },
        source: {
          az: 'Con Lokk, “İnsan idrakı haqqında təcrübə”, II kitab, 27-ci fəsil (1694-cü il nəşrinə əlavə olunub); şahzadə və başmaqçı nümunəsi oradandır.',
          en: 'John Locke, An Essay Concerning Human Understanding, book II, chapter 27 (added in the 1694 edition); the prince-and-cobbler case comes from there.',
        },
      },
      objection: {
        title: { az: 'Bölünmə', en: 'Fission' },
        text: {
          az: 'Beynin hər yarısı bütün psixologiyanı daşıya bilir (beyninin bir yarısı ilə yaşayan insanlar var). İndi təsəvvür et: beynin ikiyə bölünür, hər yarı yeni bir bədənə köçürülür. İki insan oyanır; ikisi də sənin həyatını xatırlayır, ikisi də planlarını davam etdirir. İkisi də səninlə psixoloji cəhətdən davamlıdır. Amma ikisi birdən sən ola bilməz — bundan sonra onlar iki fərqli insandır. Hansı sənsən? Hər hansını seçmək özbaşınadır. Deməli, psixoloji davamlılıq eynilik ola bilməz.',
          en: 'Each half of your brain can carry your whole psychology (some people live with one hemisphere). Now imagine your brain is split and each half transplanted into a new body. Two people wake up; both remember your life, both carry on your plans. Both are psychologically continuous with you. But they cannot both be you — from now on they are two different people. Which one are you? Either choice is arbitrary. So psychological continuity cannot be identity.',
        },
        source: {
          az: 'Derek Parfit, “Şəxsi eynilik” (1971) və “Səbəblər və şəxslər” (1984); daha erkən forması Devid Viqqinsdədir (1967).',
          en: 'Derek Parfit, “Personal Identity” (1971) and Reasons and Persons (1984); an earlier version is in David Wiggins (1967).',
        },
      },
      replies: [
        {
          id: 'matters',
          move: 'revise',
          text: {
            az: 'Eynilik önəmli olan şey deyil. Bölünmədə mən ölmürəm: önəm verdiyim şey — psixologiyamın davam etməsi — qorunur, hətta ikiqat.',
            en: 'Identity is not what matters. In fission I do not die: what I care about — my psychology going on — is preserved, twice over.',
          },
          explain: {
            az: 'Parfitin məşhur nəticəsi (“Səbəblər və şəxslər”, III hissə): “Bu mən olacağammı?” sualının cavabı olmasa belə, önəmli olan hər şey təsvir oluna bilər.',
            en: 'Parfit’s famous conclusion (Reasons and Persons, part III): even if “will it be me?” has no answer, everything that matters can be described.',
          },
          cost: {
            az: '“Bu mən olacağammı?” sualının həmişə “hə” ya “yox” cavabı olduğu fikrindən imtina edirsən. Ölüm qorxusu, şəxsi maraq və məsuliyyət haqqında düşüncələrini yenidən qurmalı ola bilərsən.',
            en: 'You give up the idea that “will it be me?” always has a yes-or-no answer. You may need to rethink the fear of death, self-interest and responsibility.',
          },
        },
        {
          id: 'closest',
          move: 'distinguish',
          text: {
            az: 'Eynilik ən yaxın davamçıdadır — bərabər iki davamçı olanda isə mən sona çatıram.',
            en: 'Identity goes with the closest continuer — and when there are two equal ones, I come to an end.',
          },
          explain: {
            az: 'Robert Nozikin “ən yaxın davamçı” nəzəriyyəsi (“Fəlsəfi izahlar”, 1981): adi hallarda psixoloji davamlılıq eynilikdir, budaqlanmada isə yox.',
            en: 'Robert Nozick’s “closest continuer” theory (Philosophical Explanations, 1981): in normal cases psychological continuity is identity, but not when it branches.',
          },
          cost: {
            az: 'Sənin yaşayıb-yaşamamağın başqa bir yerdə, başqa birinin olub-olmamasından asılı olur. Başqasına baş verən şey sənin yaşamağını necə həll edə bilər?',
            en: 'Whether you survive comes to depend on whether someone else exists somewhere else. How can what happens to another person decide whether you survive?',
          },
        },
        {
          id: 'two',
          move: 'deny',
          text: {
            az: 'Əvvəldən iki insan var idi — bölünməyə qədər bir bədəni paylaşırdılar.',
            en: 'There were two people all along — sharing one body until the split.',
          },
          explain: {
            az: 'Devid Lyuisin cavabı (“Yaşamaq və eynilik”, 1976): şəxslər zaman boyu uzanır və iki şəxs bir müddət eyni mərhələləri paylaşa bilər.',
            en: 'David Lewis’s reply (“Survival and Identity”, 1976): persons extend through time, and two persons can share the same stages for a while.',
          },
          cost: {
            az: 'Əməliyyatdan əvvəl “mən” deyəndə iki insan danışır. Şəxsləri saymaq çox qəribə olur.',
            en: 'Before the operation, when “you” say “I”, two people are speaking. Counting persons becomes very strange.',
          },
        },
      ],
    },
    {
      id: 'animal',
      name: { az: 'Bədən: sən canlı orqanizmsən', en: 'The body: you are a living organism' },
      short: {
        az: 'Sən insan heyvanısan; o orqanizm yaşadıqca sən də varsan (animalizm).',
        en: 'You are a human animal; you exist as long as that organism lives (animalism).',
      },
      argument: {
        premises: [
          {
            az: 'Sənin oturduğun yerdə bir insan heyvanı — canlı orqanizm — oturub.',
            en: 'There is a human animal — a living organism — sitting where you are sitting.',
          },
          {
            az: 'Bu heyvan sənin düşüncələrini düşünür.',
            en: 'That animal is thinking your thoughts.',
          },
          {
            az: 'Sən öz düşüncələrini düşünən varlıqsan — orada yalnız bir düşünən var.',
            en: 'You are the being that thinks your thoughts — there is only one thinker there.',
          },
        ],
        conclusion: {
          az: 'Deməli, sən insan heyvanısan və o heyvan yaşadıqca sən də yaşayırsan.',
          en: 'Therefore, you are a human animal, and you persist as long as that animal lives.',
        },
        notes: [
          {
            az: 'İnkar etmək çətindir: oturduğun yerdə canlı orqanizmin olduğuna heç kim şübhə etmir.',
            en: 'Hard to deny: nobody doubts there is a living organism in your chair.',
          },
          {
            az: 'Bizim növdən olan heyvanların beyni var, beyin isə düşünür. Heyvanın düşünmədiyini demək qəribə görünür.',
            en: 'Animals of our kind have brains, and brains think. To say the animal does not think seems strange.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Lin Rader Beyker (“Şəxslər və bədənlər”, 2000) deyir ki, şəxs heyvanla eyni deyil, ondan “təşkil olunub” — heykəlin mərmərdən təşkil olunduğu kimi; düşüncə bir dənədir və şəxsə aiddir.',
            en: 'This is the most disputed step. Lynne Rudder Baker (Persons and Bodies, 2000) says the person is not identical to the animal but “constituted” by it — as a statue is constituted by marble; there is one thought, and it belongs to the person.',
          },
        ],
        contested: 2,
        validity: {
          az: 'Etibarlıdır: heyvan düşüncələrini düşünürsə və orada yalnız bir düşünən varsa, sən o heyvansan. Bu, “düşünən heyvan” arqumentidir: onun rəqibləri ya ikinci, ya da üçüncü müqəddiməni rədd etməlidir.',
          en: 'Valid: if the animal thinks your thoughts and there is only one thinker, you are that animal. This is the “thinking animal” argument: its opponents must reject either the second or the third premise.',
        },
        source: {
          az: 'Erik Olson, “İnsan heyvanı” (1997) və “Animalizm lehinə arqument” (2003); Pol Snoudon də oxşar mövqeni müdafiə edib.',
          en: 'Eric T. Olson, The Human Animal (1997) and “An Argument for Animalism” (2003); Paul Snowdon has defended a similar view.',
        },
      },
      objection: {
        title: { az: 'Beyin köçürmə', en: 'The brain transplant' },
        text: {
          az: 'Həkimlər Braunun beynini çıxarıb Robinsonun bədəninə köçürürlər (Robinsonun beyni məhv olub). Oyanan adam — “Braunson” — Braunun xatirələrinə və xarakterinə malikdir və özünü Braun sayır. Çoxumuz deyirik: Braun beyni ilə getdi. Amma animalizmə görə, düşüncəni daşıyan hissə başqa bədənə keçəndə orqanizm geridə qalır — və sən orqanizmsənsə, sən də geridə qalırsan, xatirəsiz. Bütün həyatını xatırlayan adam isə başqasıdır.',
          en: 'Doctors remove Brown’s brain and put it into Robinson’s body (Robinson’s brain has been destroyed). The man who wakes — “Brownson” — has Brown’s memories and character and thinks he is Brown. Most of us say Brown went with his brain. But on animalism, when the thinking part moves to another body, the organism stays behind — and if you are the organism, you stay behind too, without memories. The man who remembers your whole life is someone else.',
        },
        source: {
          az: 'Sidni Şumeyker, “Özünü bilmək və özünəeynilik” (1963).',
          en: 'Sydney Shoemaker, Self-Knowledge and Self-Identity (1963).',
        },
      },
      replies: [
        {
          id: 'bite',
          move: 'accept',
          text: {
            az: 'Onda mən geridə qalıram. “O, mənim həyatımı xatırlayacaq” ilə “o, mən olacaq” fərqli şeylərdir.',
            en: 'Then I stay behind. “He will remember my life” and “he will be me” are different things.',
          },
          explain: {
            az: 'Olson bu nəticəni açıq qəbul edir: köçürmə insanı yox, onun psixologiyasını daşıyır.',
            en: 'Olson accepts this conclusion openly: the transplant carries the person’s psychology, not the person.',
          },
          cost: {
            az: 'Həyatını xatırlayan, ailəni sevən və sözlərini tutan adamın yad biri olduğunu deməlisən — “köçürmə intuisiyası” isə çox güclüdür.',
            en: 'You must say that the man who remembers your life, loves your family and keeps your promises is a stranger — and the “transplant intuition” is very strong.',
          },
        },
        {
          id: 'care',
          move: 'distinguish',
          text: {
            az: 'Önəm verdiyim şey beyinlə gedə bilər, amma eynilik orqanizmdə qalır. Metafizik sualı praktik sualdan ayırmaq lazımdır.',
            en: 'What I care about may go with the brain, but identity stays with the organism. We must separate the metaphysical question from the practical one.',
          },
          explain: {
            az: 'Animalistlər tez-tez deyir: belə qəribə hallarda qayğı göstərdiyimiz şeylə eyniliyimiz bir-birindən ayrıla bilər.',
            en: 'Animalists often say that in such strange cases what we care about and what we are can come apart.',
          },
          cost: {
            az: 'Onda eynilik ona verdiyimiz önəmin çoxunu itirir: eyni heyvan olmaq niyə önəmli olsun?',
            en: 'Then identity loses much of the importance we give it: why should being the same animal matter?',
          },
        },
        {
          id: 'embodied',
          move: 'revise',
          text: {
            az: 'Mən bədənlənmiş zehnəm — orqanizmin düşünən hissəsiyəm. Ona görə də beyinlə gedirəm.',
            en: 'I am an embodied mind — the thinking part of the organism. So I go with the brain.',
          },
          explain: {
            az: 'Ceff Makmahanın “bədənlənmiş zehin” mövqeyi (“Öldürmə etikası”, 2002).',
            en: 'Jeff McMahan’s “embodied mind” view (The Ethics of Killing, 2002).',
          },
          cost: {
            az: 'Beyinə əsaslanan mövqeyə keçmisən: artıq tam heyvan deyilsən və “düşünən hissənin” tam olaraq nə olduğunu deməlisən.',
            en: 'You have moved to a brain-based view: you are no longer quite an animal, and you must say what exactly the “thinking part” is.',
          },
        },
      ],
    },
    {
      id: 'soul',
      name: { az: 'Ruh: bədəndən fərqli bir mən', en: 'The soul: a self distinct from the body' },
      short: {
        az: 'Mən bədən deyiləm; bədəni istifadə edən, ondan fərqli bir varlığam (İbn Sina, Dekart).',
        en: 'I am not the body; I am a being distinct from it that uses it (Avicenna, Descartes).',
      },
      argument: {
        premises: [
          {
            az: 'Bir anda, tam yetkin halda yaradılmış, gözləri bağlı, havada süzülən, əl-ayağı heç nəyə — hətta bir-birinə — toxunmayan insan yenə də öz varlığından xəbərdar olardı.',
            en: 'A person created in an instant, fully grown, blindfolded, floating in the air, limbs touching nothing — not even each other — would still be aware of their own existence.',
          },
          {
            az: 'Həmin halda o, heç bir bədəninin və ya bədən üzvünün olmasından xəbərdar olmazdı.',
            en: 'In that state, they would not be aware of having any body or any bodily part.',
          },
          {
            az: 'Xəbərdar olunan şey xəbərdar olunmayan şeylə eyni deyil.',
            en: 'What one is aware of is not the same as what one is not aware of.',
          },
        ],
        conclusion: {
          az: 'Deməli, mən (nəfs, ruh) bədəndən fərqli bir şeyəm.',
          en: 'Therefore, the self (the soul) is something other than the body.',
        },
        notes: [
          {
            az: 'İbn Sina düşünürdü ki, bunu diqqətlə təsəvvür edən hər kəs razı qalar. Tənqidçilər soruşur: heç bir hissi olmayan varlığın ümumiyyətlə şüuru ola bilərmi? Müasir psixologiya “mən” hissinin bədəndən gələn siqnallar üzərində qurulduğunu göstərir.',
            en: 'Avicenna thought anyone who imagines this carefully will agree. Critics ask whether a being with no sensations at all could be aware of anything. Modern psychology suggests the sense of self is built on signals from the body.',
          },
          {
            az: 'Təsvir olunan halda inandırıcıdır — təcrübə məhz bunun üçün qurulub.',
            en: 'Plausible within the scenario — the experiment is built for exactly this.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Buna “maskalı adam” xətası deyilir: otaqda maskalı adamın olduğunu bilə, atamın olduğunu bilməyə bilərəm — maskalı adam atam olsa belə. Bir şeyi bilib digərini bilməmək onların fərqli olduğunu göstərmir. Müdafiəçilər cavab verir: İbn Sinanın məqsədi biliyimizi yox, nəfsin mahiyyətini göstərməkdir.',
            en: 'This is the most disputed step. It is called the “masked man” fallacy: I can know a masked man is in the room without knowing my father is — even if the masked man is my father. Knowing one thing and not another does not show they differ. Defenders reply that Avicenna’s point concerns the essence of the soul, not just what we happen to know.',
          },
        ],
        contested: 2,
        validity: {
          az: 'Üçüncü müqəddimə ilə etibarlıdır: məhz o, “xəbərdarlıq”dan “fərqliliyə” keçidi açıq deyir. Onsuz arqumentdə boşluq qalardı. Gizli müqəddiməni açıq yazmağın faydası budur: problem tam olaraq harada olduğu görünür.',
          en: 'Valid with the third premise: it states the step from “awareness” to “difference” openly. Without it the argument would have a gap. This is why it helps to write hidden premises out: you see exactly where the problem lies.',
        },
        source: {
          az: 'İbn Sina, “Kitab əş-Şifa”, “Nəfs haqqında” bölməsi, I.1 və V.7 (“uçan insan”); Dekart “Meditasiyalar”da (1641) oxşar bir arqument işlədib.',
          en: 'Avicenna, Kitab al-Shifa (The Book of the Healing), “On the Soul”, I.1 and V.7 (the “floating man”); Descartes used a similar argument in the Meditations (1641).',
        },
      },
      objection: {
        title: { az: 'Qarşılıqlı təsir problemi', en: 'The interaction problem' },
        text: {
          az: 'Ruh fiziki deyilsə — ölçüsü, forması, yeri yoxdursa — bədəni necə hərəkətə gətirir? Əlini qaldırmağa qərar verəndə fiziki olmayan bir şey neyronları “itələməlidir”. Fiziki səbəblər isə toxunma və ya qüvvə tələb edir. Bohemiyalı şahzadə Elizabet 1643-cü ildə Dekarta məhz bu sualı yazdı və onun cavablarını qaneedici saymadı. Müasir dövrdə buna fizikanın “səbəbi qapalılığı” da əlavə olunur: fiziki hadisələrin fiziki səbəbləri artıq var.',
          en: 'If the soul is not physical — no size, no shape, no location — how does it move the body? When you decide to raise your arm, something non-physical must “push” neurons. Yet physical causes seem to need contact or force. Princess Elisabeth of Bohemia put exactly this question to Descartes in 1643 and did not find his answers satisfying. Today the “causal closure” of physics is added: physical events already have physical causes.',
        },
        source: {
          az: 'Bohemiyalı Elizabetin Dekarta məktubu (may, 1643).',
          en: 'Elisabeth of Bohemia, letter to Descartes (May 1643).',
        },
      },
      replies: [
        {
          id: 'mystery',
          move: 'deny',
          text: {
            az: 'Bir şeyin necə səbəb olduğunu bilməmək onun səbəb olmadığını göstərmir. Biz heç bir səbəbiyyəti tam anlamırıq.',
            en: 'Not knowing how something causes does not show that it does not. We do not fully understand any causation.',
          },
          explain: {
            az: 'Hyum göstərmişdi ki, heç bir səbəbiyyətdə “gücü” müşahidə etmirik — yalnız ardıcıllığı görürük (“Araşdırma”, VII bölmə). O zaman ruh-bədən səbəbiyyəti bilyard kürələrindən daha sirli deyil.',
            en: 'Hume argued that in no case of causation do we observe the “power” — we only see one thing following another (Enquiry, section VII). Then soul–body causation is no more mysterious than billiard balls.',
          },
          cost: {
            az: 'Ruhla bədənin necə təsirləşdiyinə dair izahının olmadığını etiraf edirsən — yalnız izahın olmamasının təkzib olmadığını deyirsən. Fizikanın qapalılığı problemi isə qalır.',
            en: 'You concede you have no account of how soul and body interact — only that lacking one is not a refutation. The closure of physics remains a problem.',
          },
        },
        {
          id: 'form',
          move: 'revise',
          text: {
            az: 'Ruh bədəni itələyən ayrı bir şey deyil, canlı bədənin formasıdır — onu canlı və düşünən edən şey.',
            en: 'The soul is not a separate thing pushing the body but the form of the living body — what makes it alive and thinking.',
          },
          explain: {
            az: 'Aristotelin “Ruh haqqında” əsərindəki görüş; Foma Akvinalı onu inkişaf etdirib. İbn Sina da nəfsi bədənin “kamalı” kimi təyin edir, amma insan ağlının maddi olmadığını müdafiə edir.',
            en: 'The view of Aristotle’s On the Soul, developed by Thomas Aquinas. Avicenna too defines the soul as the “perfection” of the body, while defending the immateriality of the human intellect.',
          },
          cost: {
            az: 'Onda ruhun bədənsiz yaşaya bilməsini demək çətinləşir — halbuki “uçan insan”ın məqsədi bu idi. Akvinalı bunun üçün əlavə arqumentlərə ehtiyac duyurdu.',
            en: 'Then it becomes harder to say the soul can exist without the body — which was the point of the floating man. Aquinas needed further arguments for that.',
          },
        },
        {
          id: 'aspects',
          move: 'distinguish',
          text: {
            az: 'Zehin və bədən təsirləşmir, çünki onlar iki şey deyil — bir şeyin iki təsviridir.',
            en: 'Mind and body do not interact because they are not two things — they are one thing described in two ways.',
          },
          explain: {
            az: 'Spinozanın “Etika”sı (1677), II hissə: ideyaların nizamı və əlaqəsi şeylərin nizamı və əlaqəsi ilə eynidir.',
            en: 'Spinoza’s Ethics (1677), part II: the order and connection of ideas is the same as the order and connection of things.',
          },
          cost: {
            az: 'Bədəndən sonra yaşaya bilən ayrıca ruhdan imtina edirsən — Spinozanın görüşü İbn Sina və Dekartdan çox uzaqdır.',
            en: 'You give up a separate soul that could outlive the body — Spinoza’s view is far from Avicenna’s and Descartes’s.',
          },
        },
      ],
    },
    {
      id: 'no-self',
      name: { az: 'Sabit mən yoxdur — yalnız axın', en: 'There is no fixed self — only a stream' },
      short: {
        az: 'Dəyişən bədən və zehin hadisələrindən başqa ayrıca “mən” yoxdur (Budda — anatta; Hyum).',
        en: 'There is no separate “self” apart from changing bodily and mental events (the Buddha — anattā; Hume).',
      },
      argument: {
        premises: [
          {
            az: 'İnsan tamamilə dəyişən bədən və zehin hadisələrindən ibarətdir (Buddizmdə: beş “topa” — forma, hiss, qavrayış, meyillər, şüur).',
            en: 'A person consists entirely of changing bodily and mental events (in Buddhism: the five “aggregates” — form, feeling, perception, mental formations, consciousness).',
          },
          {
            az: 'Bunların heç biri daimi deyil və tam nəzarətimizdə deyil.',
            en: 'None of these is permanent or fully under our control.',
          },
          {
            az: 'Adətən nəzərdə tutduğumuz mənada “mən” daimi və nəzarətimizdə olan bir şey olmalıdır.',
            en: 'A self, in the sense we usually mean, would have to be permanent and under our control.',
          },
        ],
        conclusion: {
          az: 'Deməli, bu mənada mən yoxdur — yalnız dəyişən bir axın var.',
          en: 'Therefore, there is no self in that sense — only a changing stream.',
        },
        notes: [
          {
            az: 'Hyum içəriyə baxanda yalnız ayrı-ayrı qavrayışlar — isti, soyuq, sevgi, ağrı — tapdığını, onlara sahib olan “mən”i heç vaxt tutmadığını yazırdı. Ruh tərəfdarı cavab verir: mən məzmunlardan biri deyil, onlara sahib olandır — göz özünü görmədiyi kimi, mən də baxmaqla tapılmır.',
            en: 'Hume wrote that when he looked inward he found only particular perceptions — heat, cold, love, pain — and never caught a “self” that had them. The soul theorist replies that the self is not one of the contents but the one who has them — just as the eye cannot see itself, the self is not found by looking.',
          },
          {
            az: 'Bədən və zehin haqqında geniş qəbul olunur.',
            en: 'Widely accepted about body and mind.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Niyə mən daimi və ya nəzarətdə olmalıdır? Çox müasir görüş məni dəyişən, amma davamlı bir şey sayır — çay kimi. Elə isə nəticə məni yox, məni anlamağın yalnız bir yolunu təkzib edir.',
            en: 'This is the most disputed step. Why must a self be permanent or under control? Many modern views take the self to be changing but continuous — like a river. If so, the conclusion refutes only one way of understanding the self.',
          },
        ],
        contested: 2,
        validity: {
          az: 'Etibarlıdır: insanda yalnız dəyişən hissələr varsa, onların heç biri “mən”in şərtlərinə cavab vermirsə, o mənada “mən” yoxdur. Diqqət et: nəticə “bu mənada” sözləri ilə məhdudlaşıb — üçüncü müqəddimə hansı “mən”dən danışdığımızı müəyyən edir.',
          en: 'Valid: if a person has only changing parts and none of them meets the conditions for a “self”, there is no self in that sense. Notice that the conclusion is limited by “in that sense” — the third premise fixes which “self” we are talking about.',
        },
        source: {
          az: '“Anattalakkhana sutta” (Samyutta Nikaya 22.59) — ənənəyə görə Buddanın ikinci moizəsi; Devid Hyum, “İnsan təbiəti haqqında traktat”, I kitab, IV hissə, 6-cı bölmə (1739).',
          en: 'The Anattalakkhaṇa Sutta (Saṃyutta Nikāya 22.59) — by tradition the Buddha’s second discourse; David Hume, A Treatise of Human Nature, book I, part IV, section 6 (1739).',
        },
      },
      objection: {
        title: { az: 'Məsuliyyəti kim daşıyır?', en: 'Who is responsible?' },
        text: {
          az: 'Mən yoxdursa, kim hərəkət edir? Dünən oğurluq edənə görə bu gün kimi cəzalandırırıq? Kim yenidən doğulur, kim azadlığa çatır? Hökmdar Milinda bu etirazı rahib Naqasenaya verir: əgər “Naqasena” yoxdursa, rahib paltarını kim geyinir, kim meditasiya edir, kim günah işləyir? Hyum da sonralar “Traktat”ın əlavəsində öz izahından narazı qaldığını etiraf edirdi.',
          en: 'If there is no self, who acts? Whom do we punish today for yesterday’s theft? Who is reborn, who reaches liberation? King Milinda puts this objection to the monk Nāgasena: if there is no “Nāgasena”, who wears the robe, who meditates, who does wrong? Hume, too, admitted in the Appendix to the Treatise that he was dissatisfied with his account.',
        },
        source: {
          az: '“Milindanın sualları” (Milindapanha) — e.ə. II əsrdə yaşamış hind-yunan hökmdarı Menandr ilə rahib Naqasena arasında dialoq kimi qurulmuş Buddist mətn; Hyum, “Traktat”, Əlavə (1740).',
          en: 'The Questions of King Milinda (Milindapañha) — a Buddhist text framed as a dialogue between the Indo-Greek king Menander (2nd c. BC) and the monk Nāgasena; Hume, Treatise, Appendix (1740).',
        },
      },
      replies: [
        {
          id: 'chariot',
          move: 'deny',
          text: {
            az: '“Mən” — “araba” kimi rahat bir addır: gündəlik səviyyədə doğrudur, son səviyyədə yox. Məsuliyyət də gündəlik səviyyədə işləyir.',
            en: '“I” is a convenient name, like “chariot”: true at the everyday level, not at the ultimate level. Responsibility works at the everyday level.',
          },
          explain: {
            az: 'Naqasenanın araba bənzətməsi: araba nə təkərdir, nə ox, nə gövdə, nə də onlardan ayrı bir şey — “araba” hissələrin müəyyən düzülüşünün adıdır. Buddist fəlsəfədə buna “iki həqiqət” (şərti və son həqiqət) təlimi deyilir.',
            en: 'Nāgasena’s chariot simile: the chariot is neither the wheels, nor the axle, nor the frame, nor something apart from them — “chariot” is a name for the parts arranged in a certain way. In Buddhist philosophy this becomes the doctrine of “two truths” (conventional and ultimate).',
          },
          cost: {
            az: '“Rahat bir ad”ın günahın, cəzanın və sevginin ağırlığını necə daşıya bildiyini izah etməlisən — və şərti səviyyənin nə dərəcədə real olduğunu.',
            en: 'You must explain how a “convenient name” can carry the weight of guilt, punishment and love — and how real the conventional level is.',
          },
        },
        {
          id: 'flame',
          move: 'revise',
          text: {
            az: 'Məsuliyyət üçün mən yox, davamlılıq lazımdır: dünənki oğru ilə bugünkü məhbusu bir səbəb axını bağlayır — şamdan şama ötürülən alov kimi.',
            en: 'Responsibility needs continuity, not a self: yesterday’s thief and today’s prisoner are linked by a causal stream — like a flame passed from candle to candle.',
          },
          explain: {
            az: '“Milindanın sualları”nda alov bənzətməsi də var: gecənin əvvəlindəki və sonundakı alov nə eynidir, nə də tamam başqa. Parfit öz görüşünün Buddanın görüşünə yaxın olduğunu qeyd edirdi (“Səbəblər və şəxslər”, J əlavəsi).',
            en: 'The Questions of King Milinda also has a flame simile: the flame at the start of the night and at its end is neither the same nor wholly different. Parfit noted that his own view was close to the Buddha’s (Reasons and Persons, appendix J).',
          },
          cost: {
            az: 'Davamlılıq zamanla zəifləyir. 30 il əvvəlki əmələ görə məsuliyyət də zəifləməlidirmi? Parfit buna yaxın bir şeyi qəbul edirdi.',
            en: 'Continuity weakens over time. Should responsibility for an act thirty years ago weaken too? Parfit accepted something close to this.',
          },
        },
        {
          id: 'narrative',
          move: 'distinguish',
          text: {
            az: 'Mən real, amma mücərrəd bir şeydir — maddə yox, hekayənin mərkəzi kimi.',
            en: 'The self is real but abstract — not a substance, but something like the centre of a story.',
          },
          explain: {
            az: 'Daniel Dennet (1992) məni “hekayə ağırlıq mərkəzi” adlandırır: fizikadakı ağırlıq mərkəzi kimi, faydalı və real, amma ayrıca bir zərrə deyil.',
            en: 'Daniel Dennett (1992) calls the self a “centre of narrative gravity”: like a centre of gravity in physics, useful and real, but not a separate particle.',
          },
          cost: {
            az: 'Mən bir hekayədirsə, onu kim danışır? Tənqidçilər deyir ki, hekayənin danışana ehtiyacı var.',
            en: 'If the self is a story, who is telling it? Critics say a story needs a teller.',
          },
        },
      ],
    },
  ],
  twist: {
    title: { az: 'Teleportator', en: 'The teleporter' },
    text: {
      az: 'Teleportator Yerdə bədənindəki hər hüceyrəni skan edir, onu dağıdır və Marsda yeni maddədən dəqiq surətini qurur. Marsdakı insan sənin xatirələrinə, xarakterinə, planlarına malikdir və sənə tam bənzəyir. Bu, səfərdir — yoxsa ölüm və bir surətin doğulması? İndi təsəvvür et ki, cihaz xarab olub və Yerdəki bədəni dağıtmayıb: bir sən Yerdə, bir sən Marsda.',
      en: 'A teleporter on Earth scans every cell of your body, destroys it, and builds an exact copy on Mars from new matter. The person on Mars has your memories, character and plans, and looks exactly like you. Is this a journey — or death and the birth of a copy? Now imagine the machine malfunctions and does not destroy the body on Earth: one of you on Earth, one on Mars.',
    },
    question: {
      az: 'Teleportatora girərdinmi?',
      en: 'Would you step into the teleporter?',
    },
    options: [
      {
        id: 'yes',
        text: { az: 'Bəli — Marsdakı mən olardım.', en: 'Yes — the one on Mars would be me.' },
        note: {
          az: 'Bəs xarab cihaz halı? Yerdəki bədən dağıdılmasa, Yerdəki də sənsənmi? Yoxsa, niyə orijinalın dağıdılması surəti “sən” edir? Bu tapmaca Parfiti eyniliyin önəmli olmadığı nəticəsinə apardı.',
          en: 'What about the malfunction? If the body on Earth is not destroyed, is the one on Earth also you? If not, why would destroying the original make the copy “you”? This puzzle led Parfit to conclude that identity is not what matters.',
        },
      },
      {
        id: 'no',
        text: { az: 'Xeyr — Marsdakı surət olardı, mən isə ölərdim.', en: 'No — the one on Mars would be a copy, and I would die.' },
        note: {
          az: 'Onda bədəndəki maddənin yavaş-yavaş dəyişməsi necə? Bir anda dəyişmək səni öldürürsə, illər ərzində dəyişmək öldürmürmü? Xətt haradadır?',
          en: 'Then what about the slow replacement of the matter in your body? If replacement in an instant kills you, does replacement over years not? Where is the line?',
        },
      },
      {
        id: 'unsure',
        text: {
          az: 'Bilmirəm — və bunun dəqiq cavabının olduğuna əmin deyiləm.',
          en: 'I do not know — and I am not sure there is a fact of the matter.',
        },
        note: {
          az: 'Bu, Parfitin öz görüşünə yaxındır: bəzi hallarda “bu mən olacağammı?” sualı boş ola bilər, amma önəmli olan hər şeyi təsvir etmək olar. Bu fikir sənə təsəlli verir, yoxsa narahat edir?',
          en: 'This is close to Parfit’s own view: in some cases “will it be me?” may be an empty question, while everything that matters can still be described. Does that comfort you or disturb you?',
        },
      },
    ],
    source: {
      az: 'Derek Parfit, “Səbəblər və şəxslər” (1984), 10-cu fəsil.',
      en: 'Derek Parfit, Reasons and Persons (1984), chapter 10.',
    },
  },
  openQuestion: {
    az: 'Sabah bütün xatirələrini itirsən, amma bədənin və xarakterin qalsa, yenə də sən olardınmı? Nəyi itirmiş olardın?',
    en: 'If tomorrow you lost all your memories but kept your body and character, would you still be you? What would you have lost?',
  },
  people: ['buddha', 'avicenna', 'bahmanyar', 'descartes', 'hume', 'spinoza'],
  experiments: ['p-theseus'],
  reading: [
    {
      work: { az: 'Con Perri — Şəxsi eynilik və ölümsüzlük haqqında dialoq (1978)', en: 'John Perry — A Dialogue on Personal Identity and Immortality (1978)' },
      why: { az: 'Qısa, oxunaqlı dialoq; əsas mövqelərin hamısı bir gecədə.', en: 'A short, readable dialogue; all the main positions in one night.' },
    },
    {
      work: { az: 'Derek Parfit — Səbəblər və şəxslər, III hissə', en: 'Derek Parfit — Reasons and Persons, part III' },
      why: { az: 'Mövzu haqqında ən təsirli müasir əsər.', en: 'The most influential modern work on the question.' },
    },
    {
      work: { az: '“Milindanın sualları” — araba bənzətməsi', en: 'The Questions of King Milinda — the chariot simile' },
      why: { az: 'Buddist “mənsizlik” təliminin klassik və canlı izahı.', en: 'A classic, lively presentation of the Buddhist teaching of no-self.' },
    },
  ],
}
