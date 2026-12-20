import type { Challenge } from './types'

export const harm: Challenge = {
  id: 'harm',
  question: 'ethics',
  title: { az: 'Məqsəd vasitəni doğruldurmu?', en: 'Does the end justify the means?' },
  short: {
    az: 'Nəticələr hər şeydirmi, yoxsa bəzi hərəkətlər daha yaxşı nəticə üçün belə qadağandır?',
    en: 'Are outcomes everything, or are some acts forbidden even for a better outcome?',
  },
  intro: {
    az: 'İdarəsiz vaqon relslə beş nəfərə doğru gedir. Yanında bir qol var: onu çəksən, vaqon yan xəttə keçəcək və orada bir nəfəri vuracaq. Bu sual — “trolley problemi” — Filippa Futun 1967-ci il məqaləsindən gəlir. Məsələ vaqon deyil: məsələ, daha çox insanı xilas etmək üçün birinə zərər verməyin nə vaxt (və ümumiyyətlə) icazəli olmasıdır. Həkimlər, hakimlər, mühəndislər bu sualla real həyatda qarşılaşır.',
    en: 'A runaway trolley is heading towards five people. Next to you is a lever: pull it and the trolley will switch to a side track, where it will hit one person. This question — the “trolley problem” — comes from a 1967 paper by Philippa Foot. The point is not trolleys: it is when (if ever) it is permitted to harm one person in order to save more. Doctors, judges and engineers face this question in real life.',
  },
  concepts: ['trolley', 'utilitarianism', 'deontology', 'double-effect'],
  positions: [
    {
      id: 'numbers',
      name: { az: 'Bəli — daha çox həyat xilas edilməlidir', en: 'Yes — more lives should be saved' },
      short: {
        az: 'Doğru hərəkət ən yaxşı nəticəni verən hərəkətdir; beş həyat bir həyatdan çoxdur (konsekvensializm).',
        en: 'The right act is the one with the best outcome; five lives count for more than one (consequentialism).',
      },
      argument: {
        premises: [
          {
            az: 'Hər insanın həyatı eyni dəyərə malikdir.',
            en: 'Every person’s life has equal worth.',
          },
          {
            az: 'Həyatlar eyni dəyərdədirsə, beş həyat bir həyatdan daha çox önəmlidir.',
            en: 'If lives have equal worth, five lives matter more than one.',
          },
          {
            az: 'Əlimizdən gəlirsə, daha pis nəticənin qarşısını almalıyıq.',
            en: 'When we can, we should prevent the worse outcome.',
          },
        ],
        conclusion: {
          az: 'Deməli, beş nəfəri xilas etmək üçün birini qurban verməliyik.',
          en: 'Therefore, we should sacrifice one to save five.',
        },
        notes: [
          {
            az: 'Demək olar ki, hamı qəbul edir — bu, mübahisənin ortaq zəminidir.',
            en: 'Almost everyone accepts this — it is the common ground of the debate.',
          },
          {
            az: 'Con Taurek (1977) bunu rədd edib: əzab insanlar arasında toplanmır; beş nəfərin hər biri yalnız öz həyatını itirir. O, hətta püşk atmağı təklif edib. Filosofların çoxu yenə də sayın önəmli olduğunu düşünür, amma bunu əsaslandırmaq göründüyündən çətindir.',
            en: 'John Taurek (1977) rejected this: suffering does not add up across people; each of the five loses only their own life. He even proposed tossing a coin. Most philosophers still think numbers count, but justifying it is harder than it looks.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Deontoloqlar deyir: yaxşı nəticəyə hansı yolla çatdığımız önəmlidir. Bəzi hərəkətlər — məsələn, günahsız birini öldürmək — daha yaxşı nəticə üçün belə qadağandır.',
            en: 'This is the most disputed step. Deontologists say it matters how we bring about a good outcome. Some acts — killing an innocent person, for example — are forbidden even for a better result.',
          },
        ],
        contested: 2,
        validity: {
          az: 'Etibarlıdır: həyatlar bərabərdirsə, beşi birdən çox önəmlidir; daha pis nəticənin qarşısını almalıyıqsa, beşi xilas etməliyik. Diqqət et: arqument vaqona aid heç nə demir. Doğrudursa, eyni hesabla bir xəstəni öldürüb orqanlarını beş xəstəyə vermək də lazımdır.',
          en: 'Valid: if lives are equal, five matter more than one; if we should prevent the worse outcome, we should save the five. Notice that the argument says nothing about trolleys. If it is sound, the same sum seems to require killing one patient to give his organs to five.',
        },
        source: {
          az: 'Klassik utilitarizmin ümumi forması (Bentam, Mill); trolley halını Filippa Fut (1967) təqdim edib.',
          en: 'The general form of classical utilitarianism (Bentham, Mill); the trolley case was introduced by Philippa Foot (1967).',
        },
      },
      objection: {
        title: { az: 'Orqan köçürmə', en: 'Transplant' },
        text: {
          az: 'Cərrahın beş xəstəsi var: birinə ürək, ikisinə böyrək, ikisinə ağciyər lazımdır, yoxsa öləcəklər. Müayinəyə sağlam bir gənc gəlib — orqanları hamısına uyğundur. Onu öldürüb orqanlarını bölüşdürsə, beş nəfər yaşayacaq. Arqumentin deyəsən bunu tələb edir. Amma demək olar ki, heç kim cərrahın belə etməli olduğunu düşünmür. Vaqonla bu haldakı fərq nədir?',
          en: 'A surgeon has five patients: one needs a heart, two need kidneys, two need lungs, or they will die. A healthy young man comes in for a check-up — his organs match them all. If she kills him and shares out his organs, five people will live. Your argument seems to require this. Yet almost nobody thinks the surgeon should do it. What is the difference from the trolley?',
        },
        source: {
          az: 'Cudit Carvis Tomson, “Öldürmək, ölümə buraxmaq və trolley problemi” (1976) və “Trolley problemi” (1985).',
          en: 'Judith Jarvis Thomson, “Killing, Letting Die, and the Trolley Problem” (1976) and “The Trolley Problem” (1985).',
        },
      },
      replies: [
        {
          id: 'rules',
          move: 'distinguish',
          text: {
            az: 'Ayrı-ayrı hərəkətləri yox, qaydaları qiymətləndirmək lazımdır: xəstəxanaların xəstə öldürdüyü dünyada heç kim həkimə getməzdi və hamı daha pis yaşayardı.',
            en: 'We should judge rules, not single acts: in a world where hospitals kill patients, nobody would see a doctor and everyone would be worse off.',
          },
          explain: {
            az: 'Bu, “qayda konsekvensializmi”dir (məsələn, Bred Huker, 2000): doğru hərəkət ən yaxşı nəticə verən qaydalar sisteminə uyğun hərəkətdir. Mill də gündəlik əxlaq qaydalarının əhəmiyyətini vurğulayırdı.',
            en: 'This is “rule consequentialism” (for example Brad Hooker, 2000): the right act is the one that follows the set of rules with the best results. Mill, too, stressed the importance of everyday moral rules.',
          },
          cost: {
            az: 'Bir halda qaydanı pozmaq həqiqətən daha yaxşı nəticə verirsə (məsələn, heç kim bilməyəcəksə), niyə qaydaya əməl etməli? Filosof Cek Smart bunu “qaydaya sitayiş” adlandırıb.',
            en: 'If breaking the rule really gives a better result in one case (say, nobody will ever know), why follow the rule? J. J. C. Smart called this “rule worship”.',
          },
        },
        {
          id: 'bite',
          move: 'accept',
          text: {
            az: 'Həqiqətən beş nəfəri xilas edirsə və başqa zərər yoxdursa, cərrah bunu etməlidir. Hisslərimiz faydalı vərdişdir, əxlaqi həqiqət deyil.',
            en: 'If it truly saves five and causes no further harm, the surgeon should do it. Our feelings are useful habits, not moral truths.',
          },
          explain: {
            az: 'Bəzi konsekvensialistlər belə hallarda intuisiyalara güvənməməyi təklif edir: onlar köhnə vərdişlərin və hisslərin məhsulu ola bilər (Piter Sinqer, “Etika və intuisiyalar”, 2005).',
            en: 'Some consequentialists propose distrusting intuitions in such cases: they may be products of old habits and emotions (Peter Singer, “Ethics and Intuitions”, 2005).',
          },
          cost: {
            az: 'Demək olar ki, hamının dəhşətli saydığı nəticəni qəbul edirsən. Həm də izah etməlisən: niyə intuisiyalara burada güvənmək olmaz, amma başqa yerdə (məsələn, “əzab pisdir”) olar?',
            en: 'You accept a conclusion almost everyone finds monstrous. And you must explain why intuitions cannot be trusted here but can be elsewhere (say, “suffering is bad”).',
          },
        },
        {
          id: 'threshold',
          move: 'revise',
          text: {
            az: 'Say önəmlidir, amma sərhədi var: bəzi hərəkətlər yalnız fəlakət həddində icazəli olur.',
            en: 'Numbers matter, but within limits: some acts become permissible only when the stakes are catastrophic.',
          },
          explain: {
            az: 'Buna “hədd deontologiyası” deyilir: hüquqlar müəyyən həddə qədər qorunur, fəlakət böyük olanda isə nəticələr üstün gəlir. Bu, artıq qarışıq mövqedir.',
            en: 'This is called “threshold deontology”: rights hold up to a point, and when the catastrophe is great enough, outcomes win. It is a mixed position.',
          },
          cost: {
            az: 'Hədd haradadır və niyə orada? Dəqiq xətt özbaşına görünür, qeyri-dəqiq xətt isə az şey deyir. Həm də artıq saf konsekvensializmdən imtina etmisən.',
            en: 'Where is the threshold, and why there? A precise line looks arbitrary; a vague one says little. And you have left pure consequentialism behind.',
          },
        },
      ],
    },
    {
      id: 'constraints',
      name: { az: 'Xeyr — günahsızı qurban vermək olmaz', en: 'No — you may not sacrifice the innocent' },
      short: {
        az: 'Bəzi hərəkətlər daha yaxşı nəticə üçün belə qadağandır; insan alət deyil (deontologiya).',
        en: 'Some acts are forbidden even for a better outcome; a person is not a tool (deontology).',
      },
      argument: {
        premises: [
          {
            az: 'Günahsız bir insanı məqsədə çatmaq üçün vasitə kimi öldürmək yanlışdır.',
            en: 'It is wrong to kill an innocent person as a means to an end.',
          },
          {
            az: 'Beş nəfəri xilas etmək üçün birini qurban vermək onu vasitə kimi istifadə etməkdir.',
            en: 'Sacrificing one to save five is using that one as a means.',
          },
        ],
        conclusion: {
          az: 'Deməli, beş nəfəri xilas etmək üçün birini qurban vermək yanlışdır.',
          en: 'Therefore, sacrificing one to save five is wrong.',
        },
        notes: [
          {
            az: 'Kantın “insanlığı heç vaxt sadəcə vasitə kimi işlətmə” formuluna söykənir. Konsekvensialistlər belə mütləq qadağanın olduğunu rədd edir.',
            en: 'Rests on Kant’s formula “never treat humanity merely as a means”. Consequentialists deny that any such absolute constraint exists.',
          },
          {
            az: 'Ən çox mübahisə olunan addım budur. Vaqon halında yan xətdəki adam vasitə deyil: o orada olmasaydı, beş nəfər yenə xilas olardı. Onun ölümü əvvəlcədən görülən yan təsirdir. Deməli, ikinci müqəddimə orqan köçürməyə uyğun gəlir, amma vaqona o qədər də yox.',
            en: 'This is the most disputed step. In the trolley case the person on the side track is not a means: if he were not there, the five would be saved just the same. His death is a foreseen side effect. So the second premise fits Transplant, but not obviously the trolley.',
          },
        ],
        contested: 1,
        validity: {
          az: 'Etibarlıdır, amma diqqət et: o, yalnız ikinci müqəddimənin doğru olduğu hallar üçün işləyir. Orqan köçürmədə doğrudur. Vaqonda isə şübhəlidir — deməli, bu arqument qolu çəkməyi qadağan etməyə bilər.',
          en: 'Valid — but notice that it only covers cases where the second premise is true. It is true of Transplant. In the trolley case it is doubtful — so this argument may not forbid pulling the lever at all.',
        },
        source: {
          az: 'Kantın “insanlıq formulu”na əsaslanır (“Əxlaq metafizikasının əsası”, 1785).',
          en: 'Based on Kant’s “formula of humanity” (Groundwork of the Metaphysics of Morals, 1785).',
        },
      },
      objection: {
        title: { az: 'Deontologiyanın paradoksu', en: 'The paradox of deontology' },
        text: {
          az: 'Tutaq ki, günahsızı öldürmək o qədər pisdir ki, qadağandır. İndi təsəvvür et: sən bir günahsızı öldürməsən, başqası beş günahsızı öldürəcək. Öldürmək ən pis şeydirsə, daha az öldürmə olmasını istəməməlisənmi? Sənin qaydan elə şeyin daha çox baş verməsinin qarşısını almağı qadağan edir ki, onu yanlış sayır.',
          en: 'Suppose killing an innocent is so bad that it is forbidden. Now imagine: unless you kill one innocent person, someone else will kill five innocents. If killing is the worst thing, should you not want fewer killings? Your rule forbids you from preventing more of the very thing it calls wrong.',
        },
        source: {
          az: 'Səmuel Şeffler, “Konsekvensializmin rəddi” (1982); bu tapmacanı daha əvvəl Robert Nozik (“Anarxiya, dövlət və utopiya”, 1974) qeyd edib.',
          en: 'Samuel Scheffler, The Rejection of Consequentialism (1982); the puzzle was noted earlier by Robert Nozick (Anarchy, State, and Utopia, 1974).',
        },
      },
      replies: [
        {
          id: 'victim',
          move: 'deny',
          text: {
            az: 'Öldürmək ona görə yanlış deyil ki, dünyada “pis nəticə” yaradır; ona görə yanlışdır ki, qurbanın hüququnu pozur. Hüquqlar azaldılmalı bir “miqdar” deyil.',
            en: 'Killing is not wrong because it adds a “bad outcome” to the world; it is wrong because it violates the victim’s rights. Rights are not a quantity to be minimised.',
          },
          explain: {
            az: 'F. M. Kamm bunu “toxunulmazlıq” ideyası ilə izah edir: insanların qurban verilə bilmədiyi dünyada hər kəsin statusu daha yüksəkdir — o beş nəfərin də (“Mürəkkəb etika”, 2007).',
            en: 'F. M. Kamm explains this through “inviolability”: in a world where people may not be sacrificed, everyone has a higher status — the five included (Intricate Ethics, 2007).',
          },
          cost: {
            az: 'O beş nəfər də eyni statusa malikdir — və ölür. Bu yüksək “status” onların həyatına dəyərmi?',
            en: 'The five have the same status — and they die. Is this higher “status” worth their lives?',
          },
        },
        {
          id: 'agent',
          move: 'distinguish',
          text: {
            az: 'Mənim borcum dünyada daha az öldürmə olmasını təmin etmək deyil, özüm öldürməməkdir. Mənim etdiyimlə baş verənlər fərqlidir.',
            en: 'My duty is not to make the world contain fewer killings, but not to kill. What I do differs from what merely happens.',
          },
          explain: {
            az: 'Bu, “agentə nisbi” səbəblər ideyasıdır: hər kəsin öz hərəkətlərinə aid xüsusi səbəbləri var. Tomas Neyql bu fərqi və paradoksu “Heç bir yerdən baxış” (1986) əsərində təhlil edib.',
            en: 'This is the idea of “agent-relative” reasons: each person has special reasons concerning their own actions. Thomas Nagel analysed this distinction and the paradox in The View from Nowhere (1986).',
          },
          cost: {
            az: 'İzah etməlisən ki, sənin əllərinin təmiz qalması niyə beş həyatdan önəmlidir. Tənqidçilər bunu “əxlaqi özünü sevmə” adlandırır.',
            en: 'You must explain why keeping your own hands clean matters more than five lives. Critics call this “moral self-indulgence”.',
          },
        },
        {
          id: 'integrity',
          move: 'accept',
          text: {
            az: 'Bəli, bəzən qaydam daha çox pisliyin baş verməsinə yol açır. Əxlaq ən yaxşı nəticələr istehsal edən maşın deyil.',
            en: 'Yes, sometimes my rule lets more wrong happen. Morality is not a machine for producing the best outcomes.',
          },
          explain: {
            az: 'Bernard Uilyams (“Utilitarizm: lehinə və əleyhinə”, 1973) yazırdı ki, insanı hər an ümumi hesabın aləti sayan etika onun bütövlüyünü — öz dəyərləri ilə yaşamasını — məhv edir.',
            en: 'Bernard Williams (Utilitarianism: For and Against, 1973) argued that an ethics which treats a person at every moment as an instrument of the overall sum destroys their integrity — their living by their own values.',
          },
          cost: {
            az: 'Prinsipinə sadiq qalmağın daha çox günahsızın ölümünə səbəb ola biləcəyini qəbul edirsən — hətta qurbanın özü də onu pozmağını istədiyi hallarda.',
            en: 'You accept that keeping your principle can cost more innocent lives — even in cases where the victim himself would want you to break it.',
          },
        },
      ],
    },
    {
      id: 'double-effect',
      name: { az: 'Fərq var — yan təsir vasitə deyil', en: 'It depends — a side effect is not a means' },
      short: {
        az: 'Qolu çəkmək olar, cərrahın öldürməsi olmaz: ölüm vasitə yox, yan təsir olanda icazəli ola bilər (ikili təsir prinsipi).',
        en: 'Pulling the lever is allowed, the surgeon’s killing is not: a death may be permitted when it is a side effect, not a means (double effect).',
      },
      argument: {
        premises: [
          {
            az: 'Həm yaxşı, həm pis nəticəsi olan hərəkət bu şərtlərlə icazəli ola bilər: hərəkətin özü yanlış deyil, pis nəticə nə məqsəd, nə də vasitə kimi istənmir, yaxşı nəticə isə pis nəticəyə mütənasibdir.',
            en: 'An act with a good and a bad effect may be permitted if: the act itself is not wrong, the bad effect is intended neither as an end nor as a means, and the good is proportionate to the bad.',
          },
          {
            az: 'Qolu çəkmək bu şərtlərə uyğundur: təhlükəni yayındırmaq özlüyündə yanlış deyil, yan xətdəki adamın ölümü istənmir (o olmasaydı, beşi yenə xilas olardı), beş həyat bir həyata mütənasibdir.',
            en: 'Pulling the lever meets these conditions: diverting a threat is not wrong in itself, the death on the side track is not intended (without him the five would still be saved), and five lives are proportionate to one.',
          },
        ],
        conclusion: {
          az: 'Deməli, qolu çəkmək icazəlidir; ölümü vasitə olan orqan köçürmə isə icazəli deyil.',
          en: 'Therefore, pulling the lever is permitted — while Transplant, where the death is the means, is not.',
        },
        notes: [
          {
            az: 'Kökü Foma Akvinalıya gedib çıxır və tibb etikasında hələ də işlənir (məsələn, ölümü sürətləndirə bilən ağrıkəsici). Tənqidçilər soruşur: nəticə eynidirsə, niyə niyyət hərəkətin icazəli olub-olmamasını dəyişsin? Niyyət hərəkəti yox, insanın xarakterini göstərir (Tomson; T. M. Skenlon, 2008).',
            en: 'Its roots go back to Thomas Aquinas, and it is still used in medical ethics (for example, pain relief that may hasten death). Critics ask why intention should change whether an act is permitted when the outcome is the same — intention shows the agent’s character, not what she may do (Thomson; T. M. Scanlon, 2008).',
          },
          {
            az: 'Adi vaqon halına yaxşı uyğun gəlir — amma etiraza bax: bir az dəyişdirilmiş hal onu sınağa çəkir.',
            en: 'It fits the ordinary trolley case well — but see the objection: a slightly altered case puts it to the test.',
          },
        ],
        contested: 0,
        validity: {
          az: 'Etibarlıdır: ikinci müqəddimə qolu çəkməyin birinci müqəddimədəki şərtlərə uyğun olduğunu deyir, nəticə də buradan çıxır. Sual budur ki, prinsip doğrudurmu və vaqon halına həqiqətən uyğun gəlirmi?',
          en: 'Valid: the second premise says pulling the lever meets the conditions of the first, and the conclusion follows. The questions are whether the principle is true and whether the trolley case really meets it.',
        },
        source: {
          az: 'Foma Akvinalı, “İlahiyyat xülasəsi”, II-II, 64-cü sual, 7-ci maddə (özünümüdafiə haqqında); şərtli forma sonrakı katolik əxlaq ilahiyyatında (XIX əsr) işlənib; vaqon halına Fut (1967) tətbiq edib.',
          en: 'Thomas Aquinas, Summa Theologiae II-II, question 64, article 7 (on self-defence); the formal conditions were developed in later Catholic moral theology (19th c.); Foot (1967) applied it to the trolley case.',
        },
      },
      objection: {
        title: { az: 'Dairəvi xətt', en: 'The Loop' },
        text: {
          az: 'İndi yan xətt dairə vurub əsas xəttə qayıdır. Vaqonu yan xəttə yönəltsən, o dövrə vurub beş nəfəri arxadan vuracaq — bir şərtlə: yan xətdəki adamın bədəni onu dayandırmasa. Yəni beş nəfər yalnız vaqon ona dəydiyi üçün xilas olur: onun ölümü artıq vasitədir. Amma çox insan düşünür ki, burada qolu çəkmək adi haldakı qədər icazəlidir. Bir parça əlavə rels hərəkəti icazəlidən qadağana çevirə bilərmi?',
          en: 'Now the side track loops back to the main line. If you divert the trolley, it will go round and hit the five from behind — unless the man on the side track stops it with his body. So the five are saved only because the trolley hits him: his death is now a means. Yet many people think pulling the lever here is as permissible as in the ordinary case. Can a short extra piece of track turn a permitted act into a forbidden one?',
        },
        source: {
          az: 'Cudit Carvis Tomson, “Trolley problemi”, Yale Law Journal (1985).',
          en: 'Judith Jarvis Thomson, “The Trolley Problem”, Yale Law Journal (1985).',
        },
      },
      replies: [
        {
          id: 'triple',
          move: 'distinguish',
          text: {
            az: 'Dairədə qolu onun orada olduğunu bildiyim üçün çəkirəm, amma onun ölməsi məqsədi ilə çəkmirəm.',
            en: 'In the Loop I pull the lever because I know he is there — not in order that he die.',
          },
          explain: {
            az: 'F. M. Kammın “üçlü təsir” prinsipi (“Mürəkkəb etika”, 2007) bir nəticəyə “görə” hərəkət etməklə onu “məqsəd edərək” hərəkət etməyi fərqləndirir.',
            en: 'F. M. Kamm’s “doctrine of triple effect” (Intricate Ethics, 2007) distinguishes acting “because of” an effect from acting “in order to” bring it about.',
          },
          cost: {
            az: 'Fərq çox incədir. Tənqidçilər soruşur: o, real əxlaqi fərqi izləyir, yoxsa sözlə oyundur?',
            en: 'The distinction is very fine. Critics ask whether it tracks a real moral difference or is a play on words.',
          },
        },
        {
          id: 'bite',
          move: 'accept',
          text: {
            az: 'Onda dairədə qolu çəkmək qadağandır. Bu haldakı intuisiyalarımız yanılır.',
            en: 'Then pulling the lever in the Loop is forbidden. Our intuitions about this case are mistaken.',
          },
          explain: {
            az: 'İkili təsirin bəzi müdafiəçiləri məhz bunu qəbul edir: prinsip ardıcıl tətbiq olunmalıdır.',
            en: 'Some defenders of double effect accept exactly this: the principle must be applied consistently.',
          },
          cost: {
            az: 'Qəbul etməlisən ki, qısa bir rels parçası icazəli hərəkəti qadağana çevirir — bu, çoxlarına inandırıcı görünmür.',
            en: 'You must accept that a short piece of track turns a permitted act into a forbidden one — which strikes many as implausible.',
          },
        },
        {
          id: 'bystander',
          move: 'revise',
          text: {
            az: 'Bəlkə adi halda da kənar adam qolu çəkməməlidir: özümün ödəməyə hazır olmadığım bədəli başqasının üzərinə qoya bilmərəm.',
            en: 'Perhaps even in the ordinary case a bystander should not pull the lever: I may not impose on someone else a cost I would not accept myself.',
          },
          explain: {
            az: 'Tomson özü sonralar (“Vaqonu döndərmək”, 2008) bu nəticəyə gəldi: sürücü vaqonu döndərə bilər, kənar adam isə yox.',
            en: 'Thomson herself later reached this conclusion (“Turning the Trolley”, 2008): the driver may turn the trolley, but a bystander may not.',
          },
          cost: {
            az: 'Çoxlarının açıq-aşkar icazəli saydığı halda beş nəfərin ölməsinə razı olursan — və ikili təsiri izah kimi tərk edirsən.',
            en: 'You accept five deaths in a case most people find clearly permissible — and you abandon double effect as the explanation.',
          },
        },
      ],
    },
  ],
  twist: {
    title: { az: 'Körpü', en: 'The footbridge' },
    text: {
      az: 'İndi sən relsin üstündəki körpüdəsən. Vaqonu dayandırmağın yeganə yolu yanındakı iri adamı itələyib relsə salmaqdır: onun bədəni vaqonu dayandıracaq, beş nəfər yaşayacaq. Qolu çəkəcəyini deyənlərin çoxu bu adamı itələməyəcəyini deyir. Coşua Qrin və həmkarları (2001) göstərdi ki, belə “şəxsi” dilemmalar beynin emosiya ilə bağlı sahələrini daha çox işə salır. Qrinə görə fərq əxlaqi səbəb yox, emosional reaksiyadır; başqaları cavab verir ki, emosiyalar real əxlaqi fərqləri hiss edə bilər.',
      en: 'Now you are on a footbridge over the track. The only way to stop the trolley is to push a large man next to you onto the rails: his body will stop it, and five will live. Most people who say they would pull the lever say they would not push. Joshua Greene and colleagues (2001) found that such “personal” dilemmas engage brain areas linked to emotion more strongly. Greene argues the difference is an emotional reaction, not a moral reason; others reply that emotions can register real moral differences.',
    },
    question: {
      az: 'Qolu çəkməklə adamı itələmək arasında əxlaqi fərq varmı?',
      en: 'Is there a moral difference between pulling the lever and pushing the man?',
    },
    options: [
      {
        id: 'means',
        text: {
          az: 'Bəli — itələmək onu vasitə kimi istifadə etməkdir, qol isə yox.',
          en: 'Yes — pushing uses him as a means; the lever does not.',
        },
        note: {
          az: 'Bu, Kant və ikili təsir cavabıdır. Amma dairəvi xətti xatırla: orada da qurbanın bədəni vaqonu dayandırır. Dairədə qolu çəkərdinsə, “vasitə — yan təsir” fərqi bütün hekayə ola bilməz.',
          en: 'This is the Kantian and double-effect answer. But remember the Loop: there, too, the victim’s body stops the trolley. If you would pull the lever in the Loop, the means/side-effect distinction cannot be the whole story.',
        },
      },
      {
        id: 'feel',
        text: {
          az: 'Bəli, amma niyəsini tam deyə bilmirəm — sadəcə fərqli hiss olunur.',
          en: 'Yes, but I cannot fully say why — it just feels different.',
        },
        note: {
          az: 'Qrinin sonrakı tədqiqatları göstərdi ki, mühakimələrə itələmənin fiziki gücü belə təsir edir — bu isə əxlaqi baxımdan önəmsiz görünür. Digər tərəfdən, intuisiyalar prinsipi deyə bilməmişdən əvvəl də dəlil ola bilər — gözümüzün gördüyü kimi.',
          en: 'Greene’s later studies suggested that even the physical force of the push affects judgments — which seems morally irrelevant. On the other hand, intuitions can be evidence before we can state the principle — like what our eyes see.',
        },
      },
      {
        id: 'no',
        text: {
          az: 'Xeyr — hər ikisi bir həyatı beşə dəyişir; fərqli olan yalnız hisslərimizdir.',
          en: 'No — both trade one life for five; only our feelings differ.',
        },
        note: {
          az: 'Bu, ardıcıl konsekvensialist cavabdır. Onda orqan köçürməni də qəbul etməli və ya oradakı fərqi göstərməlisən.',
          en: 'That is the consistent consequentialist answer. Then you must accept Transplant too, or show what is different there.',
        },
      },
    ],
    source: {
      az: 'Tomson (1985); Qrin və həmkarları, Science (2001).',
      en: 'Thomson (1985); Greene and colleagues, Science (2001).',
    },
  },
  openQuestion: {
    az: 'Daha pis bir şeyin qarşısını almaq üçün belə heç vaxt etməyəcəyin bir şey varmı? Varsa, onu fərqli edən nədir?',
    en: 'Is there anything you would never do, even to prevent something worse? If so, what makes it different?',
  },
  people: ['bentham', 'mill', 'kant', 'aquinas', 'singer'],
  experiments: ['p-trolley'],
  reading: [
    {
      work: { az: 'Filippa Fut — Abort problemi və ikili təsir prinsipi (1967)', en: 'Philippa Foot — The Problem of Abortion and the Doctrine of the Double Effect (1967)' },
      why: { az: 'Trolley probleminin doğulduğu məqalə.', en: 'The paper in which the trolley problem was born.' },
    },
    {
      work: { az: 'Cudit Carvis Tomson — Trolley problemi (1985)', en: 'Judith Jarvis Thomson — The Trolley Problem (1985)' },
      why: { az: 'Orqan köçürmə, dairə və körpü halları bir yerdə.', en: 'Transplant, the Loop and the footbridge in one place.' },
    },
    {
      work: { az: 'Devid Edmonds — İri adamı öldürərdinmi? (2013)', en: 'David Edmonds — Would You Kill the Fat Man? (2013)' },
      why: { az: 'Bütün mübahisənin oxunaqlı tarixi.', en: 'A readable history of the whole debate.' },
    },
  ],
}
