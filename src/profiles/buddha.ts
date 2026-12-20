import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'buddha',
  intro: T(
    'Buddist ənənəsinin təməlində dayanan təlimin müəllifi — tarixi Qautama. Onun fəlsəfəsinin mərkəzində əziyyətin səbəbini anlamaq və onu aradan qaldırmaq durur: dörd nəcib həqiqət, “mən” anlayışının inkarı (anatta) və səbəbli asılılıq təlimi.',
    'The teacher whose words form the basis of the Buddhist tradition — the historical Gautama. At the centre of his philosophy is understanding and ending suffering: the four noble truths, the denial of a self (non-self) and the teaching of dependent origination.',
  ),
  tradition: T('Buddizm · Hind fəlsəfəsi', 'Buddhism · Indian philosophy'),
  overview: [
    {
      type: 'p',
      text: T(
        'Buddanın şəxsi adı Siddhartha (pali dilində Siddhattha), nəsil adı Qautamadır (Gotama); ona Şakyamuni — “Şakyaların müdriki” də deyilir. O, bugünkü Hindistan–Nepal sərhədi yaxınlığında, Şakya tayfasının varlı və nüfuzlu ailəsində doğulub.',
        'The Buddha’s personal name was Siddhartha (Pali: Siddhattha) and his clan name Gautama (Gotama); he is also called Shakyamuni, “the sage of the Shakyas”. He was born into a wealthy and powerful family of the Shakya clan near today’s India–Nepal border.',
      ),
      cite: ['sep', 'brit'],
    },
    {
      type: 'p',
      text: T(
        'Stenford Fəlsəfə Ensiklopediyası onu fəlsəfi baxımdan oxuyur: Budda əziyyətin kökünü “mən” və “mənim” barədə yanlış təsəvvürdə görür və bu təsəvvürü arqumentlərlə sındırır. Onun üçün fəlsəfə nəzəri maraq deyil, əziyyətdən azad olmağın yoludur.',
        'The Stanford Encyclopedia of Philosophy reads him as a philosopher: the Buddha locates the root of suffering in a mistaken notion of “I” and “mine” and dismantles it with arguments. For him philosophy is not idle theory but a path to freedom from suffering.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'note',
      tone: 'caution',
      title: T('Tarixi Budda haqqında nə qədər bilirik?', 'How much do we know about the historical Buddha?'),
      text: T(
        'Onun həyatı haqqında məlumat əsasən ölümündən əsrlər sonra yazıya alınmış buddist mətnlərindən gəlir; bu hadisələr tam əminliklə tarixi sayıla bilməz, baxmayaraq ki, alimlər Buddanın tarixi şəxsiyyət olduğunu qəbul edirlər. Tarixlər də mübahisəlidir: ənənəvi hesablama təxminən e.ə. 560–480-ci illəri göstərir, bir çox müasir alim isə ölümünü təxminən e.ə. 405-ci ilə aid edir.',
        'What we know of his life comes mainly from Buddhist texts written down centuries after his death; these events cannot be treated as certainly historical, although scholars accept that he existed. The dates are also disputed: the traditional reckoning is roughly 560–480 BCE, while many scholars now place his death around 405 BCE.',
      ),
      cite: ['brit', 'sep'],
    },
    {
      type: 'timeline',
      items: [
        { when: T('təx. e.ə. V əsr', 'c. 5th c. BCE'), what: T('Kapilavastu yaxınlığında, Lumbinidə (bugünkü cənubi Nepal) doğulur; anasının adı Maha Mayadır.', 'Born at Lumbini near Kapilavastu (today southern Nepal); his mother is named Maha Maya.'), uncertain: true, cite: ['brit'] },
        { when: T('gənc yaşında', 'early adulthood'), what: T('Varlıq əziyyətinə cavab axtarmaq üçün evini, həyat yoldaşını və kiçik oğlunu tərk edir.', 'Leaves home, his wife and his young son to find an answer to the suffering of existence.'), cite: ['sep'] },
        { when: T('axtarış illəri', 'years of search'), what: T('Əvvəl gəzərgi zahidlərə (*şramana*lara) qoşulur, onların təlimini qənaətbəxş tapmır və tək yola çıxır; ağır zahidlikdən sonra altı il keçəndə oyanışa çatır.', 'First joins wandering ascetics (*śramaṇas*), finds their teaching unsatisfying and sets out alone; after years of austerities he attains awakening.'), cite: ['sep', 'brit'] },
        { when: T('oyanış', 'awakening'), what: T('Dərinləşmiş anlayış və meditasiya ilə *bodhi*yə — əziyyətin sonuna çatır.', 'Through insight and meditation he reaches *bodhi* — the end of further suffering.'), cite: ['sep'] },
        { when: T('sonrakı 45 il', 'the next 45 years'), what: T('Ömrünün qalan hissəsini təlim verməklə keçirir.', 'Spends the rest of his life teaching.'), cite: ['sep'] },
        { when: T('80 yaşında', 'aged 80'), what: T('Rəvayətə görə 80 yaşında Kusinarada (bugünkü Kasia, Hindistan) vəfat edir.', 'According to tradition he dies aged 80 at Kusinara (today Kasia, India).'), uncertain: true, cite: ['brit'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Dörd nəcib həqiqət', 'The four noble truths') },
    {
      type: 'p',
      text: T(
        'Təlimin özəyi dörd müddəadır: əziyyət var; əziyyətin mənşəyi var; əziyyətin sonu var; bu sona aparan yol var. “Əziyyət” (*duhkha*) yalnız ağrı deyil — hər şeyin keçici olmasından doğan dərin narazılıq və məyusluqdur.',
        'The core of the teaching is four claims: there is suffering; suffering has an origin; suffering can cease; there is a path to that cessation. “Suffering” (*duḥkha*) is not only pain — it is the deep frustration that comes from the impermanence of everything.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('“Mən” yoxdur', 'There is no self') },
    {
      type: 'p',
      text: T(
        'Budda “mən” və “mənim” anlayışını təkəbbürlü bir yanılma sayır: insanı təşkil edən beş yığın (*skandha* — bədən, hiss, qavrayış, iradi meyllər, şüur) heç biri “mən” deyil. Bu, [[g:anatta|anatta]] təlimidir.',
        'The Buddha treats “I” and “mine” as a conceit: none of the five aggregates (*skandhas* — body, feeling, perception, volitional dispositions, consciousness) that make up a person is a self. This is the teaching of [[g:anatta|non-self]].',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Səbəbli asılılıq', 'Dependent origination') },
    {
      type: 'p',
      text: T(
        'Əziyyətin necə yarandığını izah edən təlim: əziyyəti, keçiciliyi və “mən”in yoxluğunu bilməmək sahiblənməyə, bağlılığa (istək və nifrət) və yenidən doğuluşa aparır. Ənənəvi on iki halqalı siyahı (cəhalətdən qocalıq, xəstəlik və ölümə qədər) isə müasir tədqiqatlara görə sonradan tərtib edilib.',
        'The teaching that explains how suffering arises: ignorance of suffering, impermanence and non-self leads to appropriation, attachment (desire and aversion) and renewed birth. The traditional twelve-link list (from ignorance to old age, disease and death), according to modern scholarship, is a later compilation.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Orta yol', 'The middle path') },
    {
      type: 'p',
      text: T(
        'Budda iki ifrat arasından keçir: insanın əbədi olduğunu deyən “əbədiyyətçilik” və insanın ölümlə tamamilə yox olduğunu deyən “yoxolmaçılıq”. Hər ikisi davamlı bir “mən”in olduğunu fərz edir; Budda isə davamlılığı psixofiziki ünsürlərin səbəb zənciri ilə izah edir.',
        'The Buddha passes between two extremes: eternalism (persons are eternal) and annihilationism (persons utterly cease, usually at death). Both assume a persisting “I”; the Buddha instead explains continuity as a causal series of psychophysical elements.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'truths',
      term: 'catvāri āryasatyāni',
      name: T('Dörd nəcib həqiqət', 'The four noble truths'),
      short: T('Əziyyət var, onun səbəbi var, sonu var və sona aparan yol var.', 'There is suffering, it has a cause, it can end, and there is a path to its end.'),
      detail: T(
        'Həqiqətlər həkim diaqnozuna bənzəyir: xəstəliyi adlandırmaq, səbəbini tapmaq, sağalmanın mümkün olduğunu göstərmək və müalicəni təyin etmək. Əziyyətin səbəbi istək, nifrət və cəhalətdir — üç “çirk” (*kleşa*).',
        'The truths resemble a medical diagnosis: name the illness, find its cause, show that recovery is possible and prescribe the treatment. The cause of suffering lies in desire, aversion and ignorance — the three defilements (*kleśas*).',
      ),
      context: T('Buddanın bütün təliminin ümumi çərçivəsi; sonrakı buddist məktəbləri də bu çərçivəni qəbul edir.', 'The general frame of the Buddha’s whole teaching; later Buddhist schools keep this frame.'),
      example: T(
        'Yeni telefon alıb bir neçə gün sonra yenidən narazı olmaq: SEP-in “keçicilikdən doğan məyusluq” dediyi əziyyətin gündəlik nümunəsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Buying a new phone and feeling dissatisfied again a few days later: an everyday case of what the SEP calls frustration born of impermanence. (This example was written for this page.)',
      ),
      role: T('Onun fəlsəfəsinin məqsədini — əziyyətdən azadlığı — müəyyən edir.', 'It sets the aim of his philosophy — freedom from suffering.'),
      related: ['nonself', 'origination', 'g:buddhism'],
      cite: ['sep'],
    },
    {
      id: 'nonself',
      term: 'anātman / anattā',
      name: T('“Mən” yoxdur', 'Non-self'),
      short: T('Bizi təşkil edən heç bir hissə daimi, idarə olunan “mən” deyil.', 'No part of what makes us up is a permanent, controllable self.'),
      detail: T(
        'SEP iki arqumenti ayırır. Keçicilikdən arqument: əgər “mən” olsaydı, həyatdan-həyata daimi olardı; amma beş yığının heç biri daimi deyil. İdarədən arqument: “mən” heç vaxt dəyişmək istədiyimiz bir şey ola bilməzdi; hər yığın isə belə istəyin obyekti ola bilir (S III.66–8).',
        'The SEP separates two arguments. From impermanence: a self would be permanent across lives, yet none of the five aggregates is. From control: a self could never be something we wish to change, yet each aggregate can be the object of such a wish (S III.66–8).',
      ),
      context: T(
        'Bəzi tədqiqatçılar (məs. Albahari, 2006) Buddanın empirik olmayan, transsendent bir “mən”in mümkünlüyünü açıq saxladığını düşünür; klassik Hind fəlsəfəsi isə onu “mən”i tamamilə inkar edən kimi oxuyub.',
        'Some scholars (e.g. Albahari, 2006) think the Buddha left open a transcendent, non-empirical self; classical Indian philosophy generally read him as denying the self outright.',
      ),
      example: T(
        'On il əvvəlki fotonda gördüyün insanın bədəni, fikirləri və hissləri dəyişib; hansı hissəsi dəyişməyən “mən”dir? (Bu nümunə bu səhifə üçün yazılıb.)',
        'In a photo from ten years ago your body, thoughts and feelings were different; which part of you is the unchanging “self”? (This example was written for this page.)',
      ),
      role: T('Əziyyətin kökünü — “mən”ə yapışmağı — kəsən mərkəzi təlim.', 'The central teaching that cuts the root of suffering — clinging to a self.'),
      related: ['middle', 'g:anatta'],
      cite: ['sep'],
    },
    {
      id: 'origination',
      term: 'pratītyasamutpāda',
      name: T('Səbəbli asılılıq', 'Dependent origination'),
      short: T('Əziyyət səbəblər zəncirindən yaranır və o zəncir qırıla bilər.', 'Suffering arises from a chain of causes, and the chain can be broken.'),
      detail: T(
        'Cəhalət sahiblənməyə, sahiblənmə istək və nifrətə, onlar da yenidən doğuluşa və əziyyətə gətirir. Zəncirin başlanğıcı cəhalət olduğundan, anlayış (müdriklik) zənciri qırmağın yoludur.',
        'Ignorance leads to appropriation, appropriation to desire and aversion, and these to renewed birth and suffering. Because the chain begins in ignorance, insight is the way to break it.',
      ),
      context: T('On iki halqalı klassik siyahının sonrakı tərtib olduğunu müasir tədqiqat müəyyən edib.', 'Modern scholarship has shown that the classic twelve-link list is a later compilation.'),
      example: T(
        'Bir tənqidi sözü “mənə hücum” kimi qəbul etmək qəzəbə, qəzəb sərt cavaba, o da yeni münaqişəyə gətirir — ilk halqanı görmək zənciri dayandırır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Taking a critical remark as “an attack on me” leads to anger, anger to a harsh reply, and that to a new quarrel — seeing the first link stops the chain. (This example was written for this page.)',
      ),
      role: T('İkinci nəcib həqiqəti — əziyyətin mənşəyini — açıqlayır.', 'It spells out the second noble truth — the origin of suffering.'),
      related: ['truths', 'karma'],
      cite: ['sep'],
    },
    {
      id: 'karma',
      term: 'karma / phala',
      name: T('Karma və niyyət', 'Karma and intention'),
      short: T('Əməlin nəticəsini onun arxasındakı niyyət müəyyən edir.', 'An action’s consequences depend on the intention behind it.'),
      detail: T(
        'Karma əməl ilə onun “meyvəsi” (*phala*) arasındakı səbəb bağıdır. Budda əməli sadəcə bədən hərəkətində deyil, niyyətdə görür. İstək, nifrət və cəhalət tamamilə yox edilmiş insanın əməlləri artıq karma nəticəsi doğurmur və o, son həyatını yaşayır (A III.33).',
        'Karma is the causal link between an action and its “fruit” (*phala*). The Buddha locates action not in bodily movement alone but in intention. In someone in whom desire, aversion and ignorance have been destroyed, actions no longer bear karmic fruit, and that life is the last (A III.33).',
      ),
      context: T('SEP-in müəllifi Buddanın karma və yenidən doğuluşu yalnız pedaqoji vasitə kimi deyil, hərfi mənada qəbul etdiyini müdafiə edir.', 'The SEP author argues that the Buddha accepted karma and rebirth literally, not merely as a teaching device.'),
      example: T(
        'Təsadüfən kiminsə ayağına basmaq ilə qəsdən basmaq eyni hərəkətdir, amma niyyət fərqlidir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Stepping on someone’s foot by accident and doing it on purpose are the same movement, but the intention differs. (This example was written for this page.)',
      ),
      role: T('Etikanı niyyətə bağlayır.', 'It grounds ethics in intention.'),
      related: ['origination'],
      cite: ['sep'],
    },
    {
      id: 'middle',
      term: 'madhyamā pratipad',
      name: T('Orta yol', 'The middle path'),
      short: T('Nə əbədi “mən”, nə də ölümlə tam yox olma.', 'Neither an eternal self nor utter annihilation at death.'),
      detail: T(
        'İnsan nə həyatdan-həyata eyni qalan, nə də tamamilə başqa olan bir şeydir; “nə eyni, nə fərqli” düsturu buradan gəlir (S II.62). İki həqiqət yanaşmasında şəxs adi (konvensional) səviyyədə realdır, son səviyyədə isə səbəb zəncirindəki şəxssiz ünsürlərdir.',
        'A person is neither the same across lives nor wholly different; the formula “neither the same nor different” comes from here (S II.62). On the two-truths reading a person is real conventionally, but ultimately is impersonal elements in a causal series.',
      ),
      context: T('Klassik Hind “mən” nəzəriyyəçiləri karma ədalətinin davamlı “mən” tələb etdiyini iddia edirdilər; orta yol bu etiraza cavabdır.', 'Classical Indian self-theorists argued that karmic justice requires a persisting self; the middle path answers this objection.'),
      example: T(
        'Bir şam alovundan yandırılan ikinci şam: alov eyni deyil, amma tamamilə başqa da deyil. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A second candle lit from the flame of the first: the flame is not the same, yet not wholly different. (This example was written for this page.)',
      ),
      role: T('“Mən” yoxdursa, yenidən doğuluş necə mümkündür — sualına cavab verir.', 'It answers the question how rebirth is possible without a self.'),
      related: ['nonself', 'karma'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Nikayalar (Buddanın söhbətləri)', 'The Nikāyas (discourses of the Buddha)'),
      original: 'Nikāya / Āgama',
      kind: 'records',
      subject: T('Buddanın söhbətləri və dialoqları', 'The Buddha’s discourses and dialogues'),
      about: T(
        'Buddanın təlimini öyrənmək üçün əsas mətnlər; pali dilində və sanskrit mətnlərinin çin tərcümələrində (Aqamalar) qorunub.',
        'The key texts for studying the Buddha’s teaching; preserved in Pali and in Chinese translations of Sanskrit texts (the Āgamas).',
      ),
      status: T(
        'Budda özü heç nə yazmayıb. Söhbətlər ölümündən sonra əzbər söylənib şifahi ötürülüb və bir neçə əsr sonra yazıya alınıb; məzhəb mübahisələri də mətnə təsir etmiş ola bilər.',
        'The Buddha wrote nothing himself. The discourses were recited after his death, handed down orally and written down several centuries later; sectarian disputes may also have shaped the record.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Dhammapada', 'The Dhammapada'),
      original: 'Dhammapada',
      kind: 'compiled',
      subject: T('Əsasən etik təlimlər, qısa beytlərlə', 'Mainly ethical teachings, in short verses'),
      about: T(
        'Pali kanonunun bəlkə də ən tanınmış kitabı: 26 fəsildə 423 beyt. Sutta Pitakanın Xuddaka Nikaya (“Qısa toplu”) hissəsinin ikinci mətnidir; prakrit, sanskrit və çin dillərində fərqli versiyaları da var.',
        'Probably the best-known book of the Pali canon: 423 verses in 26 chapters. It is the second text of the Khuddaka Nikāya (“Short Collection”) of the Sutta Piṭaka; versions also survive in Prakrit, Sanskrit and Chinese.',
      ),
      status: T('Toplama əsərdir: beytlərin yarıdan çoxu başqa kanonik mətnlərdən, digərləri Hind ədəbiyyatının ümumi hikmətli sözlərindən götürülüb.', 'A compilation: more than half the verses come from other canonical texts, others from sayings common in Indian literature.'),
      cite: ['dhp'],
    },
  ],
  worksNote: T('Budda heç nə yazmayıb; aşağıdakılar onun təlimini qoruyan sonrakı toplulardır.', 'The Buddha wrote nothing; below are the later collections that preserve his teaching.'),
  relations: [
    {
      kind: 'predecessor',
      name: T('Şramana zahidləri', 'The śramaṇa ascetics'),
      why: T('Gəncliyində qoşulduğu gəzərgi zahidlər; təlimlərini qənaətbəxş tapmayıb tək yola çıxdı.', 'The wandering ascetics he joined in his youth; he found their teaching unsatisfying and set out alone.'),
      cite: ['sep'],
    },
    {
      kind: 'influenced',
      name: T('Sonrakı buddist fəlsəfəsi', 'Later Buddhist philosophy'),
      why: T('Bütün buddist ənənəsi onun təlimindən çıxır; SEP Buddanın fikirlərini də bu sonrakı ənənənin işığında şərh edir.', 'The whole Buddhist tradition grows from his teaching; the SEP itself interprets his views in the light of that later tradition.'),
      cite: ['sep'],
    },
    {
      kind: 'similar',
      person: 'epictetus',
      why: T(
        'Fikir oxşarlığı, tarixi əlaqə yox: hər ikisi əziyyətin mənbəyini xarici hadisələrdə deyil, onlara münasibətimizdə görür.',
        'A likeness of ideas, not a historical link: both locate the source of suffering not in outer events but in our relation to them.',
      ),
    },
    {
      kind: 'similar',
      person: 'hume',
      why: T(
        'Fikir oxşarlığı: Hum da daxilə baxanda sabit bir “mən” deyil, yalnız bir-birini əvəzləyən qavrayışlar tapdığını yazır.',
        'A likeness of ideas: Hume too writes that looking inward he finds no steady self, only perceptions succeeding one another.',
      ),
    },
  ],
  critiques: [
    {
      title: T('“Mən” yoxdursa, karma kimin üçündür?', 'Without a self, whose karma is it?'),
      objection: T(
        'Klassik Hind “mən” nəzəriyyəçiləri iddia edirdilər ki, əməlin cəzası və mükafatı ədalətli olsun deyə əvvəlki həyatla sonrakı həyat arasında eyni “mən” qalmalıdır. Bəzi buddistlər bu çətinlik qarşısında yenidən doğuluşu tamamilə rədd ediblər.',
        'Classical Indian self-theorists argued that for reward and punishment to be just, the same self must persist from one life to the next. Faced with this, some Buddhists have rejected rebirth altogether.',
      ),
      reply: T(
        'SEP müəllifi cavab verir ki, “köçmə olmadan yenidən doğuluş məntiqən mümkündür”: davamlılıq üçün səbəb zənciri kifayətdir, sabit bir daşıyıcı lazım deyil.',
        'The SEP author replies that “rebirth without transmigration is logically possible”: a causal series is enough for continuity, with no persisting bearer needed.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Yoxolmaçılığa yaxınlaşmırmı?', 'Does it collapse into annihilationism?'),
      objection: T(
        '“Mən”i inkar etmək və şəxsin “nə eyni, nə fərqli” olduğunu demək Buddanın özünün rədd etdiyi “ölümlə tam yox olma” mövqeyinə gətirib çıxarmırmı?',
        'Does denying the self and saying that a person is “neither the same nor different” not lead to the very annihilationism the Buddha rejected?',
      ),
      reply: T('SEP bu çətinliyi iki həqiqət ayrımı ilə həll edir: şəxs adi səviyyədə realdır, ona görə də “yox olma” deyilən şey baş vermir.', 'The SEP resolves the difficulty through the two truths: a person is conventionally real, so nothing that could be called annihilation takes place.'),
      cite: ['sep'],
    },
    {
      title: T('Tarixi Buddanı bərpa etmək olarmı?', 'Can the historical Buddha be recovered?'),
      objection: T(
        'Mətnlər əsrlər sonra yazıya alınıb və məzhəb mübahisələrindən təsirlənmiş ola bilər; ona görə Buddanın öz fikirlərini sonrakı ənənədən ayırmaq çətindir. Gombrich (2009) və Shulman (2014) kimi alimlər bu barədə daha nikbindir, SEP isə mövqe tutmur.',
        'The texts were written down centuries later and may have been shaped by sectarian disputes, so separating the Buddha’s own views from later tradition is hard. Scholars such as Gombrich (2009) and Shulman (2014) are more optimistic; the SEP takes no position.',
      ),
      cite: ['sep', 'brit'],
    },
  ],
  sources: [
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Mark Siderits',
      title: 'Buddha',
      container: 'Stanford Encyclopedia of Philosophy',
      date: '2011, rev. 2023',
      url: 'https://plato.stanford.edu/entries/buddha/',
      accessed: ACC,
    },
    {
      id: 'brit',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Encyclopaedia Britannica',
      title: 'Buddha',
      container: 'Encyclopaedia Britannica',
      url: 'https://www.britannica.com/biography/Buddha-founder-of-Buddhism',
      accessed: ACC,
    },
    {
      id: 'dhp',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Encyclopaedia Britannica',
      title: 'Dhammapada',
      container: 'Encyclopaedia Britannica',
      url: 'https://www.britannica.com/topic/Dhammapada',
      accessed: ACC,
    },
  ],
}
