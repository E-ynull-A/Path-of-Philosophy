import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'utilitarian',
  lead: {
    az: 'XVIII–XIX əsr İngiltərəsində formalaşan etik nəzəriyyə: hərəkət doğrudursa, səbəbi onun nəticələridir — təsirə məruz qalan hər kəsin rifahını ən çox artırmasıdır.',
    en: 'An ethical theory formed in 18th–19th-century England: an act is right because of its consequences — because it does the most for the welfare of everyone affected.',
  },
  tags: ['utilitarianism', 'trolley'],
  sections: [
    {
      id: 'what',
      title: { az: 'Utilitarizm nədir?', en: 'What is utilitarianism?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Utilitarizm nəticəçi (*consequentialist*) etikanın ən tanınmış formasıdır. Nəticəçilik deyir ki, hərəkətin doğru və ya yanlış olması yalnız onun nəticələrindən asılıdır. Klassik utilitarizm (Bentham, Mill, Sidgwick) buna bir dəyər nəzəriyyəsi də əlavə edir: yeganə daxili xeyir həzz, yeganə daxili şər isə ağrıdır.',
            en: 'Utilitarianism is the best-known form of consequentialist ethics. Consequentialism holds that whether an act is right or wrong depends only on its consequences. Classical utilitarianism (Bentham, Mill, Sidgwick) adds a theory of value: pleasure is the only intrinsic good and pain the only intrinsic bad.',
          },
          cite: ['sep-cons'],
        },
        {
          type: 'p',
          text: {
            az: '“Ən çox insan üçün ən böyük xoşbəxtlik” şüarı tanışdır, amma SEP onu yanıldıcı sayır: bir hərəkət insanların çoxuna fayda verib ümumi xalis xeyiri azalda bilər. Klassik meyar insan sayını yox, bütün təsirə məruz qalanların xalis rifahını maksimuma çatdırmağı tələb edir.',
            en: 'The slogan “the greatest happiness of the greatest number” is familiar, but the SEP calls it misleading: an act can benefit most people while lowering the net good. The classical criterion asks to maximise the net welfare of all those affected, not to count heads.',
          },
          cite: ['sep-cons'],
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
            az: 'Utilitarizm bir anda yaranmayıb. SEP-in tarix məqaləsi Benthamdan əvvəlki xətləri göstərir: Frensis Hatçeson hərəkət seçimi baxımından açıq-aşkar utilitar idi; Riçard Kamberlend, Con Qey və Uilyam Peyli kimi “teoloji utilitaristlər” Tanrının iradəsini meyar sayırdılar; Devid Yumun süni fəzilətlərin sosial faydası haqqında fikirləri Benthamı təsirləndirdi.',
            en: 'Utilitarianism did not appear all at once. The SEP history entry traces lines before Bentham: Francis Hutcheson was explicitly utilitarian about choosing actions; “theological utilitarians” such as Richard Cumberland, John Gay and William Paley took God’s will as the criterion; David Hume’s account of the social utility of the artificial virtues influenced Bentham.',
          },
          cite: ['sep-hist'],
        },
        {
          type: 'timeline',
          items: [
            { when: { az: '1789', en: '1789' }, what: { az: 'Bentham, *Əxlaq və qanunvericilik prinsiplərinə giriş* — klassik hərəkatın başlanğıcı.', en: 'Bentham, *An Introduction to the Principles of Morals and Legislation* — the start of the classical movement.' }, cite: ['sep-hist', 'bentham'] },
            { when: { az: '1793', en: '1793' }, what: { az: 'Uilyam Qodvin, *Siyasi ədalət haqqında araşdırma* — erkən dövrdə Benthamın kitabından daha təsirli olub.', en: 'William Godwin, *An Enquiry Concerning Political Justice* — early on more influential than Bentham’s book.' }, cite: ['sep-hist'] },
            { when: { az: '1861', en: '1861' }, what: { az: 'Con Stüart Mill, *Utilitarizm*.', en: 'John Stuart Mill, *Utilitarianism*.' }, cite: ['sep-hist', 'mill'] },
            { when: { az: '1874', en: '1874' }, what: { az: 'Henri Sidqvik, *Etikanın metodları*.', en: 'Henry Sidgwick, *The Methods of Ethics*.' }, cite: ['sep-hist'] },
            { when: { az: 'XX əsr', en: '20th c.' }, what: { az: 'C. E. Mur həzz nəzəriyyəsini rədd edən “ideal utilitarizm”i təklif edir; sonra qayda utilitarizmi, üstünlük utilitarizmi kimi variantlar yaranır.', en: 'G. E. Moore proposes an “ideal utilitarianism” rejecting hedonism; later variants include rule and preference utilitarianism.' }, cite: ['sep-hist', 'sep-cons'] },
          ],
        },
        {
          type: 'p',
          text: {
            az: 'Benthamın baxışları hüquq islahatı ilə sıx bağlı idi: o iddia edirdi ki, bir əməlin xoşagəlməz görünməsi onu qadağan etmək üçün kifayət deyil, və “nəzarətsiz” cəzalandırmadan çəkindirirdi.',
            en: 'Bentham’s views were closely tied to legal reform: he argued that mere antipathy is not enough reason to outlaw a practice, and warned against runaway punishment.',
          },
          cite: ['sep-hist'],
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
            az: 'SEP klassik utilitarizmi bir-birindən müstəqil bir neçə iddianın birləşməsi kimi təhlil edir. Klassik utilitaristlər hamısını qəbul edirdi; sonrakı nəzəriyyəçilər etirazlardan qaçmaq üçün bəzilərindən imtina etdilər.',
            en: 'The SEP analyses classical utilitarianism as a bundle of claims that are largely independent of one another. The classical utilitarians accepted them all; later theorists dropped some to escape objections.',
          },
          cite: ['sep-cons'],
        },
        {
          type: 'table',
          caption: { az: 'Klassik utilitarizmin əsas tərkib hissələri', en: 'Main components of classical utilitarianism' },
          head: [
            { az: 'İddia', en: 'Claim' },
            { az: 'Mənası', en: 'What it says' },
          ],
          rows: [
            [{ az: 'Nəticəçilik', en: 'Consequentialism' }, { az: 'Doğruluq yalnız nəticələrdən asılıdır.', en: 'Rightness depends only on consequences.' }],
            [{ az: 'Hedonizm', en: 'Hedonism' }, { az: 'Dəyər yalnız həzz və ağrıdan asılıdır.', en: 'Value depends only on pleasures and pains.' }],
            [{ az: 'Maksimallaşdırma', en: 'Maximising' }, { az: 'Doğru olan ən yaxşı nəticəni verəndir.', en: 'The right act is the one with the best consequences.' }],
            [{ az: 'Aqreqasiya və cəm', en: 'Aggregation and total' }, { az: 'Ən yaxşı nəticə hissələrin dəyərlərinin cəmidir; ortalama yox, ümumi xalis xeyir.', en: 'The best outcome is a sum of the values of its parts; total net good, not the average.' }],
            [{ az: 'Universallıq', en: 'Universality' }, { az: 'Bütün hissiyyatlı varlıqlar üçün nəticələr sayılır.', en: 'Consequences for all sentient beings count.' }],
            [{ az: 'Bərabər nəzər', en: 'Equal consideration' }, { az: 'Kimin olmasından asılı olmayaraq oxşar fayda eyni sayılır.', en: 'Similar benefits count equally, whoever receives them.' }],
            [{ az: 'Agent-neytrallıq', en: 'Agent-neutrality' }, { az: 'Nəticənin dəyəri qiymətləndirənin mövqeyindən asılı deyil.', en: 'The value of outcomes does not depend on the evaluator’s standpoint.' }],
          ],
          cite: ['sep-cons'],
        },
        { type: 'diagram', name: 'utility', caption: { az: 'Klassik utilitar mühakimənin sxemi.', en: 'The shape of classical utilitarian reasoning.' }, cite: ['sep-hist', 'sep-cons'] },
        {
          type: 'p',
          text: {
            az: 'Vacib bir incəlik: Bentham, Mill və Sidgwick utilitarizm prinsipini hər addımda hesablanmalı olan qərar alqoritmi kimi yox, doğruluq *meyarı* kimi təqdim edirdilər. Gündəlik həyatda “ümumi qaydalar” (düz danış, sözünü tut) adətən daha yaxşı nəticə verir.',
            en: 'An important subtlety: Bentham, Mill and Sidgwick presented the principle of utility as a *criterion* of rightness, not a decision procedure to be calculated at every step. In everyday life, rules of thumb (tell the truth, keep promises) usually lead to better results.',
          },
          cite: ['sep-cons', 'sep-hist'],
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
              term: 'principle of utility',
              name: { az: 'Fayda prinsipi', en: 'Principle of utility' },
              definition: { az: 'Hərəkət xoşbəxtliyi artırdıqca bəyənilir, bədbəxtliyə meyl etdikcə qınanır (Bentham).', en: 'Actions are approved as they promote happiness and disapproved as they tend towards unhappiness (Bentham).' },
              plain: { az: 'Hər seçimi hamıya gətirdiyi xeyir və zərərlə ölç.', en: 'Measure each choice by the good and harm it brings to everyone.' },
              example: { az: 'Şəhər büdcəsini yeni stadiona, yoxsa xəstəxanaya xərcləmək — kimə nə qədər rifah gətirəcəyinə baxılır.', en: 'Spending a city budget on a stadium or a hospital — you look at how much welfare each brings, and to whom.' },
              role: { az: 'Bütün sistemin təməl meyarı.', en: 'The founding criterion of the whole system.' },
              glossary: 'utilitarianism',
              cite: ['sep-hist'],
            },
            {
              term: 'hedonic dimensions',
              name: { az: 'Həzzin ölçüləri', en: 'Dimensions of pleasure' },
              definition: { az: 'Bentham həzz və ağrını yeddi ölçü ilə qiymətləndirirdi: intensivlik, müddət, əminlik, yaxınlıq, məhsuldarlıq, saflıq, əhatə.', en: 'Bentham assessed pleasures and pains along seven dimensions: intensity, duration, certainty, proximity, fecundity, purity, extent.' },
              plain: { az: 'Həzz yalnız “nə qədər güclü” deyil, həm də “nə qədər uzun, nə qədər əmin, neçə nəfərə” məsələsidir.', en: 'A pleasure is not just “how strong” but also “how long, how sure, for how many”.' },
              example: { az: 'Bir gecəlik əyləncə ilə bir aylıq kurs: birincisi intensiv, ikincisi daha uzunmüddətli və “məhsuldar”dır.', en: 'A night out versus a month-long course: the first is intense, the second longer-lasting and more “fecund”.' },
              role: { az: 'Benthamın kəmiyyət yanaşmasının nüvəsi; Mill onu keyfiyyət fərqləri ilə tamamladı.', en: 'The core of Bentham’s quantitative approach; Mill added differences of quality.' },
              cite: ['sep-hist'],
            },
            {
              term: 'higher and lower pleasures',
              name: { az: 'Ali və adi həzzlər', en: 'Higher and lower pleasures' },
              definition: { az: 'Mill-ə görə intellektual həzzlər hissi həzzlərdən təkcə miqdarca deyil, növcə də üstündür.', en: 'For Mill, intellectual pleasures are better in kind, not just in amount, than sensual ones.' },
              plain: { az: 'Hər həzz eyni çəkidə deyil.', en: 'Not every pleasure weighs the same.' },
              example: { az: 'Mill-in məşhur müqayisəsi: narazı Sokrat razı axmaqdan yaxşıdır (SEP-in xülasəsi ilə).', en: 'Mill’s famous comparison: Socrates dissatisfied is better than a fool satisfied (as the SEP summarises it).' },
              role: { az: 'Utilitarizmi “donuz fəlsəfəsi” ittihamından qorumaq cəhdi; tənqidçilər bunun ardıcıl hedonizm olub-olmadığını soruşur.', en: 'An attempt to protect utilitarianism from the “philosophy for swine” charge; critics ask whether it is still consistent hedonism.' },
              cite: ['sep-hist', 'sep-cons'],
            },
            {
              term: 'act / rule utilitarianism',
              name: { az: 'Hərəkət və qayda utilitarizmi', en: 'Act and rule utilitarianism' },
              definition: { az: 'Hərəkət utilitarizmi hər hərəkəti öz nəticələri ilə qiymətləndirir; qayda utilitarizmi isə hərəkəti, ümumi qəbul edildikdə ən yaxşı nəticə verən qaydaya uyğunluğu ilə.', en: 'Act utilitarianism judges each act by its own consequences; rule utilitarianism judges an act by whether it conforms to the rule whose general acceptance has the best consequences.' },
              plain: { az: '“Bu hərəkət ən yaxşısıdırmı?” və ya “Hamı bu qaydaya əməl etsə, ən yaxşısı olarmı?”', en: '“Is this act the best?” versus “Would it be best if everyone followed this rule?”' },
              example: { az: 'Bir dəfəlik yalan bu gün fayda verə bilər; amma “lazım olanda yalan danış” qaydası etimadı dağıdar.', en: 'A single lie might help today; but the rule “lie when useful” would wreck trust.' },
              role: { az: 'Ədalət və hüquq etirazlarına cavab vermək üçün inkişaf etdirilib; Mill-in hansı tərəfdə olduğu mübahisəlidir.', en: 'Developed to answer objections about justice and rights; which side Mill was on is disputed.' },
              cite: ['sep-cons', 'sep-hist'],
            },
            {
              term: 'impartiality',
              name: { az: 'Qərəzsizlik', en: 'Impartiality' },
              definition: { az: 'Hər kəsin rifahı eyni ölçüdə sayılır; Bentham heyvanların əzabını da hesaba daxil edirdi.', en: 'Everyone’s welfare counts equally; Bentham included animal suffering in the reckoning.' },
              plain: { az: 'Öz rifahın da, yad adamın rifahı da eyni tərəzidədir.', en: 'Your welfare and a stranger’s sit on the same scale.' },
              example: { az: 'Xeyriyyəyə pul verərkən ən çox əzabı azaldan yerə vermək.', en: 'Giving to charity where it relieves the most suffering.' },
              role: { az: 'Utilitarizmin islahatçı gücünün mənbəyi, həm də ona qarşı “çox tələbkarlıq” etirazının səbəbi.', en: 'The source of utilitarianism’s reforming force — and of the “too demanding” objection.' },
              cite: ['sep-cons', 'sep-hist'],
            },
          ],
        },
      ],
    },
    {
      id: 'example',
      title: { az: 'Gündəlik həyatdan nümunə', en: 'An everyday example' },
      blocks: [
        {
          type: 'example',
          title: { az: 'Təqaüd fondunun bölünməsi', en: 'Splitting a scholarship fund' },
          text: {
            az: 'Universitetin 10 000 manatı var: ya bir ən yaxşı tələbəyə böyük təqaüd, ya da ehtiyacı olan on tələbəyə kiçik yardım. Utilitar sual: hansı bölgü ümumi rifahı daha çox artırır? Burada “marjinal faydanın azalması” ideyası işə düşür — kasıb tələbə üçün 1000 manat varlı tələbə üçün olduğundan daha çox fərq yaradır. Amma tənqidçi soruşacaq: əməyə görə layiq olmaq ədalətin ayrıca tələbi deyilmi?',
            en: 'A university has 10,000 manat: one large scholarship for its best student, or small grants for ten students in need. The utilitarian question: which split increases total welfare most? “Diminishing marginal utility” matters here — 1,000 manat changes more for a poor student than for a rich one. But a critic will ask: isn’t desert a separate demand of justice?',
          },
        },
      ],
    },
    {
      id: 'people',
      title: { az: 'Əsas filosoflar', en: 'Key philosophers' },
      blocks: [
        {
          type: 'people',
          items: [
            { id: 'bentham', note: { az: 'Klassik utilitarizmin banisi (1748–1832). Fayda prinsipi, həzzin yeddi ölçüsü, hüquq və cəza islahatı; heyvanların əzabını mənəvi baxımdan ciddi saydı.', en: 'Founder of classical utilitarianism (1748–1832). Principle of utility, seven dimensions of pleasure, legal and penal reform; took animal suffering morally seriously.' }, cite: ['sep-hist'] },
            { id: 'mill', note: { az: '*Utilitarizm* (1861) əsərinin müəllifi (1806–1873). Ali və adi həzzlər, fayda prinsipinin “sübutu”, ədalətin utilitar izahı; qadınların seçki hüququ və söz azadlığını faydaya əsaslandırdı.', en: 'Author of *Utilitarianism* (1861) (1806–1873). Higher and lower pleasures, the “proof” of the principle, a utilitarian account of justice; grounded women’s suffrage and free speech in utility.' }, cite: ['sep-hist', 'mill'] },
            { id: 'singer', note: { az: 'Müasir utilitarizmin tanınmış müdafiəçisi; bu tətbiqdəki profilində heyvanlar və uzaq insanlara kömək mövzuları var.', en: 'A well-known contemporary defender of utilitarianism; his profile in this app covers animals and helping distant strangers.' } },
          ],
        },
        {
          type: 'p',
          text: {
            az: 'Henri Sidgwick (*Etikanın metodları*, 1874) utilitarizmi eqoizm və intuisionizmlə müqayisədə nəzəri cəhətdən daha əsas saydı; C. E. Mur isə dəyər plüralizmini müdafiə edərək gözəlliyi də daxili xeyir hesab etdi.',
            en: 'Henry Sidgwick (*The Methods of Ethics*, 1874) argued that utilitarianism is theoretically more basic than egoism and intuitionism; G. E. Moore defended value pluralism, counting beauty as an intrinsic good as well.',
          },
          cite: ['sep-hist'],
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
              title: { az: 'Ədalət və hüquqlar: transplantasiya nümunəsi', en: 'Justice and rights: the transplant case' },
              objection: {
                az: 'Cərrah bir sağlam insanı öldürüb orqanlarını beş ölüm ayağında olan xəstəyə köçürə bilər. Klassik utilitarizm bunu tələb edir kimi görünür; insanların çoxu isə bunu dəhşətli sayır.',
                en: 'A surgeon could kill one healthy person and transplant the organs into five dying patients. Classical utilitarianism seems to require this; most people find it abhorrent.',
              },
              reply: {
                az: 'Cavablar: nəticəni qəbul etmək; öldürmə ilə ölümə yol verməni fərqləndirmək; agentə nisbi dəyər; və ya qayda/dolayı nəticəçilik — “həkimlər pasiyent öldürə bilər” qaydası faciəvi nəticələr verərdi.',
                en: 'Replies: biting the bullet; distinguishing killing from letting die; agent-relative value; or rule/indirect consequentialism — a rule allowing doctors to kill patients would have terrible results.',
              },
              cite: ['sep-cons'],
            },
            {
              title: { az: 'Həddən artıq tələbkarlıq', en: 'Demandingness' },
              objection: {
                az: 'Pulunu bahalı ayaqqabıya xərcləmək əvəzinə əzab çəkənlərə verə bilərsənsə, maksimallaşdırma bunu borc sayır — bu, həddən artıq tələbkar görünür.',
                en: 'If you could give the money for expensive shoes to those who suffer, maximising makes that a duty — which seems far too demanding.',
              },
              reply: {
                az: 'Bəziləri nəticəni qəbul edir (insanların çoxu səhv edir); Mill borcla fəzilət arasında fərq qoyurdu; “kifayətlənən”, skalyar və qayda variantları da təklif olunub.',
                en: 'Some accept the conclusion (most people act wrongly); Mill separated duty from virtue; satisficing, scalar and rule versions have also been proposed.',
              },
              cite: ['sep-cons', 'sep-hist'],
            },
            {
              title: { az: 'Ölçmə problemi', en: 'The measurement problem' },
              objection: {
                az: 'Fərqli insanların həzlərini və ya üstünlüklərinin gücünü necə müqayisə etmək olar? SEP bunu üstünlük utilitarizmi üçün böyük həll olunmamış problem adlandırır. Bütün nəticələri hesablamaq da mümkün deyil.',
                en: 'How can we compare the pleasures, or the strength of the preferences, of different people? The SEP calls this a major unresolved problem for preference utilitarianism. Calculating all consequences is also impossible.',
              },
              reply: {
                az: 'Prinsip qərar proseduru deyil, meyardır; gündəlik qərarlarda ümumi qaydalar və gözlənilən nəticələr əsas götürülə bilər.',
                en: 'The principle is a criterion, not a decision procedure; everyday decisions can rely on rules of thumb and expected consequences.',
              },
              cite: ['sep-cons'],
            },
            {
              title: { az: 'Mill-in “sübutu”', en: 'Mill’s “proof”' },
              objection: {
                az: 'Mill iddia edirdi ki, insanlar xoşbəxtliyi arzuladığı üçün xoşbəxtlik arzuolunandır. C. E. Mur bunu “arzu olunan” (dəyərli) ilə “arzu oluna bilən” arasında qarışıqlıq — naturalist səhvin bir forması — saydı.',
                en: 'Mill argued that since people desire happiness, happiness is desirable. G. E. Moore saw an equivocation between “desirable” (worth desiring) and “able to be desired” — a form of the naturalistic fallacy.',
              },
              cite: ['sep-hist'],
            },
          ],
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
            az: 'Bu gün “nəticəçilik” bir ailə adıdır: hedonist və plüralist, faktiki və gözlənilən nəticəyə baxan, hərəkət və qayda versiyaları var. Bərabərsizlik etirazlarına prioritarizm və ədalət/layiqlilik düzəlişləri ilə cavab verilir; əhali etikasında cəm və ortalama utilitarizm arasında çətin seçimlər qalır.',
            en: 'Today “consequentialism” names a family: hedonist and pluralist, actual- and expected-consequence, act and rule versions. Egalitarian objections are met with prioritarianism and fairness or desert adjustments; in population ethics, hard choices remain between total and average views.',
          },
          cite: ['sep-cons'],
        },
        {
          type: 'note',
          tone: 'modern',
          title: { az: 'Etiraz da, ilham da', en: 'Objection and inspiration' },
          text: {
            az: 'Utilitarizm ədalət nəzəriyyələrində tez-tez əsas rəqib kimi çıxış edir: Rawlsın ədalət nəzəriyyəsi qismən ona qarşı qurulub. Bu tətbiqin “Ədalət və cəmiyyət” səhifəsinə bax.',
            en: 'Utilitarianism often serves as the main rival in theories of justice: Rawls built his theory partly against it. See this app’s “Justice and society” page.',
          },
          cite: ['sep-orig'],
        },
      ],
    },
    { id: 'in-app', title: { az: 'Bu tətbiqdə', en: 'In this app' }, blocks: [{ type: 'in-app' }] },
    {
      id: 'summary',
      title: { az: 'Yekun', en: 'Summary' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Utilitarizmin gücü sadəliyindədir: əxlaqi soruşmanı “kimin rifahına necə təsir edir?” sualına bağlayır və hər kəsi bərabər sayır. Zəifliyi də buradadır: fərdlərin hüquqları və ədalət tələbləri böyük cəmin içində itə bilər. Sonrakı versiyalar bu iki tərəfi uzlaşdırmağa çalışır.',
            en: 'Utilitarianism’s strength is its simplicity: it ties moral questions to “how does this affect everyone’s welfare?” and counts everyone equally. Its weakness lies there too: individual rights and claims of justice can disappear inside a large sum. Later versions try to reconcile the two.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* Ən yaxşı nəticə üçün bir insanın haqqını pozmaq nə vaxtsa doğru ola bilərmi — yoxsa bəzi şeylər hesablanmamalıdır?', en: '*A question to think about:* Could violating one person’s rights ever be right for the best outcome — or are some things not to be calculated?' } },
      ],
    },
  ],
  sources: [
    { id: 'bentham', kind: 'primary', author: 'Jeremy Bentham', title: 'An Introduction to the Principles of Morals and Legislation', container: 'Online Library of Liberty', date: 'First published 1789; Oxford: Clarendon Press edition, 1907', url: 'https://oll.libertyfund.org/titles/bentham-an-introduction-to-the-principles-of-morals-and-legislation', accessed: A },
    { id: 'mill', kind: 'primary', author: 'John Stuart Mill', title: 'Utilitarianism', container: 'Project Gutenberg, eBook #11224', date: '1861', url: 'https://www.gutenberg.org/ebooks/11224', accessed: A },
    { id: 'sep-hist', kind: 'secondary', author: 'Julia Driver', title: 'The History of Utilitarianism', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 27 March 2009; substantive revision 31 July 2025', url: 'https://plato.stanford.edu/entries/utilitarianism-history/', accessed: A },
    { id: 'sep-cons', kind: 'secondary', author: 'Walter Sinnott-Armstrong', title: 'Consequentialism', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 20 May 2003; substantive revision 4 October 2023', url: 'https://plato.stanford.edu/entries/consequentialism/', accessed: A },
    { id: 'sep-orig', kind: 'secondary', author: 'Samuel Freeman', title: 'Original Position', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 20 December 2008; substantive revision 24 October 2023', url: 'https://plato.stanford.edu/entries/original-position/', accessed: A },
  ],
}
