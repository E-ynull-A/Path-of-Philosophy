import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'stoic',
  lead: {
    az: 'Eramızdan əvvəl təxminən 300-cü ildə Afinada yaranmış məktəb. Fəzilətin yeganə həqiqi xeyir olduğunu öyrədir və fəlsəfəni məntiq, fizika və etikadan ibarət vahid sistem kimi qurur.',
    en: 'A school founded in Athens around 300 BCE. It teaches that virtue is the only true good and builds philosophy as one system of logic, physics and ethics.',
  },
  tags: ['stoicism', 'determinism', 'compatibilism'],
  sections: [
    {
      id: 'what',
      title: { az: 'Stoisizm nədir?', en: 'What is Stoicism?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Stoisizm qədim yunan-Roma fəlsəfə məktəbidir. Onu eramızdan əvvəl təxminən 300-cü ildə Kitionlu Zenon Afinada qurub. Adını şəhərin agorasındakı rəngli eyvandan — *stoa poikilê*dən alıb, çünki Zenon dərslərini orada keçirdi.',
            en: 'Stoicism is an ancient Greek and Roman school of philosophy, founded in Athens around 300 BCE by Zeno of Citium. It takes its name from the painted porch in the city’s agora — the *stoa poikilê* — where Zeno taught.',
          },
          cite: ['sep', 'iep'],
        },
        {
          type: 'p',
          text: {
            az: 'Məktəbin əsas iddiası sadə görünür, amma radikaldır: insan üçün yeganə həqiqi xeyir fəzilətdir və xoşbəxtlik (*eudaimonia*) üçün fəzilət həm zəruri, həm də kafidir. Sağlamlıq, var-dövlət, şöhrət isə nə xeyir, nə də şərdir — onlar “fərqsiz” (*adiaphora*) şeylərdir.',
            en: 'Its central claim sounds simple but is radical: virtue is the only true good for a human being, and it is both necessary and sufficient for happiness (*eudaimonia*). Health, wealth and reputation are neither good nor bad — they are “indifferents” (*adiaphora*).',
          },
          cite: ['sep'],
        },
        {
          type: 'p',
          text: {
            az: 'Stoisizmi yalnız “sakit qalmaq sənəti” kimi təsəvvür etmək səhvdir. Stoiklər fəlsəfəni üç hissəli sistem kimi qururdular — məntiq, fizika və etika — və etik nəticələrini təbiət və bilik haqqında nəzəriyyələrlə əsaslandırırdılar. Eyni zamanda, IEP-in vurğuladığı kimi, bu fəlsəfə gündəlik həyatda tətbiq olunmaq üçün nəzərdə tutulmuşdu.',
            en: 'Picturing Stoicism as merely “the art of staying calm” is a mistake. The Stoics built philosophy as a three-part system — logic, physics and ethics — and grounded their ethics in theories of nature and knowledge. At the same time, as the IEP stresses, it was a philosophy meant to be applied in everyday living.',
          },
          cite: ['sep', 'iep'],
        },
      ],
    },
    {
      id: 'history',
      title: { az: 'Tarixi yaranma və inkişaf', en: 'Origins and development' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Stoisizm Sokratın və kiniklərin təsiri altında yarandı və epikürçülər, Akademiyanın skeptikləri ilə uzun mübahisələrdə formalaşdı. Tədqiqatçılar adətən üç mərhələ ayırırlar, amma SEP qeyd edir ki, “Erkən Stoa” və “Orta Stoisizm” adlarının özü də mübahisəlidir.',
            en: 'Stoicism grew out of the influence of Socrates and the Cynics and took shape in long debates with the Epicureans and the sceptics of the Academy. Scholars usually distinguish three phases, though the SEP notes that the labels “Old Stoa” and “Middle Stoicism” are themselves debated.',
          },
          cite: ['iep', 'sep'],
        },
        {
          type: 'timeline',
          items: [
            {
              when: { az: 'e.ə. t. 300', en: 'c. 300 BCE' },
              what: { az: 'Kitionlu Zenon Afinada məktəbi qurur.', en: 'Zeno of Citium founds the school in Athens.' },
              cite: ['sep'],
            },
            {
              when: { az: 'e.ə. III əsr', en: '3rd c. BCE' },
              what: {
                az: 'Assoslu Kleanf Zenonun yerinə keçir. Soli Xrisippi (t. e.ə. 230–206) məktəbə başçılıq edir və sistemi qaydaya salır — SEP onu məktəbin ən önəmli nəzəriyyəçisi adlandırır.',
                en: 'Cleanthes of Assos succeeds Zeno. Chrysippus of Soli (head c. 230–206 BCE) systematises the doctrine — the SEP calls him the school’s foremost theorist.',
              },
              cite: ['sep'],
            },
            {
              when: { az: 'e.ə. 155', en: '155 BCE' },
              what: {
                az: 'Stoik Babilli Diogen Afina filosoflarının Romaya göndərilən heyətindədir — fəlsəfə Romaya doğru yayılır.',
                en: 'The Stoic Diogenes of Babylon is among the Athenian philosophers sent to Rome — philosophy begins to move towards Rome.',
              },
              cite: ['iep'],
            },
            {
              when: { az: 'e.ə. II–I əsrlər', en: '2nd–1st c. BCE' },
              what: {
                az: 'Orta Stoa: Panaetius və Posidonius Akademiya və aristotelçilərlə ortaq zəmin axtarırlar.',
                en: 'Middle Stoa: Panaetius and Posidonius look for common ground with the Academy and the Aristotelians.',
              },
              cite: ['sep', 'iep'],
            },
            {
              when: { az: 'b.e. I–II əsrlər', en: '1st–2nd c. CE' },
              what: {
                az: 'İmperiya dövrü (Roma Stoası): Seneka, Musonius Rufus, Epiktet, Mark Avreli. Neron Senekaya intihar etməyi əmr edir, Domitian Epikteti sürgün edir.',
                en: 'Imperial (Roman) Stoa: Seneca, Musonius Rufus, Epictetus, Marcus Aurelius. Nero orders Seneca to take his own life; Domitian exiles Epictetus.',
              },
              cite: ['iep'],
            },
            {
              when: { az: '1584', en: '1584' },
              what: {
                az: 'Yustus Lipsius *De Constantia* əsərini nəşr edir — İntibah dövrü neostoisizminin başlanğıcı.',
                en: 'Justus Lipsius publishes *De Constantia* — the start of Renaissance Neostoicism.',
              },
              cite: ['iep'],
            },
          ],
        },
        {
          type: 'note',
          tone: 'history',
          title: { az: 'Mənbələr haqqında', en: 'About the sources' },
          text: {
            az: 'Erkən stoiklərin (Zenon, Kleanf, Xrisipp) əsərləri əsasən itib; onların fikirlərini sonrakı müəlliflərin sitat və xülasələrindən bərpa edirik. Ona görə də “stoiklər belə deyirdi” cümlələri çox vaxt yenidən qurulmuş təsvirdir. Tam əsərləri qalanlar isə əsasən Roma dövrünə aiddir (Seneka, Epiktetin dərslərinin yazıya alınmış variantları, Mark Avreli).',
            en: 'The works of the early Stoics (Zeno, Cleanthes, Chrysippus) are mostly lost; we reconstruct their views from later authors’ quotations and summaries. So “the Stoics said” is often a reconstruction. The complete works that survive are mainly Roman (Seneca, the written-up lectures of Epictetus, Marcus Aurelius).',
          },
          cite: ['sep'],
        },
      ],
    },
    {
      id: 'system',
      title: { az: 'Əsas fəlsəfi sistem', en: 'The philosophical system' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Stoiklər fəlsəfəni üç hissəyə bölürdülər: fizika, məntiq və etika. Bu hissələrin bir-birinə necə bağlı olduğunu göstərmək üçün müqayisələrdən istifadə edirdilər: canlı varlıq (məntiq — sümüklər və vətərlər, etika — ət, fizika — ruh), yumurta (məntiq — qabıq, etika — ağ, fizika — sarı hissə) və bərəkətli tarla (məntiq — hasar, etika — məhsul, fizika — torpaq və ağaclar).',
            en: 'The Stoics divided philosophy into three parts: physics, logic and ethics. To show how they hang together they used images: a living being (logic as bones and sinews, ethics as the flesh, physics as the soul), an egg (logic the shell, ethics the white, physics the yolk) and a fertile field (logic the wall, ethics the fruit, physics the land or trees).',
          },
          cite: ['sep'],
        },
        { type: 'diagram', name: 'stoic-parts', caption: { az: 'Yumurta bənzətməsi: üç hissə bir bütündür (SEP 1.2-dəki təsvirə əsasən).', en: 'The egg image: three parts of one whole (after the description in SEP §1.2).' }, cite: ['sep'] },
        { type: 'h3', id: 'physics', title: { az: 'Fizika: rasional kosmos', en: 'Physics: a rational cosmos' } },
        {
          type: 'p',
          text: {
            az: 'Stoik fizikasına görə həqiqətən mövcud olan yalnız cisimlərdir; zaman, məkan, boşluq və *lekta* (deyilə bilənlər) isə cisimsizdir və sadəcə “qərarlaşır”. Kainatda iki prinsip var: passiv prinsip — maddə, aktiv prinsip — Tanrı və ya Zevslə eyniləşdirilən ağıl (*logos*). Tanrı kainatın içində olan, onu nizamlayan ağıllı od və ya nəfəsdir (*pneuma*).',
            en: 'In Stoic physics only bodies truly exist; time, place, void and *lekta* (“sayables”) are incorporeal and merely “subsist”. The cosmos has two principles: a passive one, matter, and an active one, reason (*logos*), identified with God or Zeus. God is an intelligent, designing fire or breath (*pneuma*) present throughout the cosmos.',
          },
          cite: ['sep'],
        },
        {
          type: 'p',
          text: {
            az: 'Stoiklər səbəbiyyət baxımından [[g:determinism|determinist]] idilər: hər şey taleyin (*heimarmenê*) səbəb zəncirinə daxildir. Amma onlar [[g:compatibilism|kompatibilist]] idilər — determinizmin insan məsuliyyətini ləğv etmədiyini müdafiə edirdilər. Xrisipp silindr və konus bənzətməsi ilə izah edirdi: itələmə hərəkəti başladır, amma necə yuvarlanacağını cismin öz forması müəyyən edir; eləcə də razılığımız “bizdən asılıdır”.',
            en: 'The Stoics were [[g:determinism|determinists]] about causation: everything falls within the causal chain of fate (*heimarmenê*). But they were [[g:compatibilism|compatibilists]] — they argued that determinism does not cancel human responsibility. Chrysippus used the image of a cylinder and a cone: a push starts the motion, but how each rolls depends on its own shape; likewise our assent remains “up to us”.',
          },
          cite: ['sep'],
        },
        { type: 'h3', id: 'logic', title: { az: 'Məntiq və bilik', en: 'Logic and knowledge' } },
        {
          type: 'p',
          text: {
            az: 'Stoiklər üçün məntiq (o cümlədən dialektika) nəyin doğru, nəyin yanlış olduğunu bilmək elmidir. Onlar həqiqət daşıyıcısı kimi təklifləri götürən, beş “sübutsuz” əsas çıxarış növünə söykənən bir məntiq inkişaf etdirdilər; IEP bunu Aristotelin məntiqindən fərqli və müasir təklif məntiqinə yaxın sayır.',
            en: 'For the Stoics, logic (including dialectic) is the science of what is true and false. They developed a logic that takes propositions as the bearers of truth and rests on five basic “indemonstrable” forms of inference; the IEP describes it as different from Aristotle’s and close in spirit to modern propositional logic.',
          },
          cite: ['sep', 'iep'],
        },
        {
          type: 'p',
          text: {
            az: 'Bilik nəzəriyyəsinin mərkəzində təəssürat (*phantasia*) və razılıq (*sunkatathesis*) dayanır. Ağıllı varlıq ona görünəni qəbul edib-etməməyi seçə bilir. Bəzi təəssüratlar “idrakidir” (*katalêptikê*): real şeydən gəlir və onu dəqiq əks etdirir — stoiklər üçün həqiqətin meyarı budur. Tam bilik isə yalnız müdrikə (*sophos*) aiddir.',
            en: 'At the heart of their theory of knowledge are impression (*phantasia*) and assent (*sunkatathesis*). A rational being can choose whether to accept what appears to it. Some impressions are “cognitive” (*katalêptikê*): they come from a real thing and represent it accurately — for the Stoics, this is the criterion of truth. Full knowledge belongs only to the sage (*sophos*).',
          },
          cite: ['sep', 'iep'],
        },
        { type: 'h3', id: 'ethics', title: { az: 'Etika: təbiətlə ahəngdə yaşamaq', en: 'Ethics: living in agreement with nature' } },
        {
          type: 'p',
          text: {
            az: 'Həyatın məqsədi (*telos*) xoşbəxtlikdir və stoiklər onu “təbiətlə ahəngdə yaşamaq” kimi ifadə edirdilər. Burada “təbiət” həm kosmosun rasional nizamını, həm də insanın sosial və ağıllı təbiətini bildirir. Fəzilət biliyin bir növüdür və fəzilətlər bir-birindən ayrılmır: birinə sahib olan hamısına sahibdir.',
            en: 'The goal of life (*telos*) is happiness, which the Stoics put as “living in agreement with nature”. “Nature” here means both the rational order of the cosmos and human nature as rational and social. Virtue is a kind of knowledge, and the virtues are inseparable: whoever has one has them all.',
          },
          cite: ['sep', 'iep'],
        },
      ],
    },
    {
      id: 'concepts',
      title: { az: 'Əsas anlayışlar', en: 'Key concepts' },
      blocks: [
        {
          type: 'concepts',
          items: [
            {
              term: 'aretê',
              name: { az: 'Fəzilət', en: 'Virtue' },
              definition: {
                az: 'Ağlın düzgün vəziyyəti; stoiklərə görə yeganə həqiqi xeyir. Dörd əsas fəzilət: praktik müdriklik, ölçülülük, cəsarət, ədalət.',
                en: 'The right condition of reason; for the Stoics the only true good. Four cardinal virtues: practical wisdom, temperance, courage, justice.',
              },
              plain: { az: 'Yaxşı insan olmaq — doğru görmək və doğru seçmək bacarığı.', en: 'Being a good person — the skill of seeing rightly and choosing rightly.' },
              example: {
                az: 'İşdə yalan deməklə qazanc əldə etmək mümkündür. Stoik üçün qazanc fərqsizdir, yalan isə ədalətsizlikdir — seçim buradan aydın olur.',
                en: 'You could profit at work by lying. For a Stoic the profit is indifferent and the lie is injustice — which settles the choice.',
              },
              role: { az: 'Bütün etik sistemin özü: xoşbəxtlik üçün zəruri və kafi.', en: 'The core of the whole ethics: necessary and sufficient for happiness.' },
              glossary: 'virtue',
              cite: ['sep', 'iep'],
            },
            {
              term: 'adiaphora',
              name: { az: 'Fərqsizlər (üstün tutulan / tutulmayan)', en: 'Indifferents (preferred / dispreferred)' },
              definition: {
                az: 'Nə xeyir, nə şər olan şeylər. Bəziləri təbii olaraq üstün tutulur (sağlamlıq, var-dövlət, təhsil), bəziləri yox (xəstəlik, yoxsulluq).',
                en: 'Things neither good nor bad. Some are naturally preferred (health, wealth, education), others dispreferred (sickness, poverty).',
              },
              plain: { az: 'Sağlamlığı seçmək ağıllıdır, amma xoşbəxtliyin özü ondan asılı deyil.', en: 'It is sensible to choose health, but happiness itself does not depend on it.' },
              example: {
                az: 'İmtahandan yüksək bal almağa çalışmaq düzgündür; bal aşağı gəlsə, bu xarakterini pis etmir.',
                en: 'Aiming for a high exam mark is right; a low mark does not make your character bad.',
              },
              role: {
                az: 'Fəzilətin yeganə xeyir olmasını gündəlik seçimlərlə uzlaşdırır: fəzilət fərqsizlər arasında düzgün seçim etməkdən ibarətdir.',
                en: 'Reconciles “virtue is the only good” with everyday choices: virtue consists in choosing well among indifferents.',
              },
              cite: ['sep', 'iep'],
            },
            {
              term: 'oikeiôsis',
              name: { az: 'Mənimsəmə (yaxınlaşma)', en: 'Appropriation (familiarisation)' },
              definition: {
                az: 'Canlının öz quruluşunu qorumağa təbii meyli; ağıllı insanda bu qayğı ailəyə, dostlara, həmvətənlərə və nəhayət bütün insanlara genişlənir.',
                en: 'A creature’s natural tendency to preserve its own constitution; in a rational human this care widens to family, friends, fellow citizens and finally all people.',
              },
              plain: { az: 'Özünə qayğıdan başlayıb hamıya qayğıya qədər böyüyən dairələr.', en: 'Circles of care that grow from yourself to everyone.' },
              example: {
                az: 'Hierokl bu genişlənməni iç-içə dairələrlə təsvir edirdi — uzaq dairədəki insanları daha yaxına çəkmək lazımdır.',
                en: 'Hierocles pictured this widening as concentric circles — the task is to draw people in the outer circles closer.',
              },
              role: { az: 'Stoik kosmopolitizminin — bütün insanların bir “dünya şəhəri”nin vətəndaşı olması ideyasının əsası.', en: 'The basis of Stoic cosmopolitanism — the idea that all humans are citizens of one “world city”.' },
              cite: ['sep', 'iep'],
            },
            {
              term: 'sunkatathesis',
              name: { az: 'Razılıq (təəssürata “hə” demək)', en: 'Assent (saying “yes” to an impression)' },
              definition: {
                az: 'Ağıllı varlığın təəssüratı doğru kimi qəbul etmə aktı. Təəssürat bizə gəlir; ona razılıq vermək isə bizdən asılıdır.',
                en: 'A rational being’s act of accepting an impression as true. Impressions come to us; giving assent is up to us.',
              },
              plain: { az: '“Mənə belə görünür” ilə “bu, belədir” arasında dayanmaq.', en: 'Pausing between “it seems so to me” and “it is so”.' },
              example: {
                az: 'Dost mesajına cavab vermir. Təəssürat: “Məni saymır.” Razılıq verməzdən əvvəl soruşmaq olar: bunu həqiqətən bilirəmmi?',
                en: 'A friend does not answer your message. Impression: “They don’t care about me.” Before assenting you can ask: do I actually know this?',
              },
              role: { az: 'Həm bilik nəzəriyyəsini, həm də ehtiraslar haqqında təlimi birləşdirir: səhv mühakimə səhv razılıqdır.', en: 'Joins the theory of knowledge to the theory of the passions: a wrong judgement is a wrong assent.' },
              cite: ['sep', 'iep'],
            },
            {
              term: 'pathê / eupatheiai',
              name: { az: 'Ehtiraslar və “yaxşı hisslər”', en: 'Passions and “good feelings”' },
              definition: {
                az: 'Ehtiras (*pathos*) həddindən artıq və ya ağılsız istəkdir; dörd növü var: kədər, qorxu, ehtiras/istək və (ağılsız) həzz. Müdrikdə onların yerinə “yaxşı hisslər” (*eupatheiai*) olur.',
                en: 'A passion (*pathos*) is an excessive or irrational impulse; four kinds: distress, fear, appetite and (irrational) delight. The sage has “good feelings” (*eupatheiai*) instead.',
              },
              plain: { az: 'Stoik hisssiz deyil; o, yanlış mühakimədən doğan hisslərdən azaddır.', en: 'A Stoic is not unfeeling; they are free of feelings born of false judgements.' },
              example: {
                az: 'Qəzəb “mənə haqsızlıq edildi və bu, böyük şərdir” mühakiməsinə razılıqdan doğur. Mühakiməni yoxlamaq qəzəbi də dəyişir.',
                en: 'Anger arises from assenting to “I was wronged and this is a great evil”. Examining the judgement changes the anger too.',
              },
              role: {
                az: 'IEP-ə görə ehtiraslar avtomatik reaksiya deyil, mühakimələrdir; *apatheia* (ehtirassızlıq) isə məqsəd yox, fəzilətli həyatın nəticəsidir.',
                en: 'According to the IEP, passions are judgements, not automatic reactions; *apatheia* is a by-product of the virtuous life, not a goal in itself.',
              },
              cite: ['sep', 'iep'],
            },
            {
              term: 'ta eph’ hêmin',
              name: { az: 'Bizdən asılı olan', en: 'What is up to us' },
              definition: {
                az: 'Epiktetin ayırması: bəzi şeylər bizdən asılıdır (mühakimələrimiz, seçimlərimiz), bəziləri isə yox (bədən, mülk, başqalarının fikri).',
                en: 'Epictetus’ distinction: some things are up to us (our judgements, our choices), others are not (body, property, others’ opinions).',
              },
              plain: { az: 'Enerjini dəyişə biləcəyin şeyə yönəlt.', en: 'Put your effort where you can change something.' },
              example: {
                az: 'Qatarın gecikməsi səndən asılı deyil; gecikməyə necə yanaşmağın isə səndən asılıdır.',
                en: 'A late train is not up to you; how you respond to the delay is.',
              },
              role: { az: 'Roma Stoasında etik məşqin başlanğıc nöqtəsi (*Enxiridion*un ilk fəsli).', en: 'The starting point of ethical training in Roman Stoicism (the first chapter of the *Enchiridion*).' },
              cite: ['iep', 'ench'],
            },
          ],
        },
      ],
    },
    {
      id: 'example',
      title: { az: 'Gündəlik həyatdan nümunələr', en: 'Examples from everyday life' },
      blocks: [
        {
          type: 'example',
          title: { az: 'İş müsahibəsindən əvvəl', en: 'Before a job interview' },
          text: {
            az: 'Nərgiz müsahibədən qorxur. Stoik təhlil üç addım təklif edir: (1) təəssüratı ayır — “rədd edilsəm, bu fəlakət olar”; (2) bizdən asılı olanı ayır — hazırlıq və dürüst cavablar ondan asılıdır, qərar isə yox; (3) qiymətləndir — işi almaq üstün tutulan fərqsizdir, dürüstlük və cəsarət isə fəzilətdir. Nəticə qorxunun “yox olması” deyil, diqqətin düzgün yerə yönəlməsidir.',
            en: 'Nargiz is afraid of an interview. A Stoic analysis offers three steps: (1) separate the impression — “if I am rejected it will be a disaster”; (2) separate what is up to her — preparation and honest answers are, the decision is not; (3) evaluate — getting the job is a preferred indifferent, honesty and courage are virtues. The result is not that fear “disappears”, but that attention goes to the right place.',
          },
        },
        {
          type: 'example',
          title: { az: 'Ədalətsiz tənqid', en: 'Unfair criticism' },
          text: {
            az: 'Həmkarın səni ictimai şəkildə haqsız tənqid edir. Stoisizm “heç nə hiss etmə” demir. O, qəzəbin arxasındakı mühakiməni sorğulamağı və ədalət fəzilətinə uyğun cavab verməyi tövsiyə edir: faktları sakit şəkildə düzəltmək, alçaltmadan.',
            en: 'A colleague criticises you unfairly in public. Stoicism does not say “feel nothing”. It advises questioning the judgement behind the anger and responding as justice requires: correcting the facts calmly, without humiliating anyone.',
          },
        },
        {
          type: 'note',
          tone: 'caution',
          title: { az: 'Qədim təlim və müasir “stoisizm”', en: 'Ancient doctrine and modern “stoicism”' },
          text: {
            az: 'Bu nümunələr qədim təlimin praktik tətbiqini göstərir, amma qədim stoisizm daha genişdir: fizika, məntiq, Tanrı və tale haqqında nəzəriyyələr onun ayrılmaz hissəsidir. Müasir populyar “stoisizm” çox vaxt yalnız psixoloji texnikalara diqqət yetirir. Bu iki şeyi qarışdırmamaq vacibdir.',
            en: 'These examples show practical uses of the ancient teaching, but ancient Stoicism is broader: theories of physics, logic, God and fate are integral to it. Modern popular “stoicism” often focuses only on psychological techniques. It is important not to confuse the two.',
          },
          cite: ['sep', 'iep'],
        },
      ],
    },
    {
      id: 'people',
      title: { az: 'Əsas filosoflar', en: 'Key philosophers' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Erkən Stoanın üç başçısı — Zenon, Kleanf və Xrisipp — sistemi yaratdılar, lakin onların əsərləri əsasən itib. Bu tətbiqdə profili olan stoiklər Roma dövrünə aiddir:',
            en: 'The three heads of the early Stoa — Zeno, Cleanthes and Chrysippus — created the system, but their works are mostly lost. The Stoics with profiles in this app belong to the Roman period:',
          },
          cite: ['sep'],
        },
        {
          type: 'people',
          items: [
            {
              id: 'seneca',
              note: {
                az: 'Siyasətçi və yazıçı; Neron tərəfindən intihara məcbur edildi. Məktubları və esseləri Roma Stoasının ən geniş qalmış mətnlərindəndir.',
                en: 'Statesman and writer; forced by Nero to take his own life. His letters and essays are among the fullest surviving texts of Roman Stoicism.',
              },
              cite: ['iep'],
            },
            {
              id: 'epictetus',
              note: {
                az: 'Domitian tərəfindən Yunanıstana sürgün edilmiş müəllim. Dərsləri tələbəsi Arrian tərəfindən yazıya alınıb; *Enxiridion* (Kitabça) bunların qısa xülasəsidir.',
                en: 'A teacher exiled to Greece by Domitian. His lectures were written down by his student Arrian; the *Enchiridion* (Handbook) is a short digest of them.',
              },
              cite: ['iep', 'ench'],
            },
            {
              id: 'marcus',
              note: {
                az: 'Roma imperatoru (121–180). *Düşüncələr* adı ilə tanınan şəxsi qeydləri 170–180-ci illərdə yazılıb; Providensiya və atomlar arasında Stoik Providensiyanı üstün tutur.',
                en: 'Roman emperor (121–180). His private notes, known as the *Meditations*, were written between 170 and 180; between Providence and atoms he prefers the Stoic view of Providence.',
              },
              cite: ['iep', 'med'],
            },
          ],
        },
        {
          type: 'p',
          text: {
            az: 'IEP Musonius Rufusu da xüsusi qeyd edir: o, qadınların da kişilər kimi fəzilətə sahib ola biləcəyini və fəlsəfə ilə məşğul olmalı olduğunu müdafiə edirdi.',
            en: 'The IEP also highlights Musonius Rufus, who argued that women can practise virtue and do philosophy just as men can.',
          },
          cite: ['iep'],
        },
      ],
    },
    {
      id: 'critique',
      title: { az: 'Tənqidlər və mübahisələr', en: 'Criticisms and debates' },
      blocks: [
        {
          type: 'debate',
          items: [
            {
              title: { az: 'İdraki təəssürat mümkündürmü?', en: 'Are cognitive impressions possible?' },
              objection: {
                az: 'Akademik skeptiklər Arkesilay və Karneades iddia edirdilər ki, heç bir təəssürat Zenonun üç şərtini ödəmir — yalan təəssüratdan fərqlənməyən doğru təəssürat həmişə mümkündür; deməli, idrak mümkün deyil.',
                en: 'The Academic sceptics Arcesilaus and Carneades argued that no impression meets Zeno’s three conditions — a true impression indistinguishable from a false one is always possible; so cognition is impossible.',
              },
              reply: {
                az: 'Stoiklər idraki təəssüratın əlamətlərini dəqiqləşdirməyə çalışdılar; mübahisə əsrlər boyu davam etdi və mənəvi və idraki irəliləyişin (*prokopê*) müdafiə oluna bilib-bilməməsi məsələsinə də toxundu.',
                en: 'The Stoics tried to refine the marks of the cognitive impression; the debate lasted for centuries and also bore on whether moral and cognitive progress (*prokopê*) is defensible.',
              },
              cite: ['sep', 'iep'],
            },
            {
              title: { az: '“Tənbəl arqument”', en: 'The “lazy argument”' },
              objection: {
                az: 'Əgər hər şey əvvəlcədən müəyyəndirsə, səy göstərməyin mənası yoxdur: xəstə sağalacaqsa, həkim çağırmağa ehtiyac yoxdur.',
                en: 'If everything is fated, effort is pointless: if the patient will recover, there is no need to call a doctor.',
              },
              reply: {
                az: 'Xrisipp “birgə taleli” hadisələrlə cavab verirdi: sağalma həkimi çağırmaqla birlikdə taleyə yazılıb — səy də səbəb zəncirinin hissəsidir.',
                en: 'Chrysippus answered with “co-fated” events: recovery is fated together with calling the doctor — the effort is itself part of the causal chain.',
              },
              cite: ['sep'],
            },
            {
              title: { az: 'Fərqsizlər dilemması', en: 'The dilemma of indifferents' },
              objection: {
                az: 'Tənqidçilərə görə: ya “üstün tutulan” fərqsizlər əslində xeyirdir, ya da xoşbəxtlik son məqsəd deyil. Sağlamlığı seçmək ağıllıdırsa, niyə o xeyir sayılmasın?',
                en: 'Critics say: either preferred indifferents are really goods, or happiness is not the ultimate end. If choosing health is rational, why is health not a good?',
              },
              cite: ['sep'],
            },
            {
              title: { az: 'İşgəncə altındakı müdrik', en: 'The sage on the rack' },
              objection: {
                az: 'Stoiklər iddia edirdi ki, işgəncə altında olan fəzilətli insan yenə də tam xoşbəxtdir. Aristotel isə ağır bədbəxtlik içində olan insanı xoşbəxt saymağı qəbul etmirdi; SEP qeyd edir ki, Aristotel üçün bu, qəbul edilə bilməyəcək qədər ağır nəticə idi.',
                en: 'The Stoics held that a virtuous person on the rack is still fully happy. Aristotle had refused to call someone in terrible misfortune happy; the SEP notes that for Aristotle this was too big a bullet to bite.',
              },
              cite: ['sep', 'iep'],
            },
          ],
        },
        {
          type: 'p',
          text: {
            az: 'Məktəbin daxilində də yekdillik yox idi: Kleanf hər fəziləti müdrikliyin bir növü sayan vahid baxışı müdafiə edirdi, Xrisipp isə fəzilətləri müdrikliyin “budaqları” kimi daha plüralist izah edirdi. Panaetius kosmik alovlanma təlimini rədd etdi, Posidoniusun ehtiraslar haqqında Xrisippə münasibəti isə bu gün də mübahisəlidir.',
            en: 'There was no unanimity inside the school either: Cleanthes read each virtue strictly as a form of wisdom, while Chrysippus treated the virtues more pluralistically as “branches” of wisdom. Panaetius rejected the doctrine of cosmic conflagration, and how Posidonius responded to Chrysippus on the passions is still debated.',
          },
          cite: ['iep', 'sep'],
        },
      ],
    },
    {
      id: 'influence',
      title: { az: 'Sonrakı təsir və müasir əhəmiyyət', en: 'Later influence and relevance today' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Stoik dil fəlsəfəsi qədim qrammatikləri təsirləndirdi. Stoik ideyalar xristian müəlliflərinə (Avqustin, Tertullian, Abelyar, Solsberili Con) çatdı; Akvinalı Foma isə tənqidi yanaşırdı. İntibah dövründə Lipsius neostoisizmi yaratdı, Monten, Dü Ver, Şarron və Kevedo bu axınla əlaqələndirilir; Kalvin və Paskal isə onu tənqid edirdi.',
            en: 'Stoic philosophy of language shaped ancient grammarians. Stoic ideas reached Christian writers (Augustine, Tertullian, Abelard, John of Salisbury), while Aquinas was critical. In the Renaissance Lipsius launched Neostoicism, with which Montaigne, Du Vair, Charron and Quevedo are associated; Calvin and Pascal criticised it.',
          },
          cite: ['sep', 'iep'],
        },
        {
          type: 'p',
          text: {
            az: 'IEP Stoisizmdən təsirlənmiş müasir dövr mütəfəkkirləri sırasında Tomas Mor, Dekart, Spinoza, Leybnis, Russo, Adam Smit, Kant və Yumu çəkir. Müasir “Stoisizm” hərəkatı isə köklərini qismən Viktor Franklın loqoterapiyasına və erkən koqnitiv-davranış terapiyasına (Albert Ellis) bağlayır.',
            en: 'The IEP lists Thomas More, Descartes, Spinoza, Leibniz, Rousseau, Adam Smith, Kant and Hume among modern thinkers influenced by Stoicism. The modern Stoicism movement traces part of its roots to Viktor Frankl’s logotherapy and early cognitive behavioural therapy (Albert Ellis).',
          },
          cite: ['iep'],
        },
        {
          type: 'note',
          tone: 'modern',
          title: { az: 'Təsir, yoxsa oxşarlıq?', en: 'Influence or similarity?' },
          text: {
            az: 'Birbaşa təsir (mətnlərin oxunub istifadə edilməsi) ilə sadəcə oxşarlıq (müstəqil şəkildə gəlinən oxşar fikir) fərqli şeylərdir. Yuxarıdakı adlar mənbələrdə təsir kimi göstərilir; bu tətbiq hər oxşarlığı təsir kimi təqdim etmir.',
            en: 'Direct influence (texts read and used) is different from mere similarity (a similar idea reached independently). The names above are given as influence in the sources; this app does not present every similarity as influence.',
          },
        },
      ],
    },
    {
      id: 'in-app',
      title: { az: 'Bu tətbiqdə', en: 'In this app' },
      blocks: [{ type: 'in-app' }],
    },
    {
      id: 'summary',
      title: { az: 'Yekun', en: 'Summary' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Stoisizm bir neçə əsr ərzində inkişaf etmiş, daxilində mübahisələri olan bir sistemdir. Onun əsas ideyası — xoşbəxtliyin xarici şərtlərdən deyil, düzgün mühakimə və xarakterdən asılı olması — həm cəlbedici, həm də çətindir. Fizika və məntiq olmadan stoik etikanı tam anlamaq mümkün deyil: “bizdən asılı olan” ayrımı rasional və determinist kosmos haqqında təsəvvürə söykənir.',
            en: 'Stoicism is a system that developed over several centuries and had debates within it. Its central idea — that happiness depends not on external conditions but on right judgement and character — is both attractive and demanding. Stoic ethics cannot be fully understood without its physics and logic: the line between what is and is not up to us rests on a picture of a rational, determined cosmos.',
          },
        },
        {
          type: 'p',
          text: {
            az: '*Düşünmək üçün sual:* Əgər sağlamlıq və dostlar həqiqətən “fərqsiz”dirsə, onları itirəndə hiss etdiyimiz kədər səhvdirmi — yoxsa stoiklər burada insan təbiətinin vacib bir hissəsini gözdən qaçırır?',
            en: '*A question to think about:* If health and friends really are “indifferent”, is the grief we feel when we lose them a mistake — or do the Stoics miss something essential about human nature here?',
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: 'sep',
      kind: 'secondary',
      author: 'Dirk Baltzly',
      title: 'Stoicism',
      container: 'Stanford Encyclopedia of Philosophy',
      date: 'First published 20 January 2023',
      url: 'https://plato.stanford.edu/entries/stoicism/',
      note: { az: '§1 (məktəb və tarixi), §2 (fizika), §3 (məntiq), §4 (etika), §5 (təsir).', en: '§1 (school and history), §2 (physics), §3 (logic), §4 (ethics), §5 (influence).' },
      accessed: A,
    },
    {
      id: 'iep',
      kind: 'secondary',
      author: 'Massimo Pigliucci',
      title: 'Stoicism',
      container: 'Internet Encyclopedia of Philosophy',
      url: 'https://iep.utm.edu/stoicism/',
      note: { az: 'Səhifədə nəşr tarixi göstərilməyib.', en: 'The page gives no publication date.' },
      accessed: A,
    },
    {
      id: 'ench',
      kind: 'primary',
      author: 'Epictetus',
      title: 'The Enchiridion',
      container: 'Project Gutenberg, eBook #45109',
      date: 'Released 10 March 2014',
      url: 'https://www.gutenberg.org/ebooks/45109',
      note: { az: 'Tərcüməçi: Thomas Wentworth Higginson.', en: 'Translated by Thomas Wentworth Higginson.' },
      accessed: A,
    },
    {
      id: 'med',
      kind: 'primary',
      author: 'Marcus Aurelius',
      title: 'Meditations',
      container: 'Project Gutenberg, eBook #2680',
      url: 'https://www.gutenberg.org/ebooks/2680',
      accessed: A,
    },
  ],
}
