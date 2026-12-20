import type { ChallengeId, Debate } from './types'

/*
 * The five-stage debate for each challenge (see Challenge.tsx).
 *
 * Each challenge states one thesis. The user agrees, disagrees or is unsure;
 * each of those three answers then meets the strongest reasonable case
 * against it. Where a stance matches one of the challenge's positions, the
 * counter is that position's strongest objection (positions[].objection),
 * so the text and its source are shared with the rest of the site; the
 * debate adds only the principle behind the counter and how it presses on
 * the user's view.
 *
 * Rules: no side is presented as correct; "principle" names the philosophical
 * assumption the counter rests on (an assumption, not a fact); sources are
 * real works.
 */
export const debates: Record<ChallengeId, Debate> = {
  'free-will': {
    thesis: {
      az: 'Seçimlərimiz bizi onlara görə həqiqətən məsuliyyətli edəcək qədər azaddır.',
      en: 'Our choices are free enough to make us truly responsible for them.',
    },
    context: {
      az: 'Hər seçimin səbəbləri var: genlər, tərbiyə, bir an əvvəlki beyin fəaliyyəti. Sual budur: bu səbəblər məsuliyyəti aradan qaldırırmı?',
      en: 'Every choice has causes: genes, upbringing, the brain activity of a moment before. The question is whether those causes take responsibility away.',
    },
    stances: {
      agree: {
        position: 'compatibilism',
        counter: {
          title: { az: 'Zəncir, yoxsa təsadüf', en: 'Chain or chance' },
          text: {
            az: 'Hər seçim ya əvvəlki səbəblərlə tam müəyyən olunub, ya da olunmayıb. Müəyyən olunubsa, son nəticədə sənin seçmədiyin keçmişə və təbiət qanunlarına gedib çıxır. Müəyyən olunmayıbsa, o qədər də təsadüfdən asılıdır — təsadüf isə nəzarət deyil. Hər iki halda seçimin “son nəticədə sənin” olması üçün yer qalmır.',
            en: 'Every choice is either fully determined by earlier causes or it is not. If it is, it traces back to a past and to laws of nature you did not choose. If it is not, it is to that extent a matter of chance — and chance is not control. Either way, there is no room for the choice to be “ultimately yours”.',
          },
          principle: {
            az: 'Həqiqi məsuliyyət son nəzarət tələb edir: seçimin mənbəyi, axıra qədər, sən olmalısan.',
            en: 'Genuine responsibility requires ultimate control: the source of the choice must, all the way down, be you.',
          },
          pressure: {
            az: 'Razılaşırsansa, bu iki imkandan birinin nəzarətə yer qoyduğunu göstərməlisən — ya da azadlığın “son mənbə olmaq” tələb etmədiyini əsaslandırmalısan. Bu, mövqeyini rədd etmir, amma onun nəyə arxalandığını açıq göstərir.',
            en: 'If you agree, you need to show that one of the two options leaves room for control — or argue that freedom does not require being the ultimate source. This does not refute your view, but it makes plain what it rests on.',
          },
          source: {
            az: 'Dilemma forması müzakirədə geniş yayılıb; ona yaxın “Əsas arqument”: Qalen Strosn, “Əxlaqi məsuliyyətin qeyri-mümkünlüyü” (1994).',
            en: 'The dilemma form is common in the debate; a closely related “Basic Argument”: Galen Strawson, “The Impossibility of Moral Responsibility” (1994).',
          },
          thinker: { az: 'Qalen Strosn', en: 'Galen Strawson' },
        },
      },
      disagree: {
        position: 'no-free-will',
        principle: {
          az: 'Məsuliyyət metafizik sübuta yox, insanların bir-birinə münasibətindəki təbii reaksiyalara — inciklik, minnətdarlıq, bağışlamaya — söykənir.',
          en: 'Responsibility rests not on a metaphysical proof but on the natural reactions of people to one another — resentment, gratitude, forgiveness.',
        },
        pressure: {
          az: 'Azad iradəni inkar edirsənsə, xəyanətə inciməyin və yaxşılığa minnətdarlığın da əsassız olmalıdır. Sual budur: bu reaksiyalardan imtina etmək mümkündürmü — və imtina etsən, nə itirərsən?',
          en: 'If you deny free will, your resentment at betrayal and your gratitude for kindness should be baseless too. The question is whether giving these reactions up is possible — and what you would lose if you did.',
        },
        thinker: { az: 'P. F. Strosn', en: 'P. F. Strawson' },
      },
      unsure: {
        counter: {
          title: { az: 'Gündəlik həyat artıq cavab verir', en: 'Daily life already answers' },
          text: {
            az: 'Sualı nəzəriyyədə açıq saxlaya bilərsən, amma hər gün insanları tərifləyir, qınayır, onlardan üzr gözləyirsən. Bu reaksiyalar başqalarının əməllərinə görə məsuliyyət daşıdığını fərz edir. P. F. Strosn bu reaksiyaların insan həyatından ayrılmaz olduğunu iddia edib: onları nəzəriyyə ilə dayandırmaq çətin, bəlkə də mümkünsüzdür.',
            en: 'You can keep the question open in theory, but every day you praise people, blame them and expect apologies. These reactions assume that others are responsible for what they do. P. F. Strawson argued that such reactions are inseparable from human life: theory can hardly switch them off, perhaps not at all.',
          },
          principle: {
            az: 'İnanclar yalnız sözlərdə deyil, davranışlarda da ifadə olunur; davranış bir cavabı fərz edirsə, tam neytrallıq iddiası sorğulana bilər.',
            en: 'Beliefs show up in conduct as well as in words; if conduct assumes an answer, a claim of full neutrality can be questioned.',
          },
          pressure: {
            az: 'Əmin olmamağın nəzəri baxımdan dürüst ola bilər. Amma əməldə artıq bir tərəfə meyl edirsənsə, bu meyl nəyə əsaslanır — və onu nəzərdə də qəbul etməyə nə mane olur?',
            en: 'Being unsure may be the honest answer in theory. But if in practice you already lean one way, what does that lean rest on — and what stops you accepting it in theory?',
          },
          source: {
            az: 'P. F. Strosn, “Azadlıq və inciklik” (1962).',
            en: 'P. F. Strawson, “Freedom and Resentment” (1962).',
          },
          thinker: { az: 'P. F. Strosn', en: 'P. F. Strawson' },
        },
      },
    },
  },

  harm: {
    thesis: {
      az: 'Daha çox insanı xilas etmək üçün bir günahsıza zərər vermək bəzən doğrudur.',
      en: 'It is sometimes right to harm one innocent person to save more.',
    },
    context: {
      az: 'İdarəsiz vaqon beş nəfərə tərəf gedir; qolu çəksən, yolunu dəyişib bir nəfəri vuracaq. Nəticələr hər şeydirmi, yoxsa bəzi əməllər daha yaxşı nəticə naminə də qadağandır?',
      en: 'A runaway trolley is heading for five people; pull the lever and it turns to hit one. Are outcomes everything, or are some acts forbidden even for a better outcome?',
    },
    stances: {
      agree: {
        position: 'numbers',
        principle: {
          az: 'İnsan yalnız hesabdakı bir rəqəm deyil: onun bədəni və həyatı, nəticə nə qədər yaxşı olsa da, başqalarının məqsədləri üçün sadəcə vasitə ola bilməz.',
          en: 'A person is not just a number in a sum: their body and life cannot be a mere means to others’ ends, however good the result.',
        },
        pressure: {
          az: 'Əgər yalnız nəticə önəmlidirsə, cərrah da beş həyatı xilas etməlidir. Bunu qəbul etmirsənsə, nəticədən başqa nəyisə — hüquqları, niyyəti, zərərin necə verildiyini — da nəzərə alırsan. O “nə isə” nədir?',
          en: 'If only outcomes matter, the surgeon should save the five too. If you reject that, you are weighing something besides outcomes — rights, intention, how the harm is done. What is that something?',
        },
        thinker: { az: 'Cudit Cərvis Tomson', en: 'Judith Jarvis Thomson' },
      },
      disagree: {
        position: 'constraints',
        principle: {
          az: 'Bir şey pisdirsə, onun daha az baş verməsini istəmək ağlabatandır.',
          en: 'If something is bad, it is reasonable to want less of it to happen.',
        },
        pressure: {
          az: 'Qaydan daha çox günahsızın öldürülməsinin qarşısını almağı da qadağan edirsə, o, qoruduğu dəyərin özünə zidd görünə bilər. Qadağanın səbəbi nəticədə deyilsə, harada — əməldə, agentdə, qurbanın hüququndadır?',
          en: 'If your rule forbids preventing more killings of the innocent, it can look at odds with the very value it protects. If the reason for the ban is not in the outcome, where is it — in the act, in the agent, in the victim’s rights?',
        },
        thinker: { az: 'Samuel Şefler', en: 'Samuel Scheffler' },
      },
      unsure: {
        position: 'double-effect',
        principle: {
          az: 'Əxlaqi fərq qoyan meyar sabit olmalıdır: hadisənin kiçik texniki təfərrüatı hökmü kökündən dəyişməməlidir.',
          en: 'A criterion that makes a moral difference should be stable: a small technical detail of a case should not overturn the verdict.',
        },
        pressure: {
          az: 'Əmin olmamağının səbəbi cavabın haldan asılı olması ola bilər. Amma “asılıdır” nədən asılı olduğunu göstərməyi tələb edir. Vasitə ilə yan təsir arasındakı fərq Dövrə nümunəsində intuisiyalarımıza uyğun gəlmir; deməli, ya meyar dəyişməli, ya da intuisiya.',
          en: 'Perhaps you are unsure because the answer depends on the case. But “it depends” asks you to say what it depends on. In the Loop, the difference between a means and a side effect does not match our intuitions; so either the criterion or the intuition has to give.',
        },
        thinker: { az: 'Cudit Cərvis Tomson', en: 'Judith Jarvis Thomson' },
      },
    },
  },

  self: {
    thesis: {
      az: 'Səni sən edən — bədənin deyil, yaddaşın və xarakterindir.',
      en: 'What makes you you is not your body but your memory and character.',
    },
    context: {
      az: 'Bədənindəki hüceyrələr yenilənir, fikirlərin dəyişir. İyirmi il sonrakı insan hansı mənada sən olacaq?',
      en: 'The cells of your body are renewed, your views change. In what sense will the person twenty years from now be you?',
    },
    stances: {
      agree: {
        position: 'psych',
        principle: {
          az: 'Kimlik bir-birə münasibətdir: bir şey eyni anda iki ayrı şeylə eyni ola bilməz.',
          en: 'Identity is one-to-one: one thing cannot be identical with two separate things at once.',
        },
        pressure: {
          az: 'Yaddaş və xarakter ikiyə bölünə bilirsə, ikisi də eyni dərəcədə sənə bağlı olar — amma ikisi də sən ola bilməz. Bəlkə önəmli olan kimlik deyil, davamlılıqdır? Bu, mövqeyini dəyişmək deyil, onu dəqiqləşdirmək ola bilər.',
          en: 'If memory and character can split in two, both would be equally continuous with you — but both cannot be you. Perhaps what matters is not identity but continuity? That might refine your view rather than overturn it.',
        },
        thinker: { az: 'Derek Parfit', en: 'Derek Parfit' },
      },
      disagree: {
        position: 'animal',
        principle: {
          az: 'Biz özümüzü haqlı olaraq düşünən, xatırlayan varlıq sayırıq; bu qabiliyyət harada gedirsə, “mən” də oraya gedir.',
          en: 'We rightly think of ourselves as beings that think and remember; wherever that capacity goes, “I” go too.',
        },
        pressure: {
          az: 'Beynin başqa bədənə köçürülsə, oyanan insan sənin həyatını xatırlayacaq və özünü sən sayacaq. Əgər sən bədənsənsə, o insan sən deyil, sən isə yaddaşsız qalan bədənsən. Bu nəticəni qəbul edə bilərsənmi?',
          en: 'If your brain were moved to another body, the person who wakes would remember your life and take themselves to be you. If you are your body, that person is not you, and you are the body left behind without memories. Can you accept that?',
        },
        thinker: { az: 'Sidni Şumeyker', en: 'Sydney Shoemaker' },
      },
      unsure: {
        counter: {
          title: { az: 'Sabahkı ağrı', en: 'Tomorrow’s pain' },
          text: {
            az: 'Sənə deyirlər: sabah biri ağrı çəkəcək. Kimin ağrı çəkəcəyini bilməyəndə laqeyd ola bilərsən; amma “sən ağrı çəkəcəksən” deyiləndə qorxu başlayır. Bernard Uilyams göstərib ki, eyni hal bir təsvirdə ağrının yaddaşı olan başqa insana keçməsi kimi, digərində isə sənin ağrı çəkməyin kimi görünə bilir — və intuisiyalarımız iki təsvirdə tərs istiqamətə gedir.',
            en: 'You are told that tomorrow someone will be in pain. If you do not know who, you can stay calm; told “you will be in pain”, you start to fear. Bernard Williams showed that the same case can be described as memories passing to another person, or as you suffering — and our intuitions point opposite ways under the two descriptions.',
          },
          principle: {
            az: 'Gələcəyə dair qayğımız — qorxu, ümid, plan — o gələcək insanın kim olduğuna dair bir fərziyyəyə söykənir.',
            en: 'Our concern for the future — fear, hope, plans — rests on an assumption about who that future person is.',
          },
          pressure: {
            az: 'Nəzəriyyədə əmin olmaya bilərsən, amma sabahkı ağrıdan qorxursan, gələcəyin üçün plan qurursan. Bu qayğı hansı cavabı fərz edir? Qərarsızlıq qayğını necə izah edir?',
            en: 'You may be unsure in theory, yet you fear tomorrow’s pain and plan for your future. What answer does that concern assume? How does indecision explain the concern?',
          },
          source: {
            az: 'Bernard Uilyams, “Mən və gələcək” (1970).',
            en: 'Bernard Williams, “The Self and the Future” (1970).',
          },
          thinker: { az: 'Bernard Uilyams', en: 'Bernard Williams' },
        },
      },
    },
  },

  god: {
    thesis: {
      az: 'Hər şeyə qadir, hər şeyi bilən və tam xeyirxah Tanrı mövcuddur.',
      en: 'An all-powerful, all-knowing and wholly good God exists.',
    },
    context: {
      az: 'Bu sual əsrlərdir həm ağılla, həm imanla müzakirə olunur. Burada məqsəd cavabı tapmaq yox, öz cavabının ən güclü etirazla necə qarşılaşdığını görməkdir.',
      en: 'This question has been argued for centuries, by reason and by faith. The aim here is not to settle it but to see how your answer meets its strongest objection.',
    },
    stances: {
      agree: {
        position: 'theism',
        principle: {
          az: 'Hər şeyə qadir, hər şeyi bilən və tam xeyirxah varlıq heç bir böyük xeyrə xidmət etməyən şiddətli əzaba yol verməzdi.',
          en: 'An all-powerful, all-knowing and wholly good being would not allow intense suffering that serves no greater good.',
        },
        pressure: {
          az: 'Bilinən heç bir xeyrə xidmət etməyən əzab varsa, ya belə əzabın əslində məqsədsiz olmadığını göstərmək, ya da Tanrının sifətləri haqqında düşüncəni dəqiqləşdirmək lazımdır. Dindar filosoflar hər iki yolu ciddi işləyiblər.',
          en: 'If there is suffering that serves no known good, you need either to show that it is not really pointless, or to refine your view of God’s attributes. Religious philosophers have worked seriously along both paths.',
        },
        thinker: { az: 'Uilyam Rou', en: 'William Rowe' },
      },
      disagree: {
        position: 'atheism',
        principle: {
          az: 'Bir fərziyyə müşahidəni rəqibindən daha gözlənilən edirsə, həmin müşahidə o fərziyyənin xeyrinə dəlildir.',
          en: 'If one hypothesis makes an observation more expected than its rival does, the observation is evidence for it.',
        },
        pressure: {
          az: 'Şərin varlığını Tanrının əleyhinə dəlil sayırsansa, eyni dəlil məntiqi ilə həyata uyğun kainatı onun lehinə dəlil kimi qəbul etmək lazım gəlmirmi? Yoxsa iki hal arasında fərq var — məsələn, multiverse və ya müşahidəçi seçimi?',
          en: 'If you count evil as evidence against God, does the same logic of evidence not count a life-permitting universe as evidence for? Or is there a difference between the cases — the multiverse, say, or observer selection?',
        },
        thinker: { az: 'Robin Kollins', en: 'Robin Collins' },
      },
      unsure: {
        position: 'agnosticism',
        principle: {
          az: 'Bəzi seçimlərdən qaçmaq olmur; qərar verməmək də praktikada bir seçim ola bilər.',
          en: 'Some choices cannot be avoided; not deciding can itself be a choice in practice.',
        },
        pressure: {
          az: 'Mühakiməni təxirə salmaq neytral görünür. Amma həyatını praktikada bir cavaba uyğun yaşayırsansa, gözləmənin də həqiqəti qaçırmaq riski var. Əmin olmamağın dürüstlüyü ilə bu risk arasında necə tarazlıq qurursan?',
          en: 'Suspending judgment looks neutral. But if in practice you live by one answer, waiting carries its own risk of missing the truth. How do you balance the honesty of being unsure against that risk?',
        },
        thinker: { az: 'Uilyam Ceyms', en: 'William James' },
      },
    },
  },
}
