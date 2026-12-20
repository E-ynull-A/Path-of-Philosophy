import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'anselm',
  intro: T(
    'Bek abbatlığının rahibi, sonra Kenterberi arxiyepiskopu olmuş orta əsr filosofu və ilahiyyatçısı. *Proslogion*dakı arqumenti — sonralar “ontoloji arqument” adlanan sübut — fəlsəfə tarixində ən çox müzakirə olunan Tanrı sübutlarından biridir.',
    'A medieval philosopher and theologian, monk of the abbey of Bec and later Archbishop of Canterbury. The argument of his *Proslogion* — later called the “ontological argument” — is one of the most debated proofs of God in the history of philosophy.',
  ),
  tradition: T('Orta əsr xristian fəlsəfəsi · sxolastikanın başlanğıcı', 'Medieval Christian philosophy · early scholasticism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Anselm 1033-cü ildə Aosta yaxınlığında doğulub, 1060-cı ildə Normandiyadakı Bek abbatlığına daxil olub, orada prior, sonra abbat olub və 1093-cü ildə Kenterberi arxiyepiskopu təyin edilib. İngiltərə kralları ilə münaqişələr onu iki dəfə sürgünə salıb; 1109-cu ildə vəfat edib.',
        'Anselm was born near Aosta in 1033, entered the abbey of Bec in Normandy in 1060, became its prior and then abbot, and was made Archbishop of Canterbury in 1093. Conflicts with the English kings sent him into exile; he died in 1109.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun devizi “anlamağa çalışan iman”dır (*fides quaerens intellectum*). SEP vurğulayır ki, burada iman zəif bilik forması deyil, Tanrıya fəal sevgidir; Anselm sübutlarının imansızları da inandırmasını istəyirdi.',
        'His motto is “faith seeking understanding” (*fides quaerens intellectum*). The SEP stresses that faith here is not a substandard kind of knowledge but an active love of God; Anselm meant his proofs to convince even unbelievers.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1033', '1033'), what: T('Aosta yaxınlığında (indiki İtaliya) doğulur.', 'Born near Aosta (in present-day Italy).'), cite: ['sep'] },
        { when: T('1060', '1060'), what: T('Bek abbatlığına rahib kimi daxil olur.', 'Enters the abbey of Bec as a monk.'), cite: ['sep'] },
        { when: T('1063', '1063'), what: T('Bekin prioru olur.', 'Becomes prior of Bec.'), cite: ['sep'] },
        { when: T('1078', '1078'), what: T('Bekin abbatı olur.', 'Becomes abbot of Bec.'), cite: ['sep'] },
        { when: T('1093', '1093'), what: T('Kenterberi arxiyepiskopu təyin edilir.', 'Made Archbishop of Canterbury.'), cite: ['sep'] },
        { when: T('arxiyepiskopluq illəri', 'as archbishop'), what: T('II Vilyam (Rufus) və I Henri ilə münaqişələr ucbatından sürgün dövrləri keçirir.', 'Conflicts with William Rufus and Henry I lead to periods of exile.'), cite: ['sep'] },
        { when: T('1109', '1109'), what: T('Vəfat edir.', 'Dies.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Monologion: yaxşılığın dərəcələri', 'Monologion: degrees of goodness') },
    {
      type: 'p',
      text: T(
        '*Monologion*da Anselm yaxşılıq və varlıq dərəcələrindən çıxış edir: şeylər az və ya çox yaxşıdır, deməli, hər şeyin yaxşılığını və varlığını özündən alan ən yüksək bir varlıq olmalıdır.',
        'In the *Monologion* Anselm starts from degrees of goodness and existence: things are more or less good, so there must be a supreme being through whom all other things are good and exist.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Proslogion: “ondan böyüyü düşünülə bilməyən”', 'Proslogion: “that than which a greater cannot be thought”') },
    {
      type: 'p',
      text: T(
        'Tanrı “ondan daha böyüyü düşünülə bilməyən varlıq”dır. Bu anlayışı hətta inkar edən də başa düşür. Amma yalnız ağılda olan, reallıqda olmayan varlıq bu tərifə uyğun gəlmir, çünki reallıqda da olan varlıq daha böyük olardı. Deməli, Tanrı reallıqda da var.',
        'God is “that than which a greater cannot be thought”. Even someone who denies God understands this concept. But a being that exists only in the understanding and not in reality does not fit the description, since one that also existed in reality would be greater. So God exists in reality too.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Həqiqət və azadlıq', 'Truth and freedom') },
    {
      type: 'p',
      text: T(
        'Anselmə görə həqiqət doğruluqdur (*rectitudo*) — bir şeyin olmalı olduğu kimi olması. Azadlıq isə “iradənin doğruluğunu özü naminə qorumaq gücü”dür; bu tərifə görə azadlıq günah etmək gücünü nəzərdə tutmur. Mələklərin və insanların günahı onların özlərindən başlayan seçimləri ilə izah olunur.',
        'For Anselm truth is rightness (*rectitudo*) — a thing being as it ought to be. Freedom is “the power to preserve rectitude of will for its own sake”; on this definition freedom does not include the power to sin. The sins of angels and humans are explained by choices that begin with themselves.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Tanrı niyə insan oldu?', 'Why God became man') },
    {
      type: 'p',
      text: T(
        '*Cur Deus Homo*da Anselm ağıl dəlilləri ilə göstərməyə çalışır ki, insan günahının borcunu yalnız həm tam ilahi, həm də tam insan olan biri ödəyə bilər. Düşmüş insan isə ilahi lütf olmadan azadlığını həyata keçirə bilmir.',
        'In *Cur Deus Homo* Anselm tries to show on rational grounds that only one who is both fully divine and fully human could pay the debt of human sin. Fallen humans cannot exercise their freedom without divine grace.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'ontological',
      term: 'id quo maius cogitari nequit',
      name: T('Ontoloji arqument', 'The ontological argument'),
      short: T('Tanrı anlayışının özündən Onun varlığına keçid.', 'From the very concept of God to God’s existence.'),
      detail: T(
        'Arqument təcrübəyə yox, yalnız anlayışa söykənir: ən böyük düşünülə bilən varlıq yalnız ağılda olsaydı, ondan daha böyüyünü — reallıqda da olanı — düşünmək mümkün olardı; bu isə ziddiyyətdir. [[g:anselm|Anselm]] bu sübutun imansızı da inandırmasını gözləyirdi.',
        'The argument relies on no experience, only on a concept: if the greatest conceivable being existed only in the mind, one could think of a greater one — one that also exists in reality — which is a contradiction. [[g:anselm|Anselm]] expected this proof to convince even an unbeliever.',
      ),
      context: T('Sonralar Dekart, Leybnis və XX əsrdə Malkolm, Hartşorn və Plantinqa öz versiyalarını təklif ediblər.', 'Later Descartes, Leibniz and, in the twentieth century, Malcolm, Hartshorne and Plantinga offered their own versions.'),
      example: T(
        'Kimsə “ən mükəmməl aşpaz” deyir, amma onun “yalnız xəyalda” olduğunu əlavə edir — Anselmə görə Tanrı halında belə bir əlavə ziddiyyətdir. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone speaks of “the most perfect cook” but adds that this cook exists “only in imagination” — for Anselm, in God’s case such an addition is a contradiction. (This example was written for this page.)',
      ),
      role: T('Onun ən məşhur və ən çox tənqid olunan töhfəsi.', 'His most famous and most criticised contribution.'),
      related: ['attributes', 'faith'],
      cite: ['sep', 'oa'],
    },
    {
      id: 'faith',
      term: 'fides quaerens intellectum',
      name: T('Anlamağa çalışan iman', 'Faith seeking understanding'),
      short: T('İman ağlı susdurmur, onu anlamağa sövq edir.', 'Faith does not silence reason but drives it to understand.'),
      detail: T(
        'Anselm üçün iman fəal sevgidir və bu sevgi sevdiyini daha yaxşı anlamaq istəyir. Ona görə də o, imansızları da inandıra biləcək ağıl dəlilləri axtarırdı.',
        'For Anselm faith is an active love, and that love wants to understand what it loves better. So he looked for rational arguments that could convince even unbelievers.',
      ),
      context: T('SEP-ə görə burada iman zəif bilik forması deyil.', 'According to the SEP, faith here is not a substandard kind of knowledge.'),
      example: T(
        'Musiqini sevən adamın notları və harmoniyanı öyrənmək istəməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone who loves music wanting to learn notation and harmony. (This example was written for this page.)',
      ),
      role: T('Onun bütün fəlsəfi layihəsinin ruhu.', 'The spirit of his whole philosophical project.'),
      related: ['ontological'],
      cite: ['sep'],
    },
    {
      id: 'attributes',
      term: 'perfect being theology',
      name: T('Ən böyük varlığın sifətləri', 'The attributes of the greatest being'),
      short: T('Tanrının sifətləri “ən böyük” anlayışından çıxarılır.', 'God’s attributes are derived from the idea of the greatest.'),
      detail: T(
        'Anselm hər şeyə qadirlik, əzab çəkməzlik, zamandan kənarlıq və sadəlik kimi sifətləri böyüklük anlayışından çıxarır. Ədalət və mərhəmət, ya da hər şeyə qadirlik və yalan deyə bilməmək kimi sifətlərin bir-biri ilə uyğun olduğunu da göstərməyə çalışır.',
        'Anselm derives attributes such as omnipotence, impassibility, timelessness and simplicity from the idea of greatness. He also tries to show that pairs such as justice and mercy, or omnipotence and the inability to lie, are consistent.',
      ),
      context: T('SEP qeyd edir ki, hansı keyfiyyətin “daha böyük” olduğunu müəyyən etmək müstəqil mühakimələr tələb edir.', 'The SEP notes that deciding which qualities count as “greater” requires independent judgements.'),
      example: T(
        '“Yalan deyə bilməmək” bir məhdudiyyət kimi görünür, amma Anselmə görə bu, zəiflik yox, kamillikdir. (Bu nümunə bu səhifə üçün yazılıb.)',
        '“Being unable to lie” looks like a limit, but for Anselm it is perfection, not weakness. (This example was written for this page.)',
      ),
      role: T('“Kamil varlıq ilahiyyatı”nın erkən nümunəsi.', 'An early example of “perfect being theology”.'),
      related: ['ontological'],
      cite: ['sep'],
    },
    {
      id: 'freedom',
      term: 'rectitudo voluntatis',
      name: T('Azadlıq — doğruluğu qorumaq gücü', 'Freedom as the power to keep rightness'),
      short: T('Azadlıq günah etmək imkanı deyil, doğrunu doğru olduğu üçün seçmək gücüdür.', 'Freedom is not the ability to sin but the power to choose the right because it is right.'),
      detail: T(
        'Əgər azadlıq günah etmək gücü olsaydı, günah edə bilməyən Tanrı azad olmazdı. Anselmə görə azadlıq iradənin doğruluğunu özü naminə qorumaq gücüdür. Həqiqət də doğruluqdur: bir şeyin öz məqsədinə uyğun olması.',
        'If freedom were the power to sin, God, who cannot sin, would not be free. For Anselm freedom is the power to preserve rightness of will for its own sake. Truth, too, is rightness: a thing fitting its purpose.',
      ),
      context: T('*Həqiqət haqqında*, *İradə azadlığı haqqında* və *Şeytanın düşüşü haqqında* dialoqlarında işlənib.', 'Developed in the dialogues *On Truth*, *On Freedom of Choice* and *On the Fall of the Devil*.'),
      example: T(
        'Rüşvət təklifini qorxudan yox, düz olmadığı üçün rədd edən məmur. (Bu nümunə bu səhifə üçün yazılıb.)',
        'An official who turns down a bribe not out of fear but because it is wrong. (This example was written for this page.)',
      ),
      role: T('[[g:free-will|İradə azadlığı]] mübahisəsinə orijinal töhfə.', 'An original contribution to the [[g:free-will|free will]] debate.'),
      related: ['attributes'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Monologion', 'Monologion'),
      kind: 'written',
      subject: T('Tanrının varlığı və təbiəti', 'God’s existence and nature'),
      about: T('Yaxşılıq və varlıq dərəcələrindən ən yüksək varlığa gedən arqumentlər.', 'Arguments from degrees of goodness and existence to a supreme being.'),
      cite: ['sep'],
    },
    {
      title: T('Proslogion', 'Proslogion'),
      kind: 'written',
      subject: T('Ontoloji arqument, Tanrının sifətləri', 'The ontological argument, divine attributes'),
      about: T('“Ondan böyüyü düşünülə bilməyən varlıq” anlayışına əsaslanan sübut. Qaunilo ona etiraz edib, Anselm cavab yazıb.', 'The proof based on “that than which a greater cannot be thought”. Gaunilo objected to it and Anselm replied.'),
      cite: ['sep', 'oa'],
    },
    {
      title: T('Həqiqət haqqında · İradə azadlığı haqqında · Şeytanın düşüşü haqqında', 'On Truth · On Freedom of Choice · On the Fall of the Devil'),
      original: 'De veritate · De libertate arbitrii · De casu diaboli',
      kind: 'written',
      subject: T('Həqiqət, azadlıq, günah', 'Truth, freedom, sin'),
      about: T('Həqiqəti doğruluq, azadlığı isə doğruluğu qorumaq gücü kimi izah edən dialoqlar.', 'Dialogues explaining truth as rightness and freedom as the power to preserve rightness.'),
      cite: ['sep'],
    },
    {
      title: T('Tanrı niyə insan oldu', 'Why God Became Man'),
      original: 'Cur Deus Homo',
      kind: 'written',
      subject: T('Təcəssüm və xilas', 'Incarnation and redemption'),
      about: T('Günah borcunu yalnız Tanrı-insanın ödəyə biləcəyini ağıl yolu ilə göstərmək cəhdi.', 'An attempt to show by reason that only a God-man could pay the debt of sin.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'influenced',
      person: 'descartes',
      why: T('Dekart kamil varlıq anlayışından Onun varlığına gedən öz arqumentini qurub: varlığı olmayan kamil varlıq bucaqlarının cəmi 180° olmayan üçbucaq qədər ziddiyyətlidir.', 'Descartes built his own argument from the idea of a supremely perfect being: such a being without existence is as contradictory as a triangle whose angles do not sum to 180°.'),
      cite: ['oa'],
    },
    {
      kind: 'influenced',
      person: 'aquinas',
      why: T('Akvinalı *Summa*da Anselmdən gələn bir arqumenti tənqid edir — təsir burada etiraz şəklindədir.', 'Aquinas criticises an argument descending from Anselm in his *Summa* — the influence takes the form of objection.'),
      cite: ['oa'],
    },
    {
      kind: 'influenced',
      person: 'kant',
      why: T('Kantın məşhur etirazı ontoloji arqumentlərə yönəlib: onlar varlığın real predikat olduğunu fərz edir.', 'Kant’s famous objection targets ontological arguments: they assume that existence is a real predicate.'),
      cite: ['oa'],
    },
    {
      kind: 'similar',
      person: 'avicenna',
      why: T('Fikir oxşarlığı: hər ikisi Tanrının varlığını təcrübədən çox anlayışların təhlilinə əsaslandırmağa çalışıb, amma arqumentləri fərqlidir.', 'A likeness: both tried to ground God’s existence in the analysis of concepts more than in experience, though their arguments differ.'),
    },
  ],
  critiques: [
    {
      title: T('Qaunilonun “itmiş adası”', 'Gaunilo’s “lost island”'),
      objection: T(
        'Anselmin müasiri rahib Qaunilo eyni məntiqlə “ən mükəmməl ada”nın varlığını da sübut etməyin mümkün olacağını göstərdi. Belə nəticə absurddur, deməli, arqumentdə xəta var.',
        'Anselm’s contemporary, the monk Gaunilo, showed that the same reasoning would also prove the existence of a “most perfect island”. Such a conclusion is absurd, so the argument must be flawed.',
      ),
      reply: T(
        'Anselm cavab verdi ki, onun arqumenti Qaunilonun hücum etdiyi prinsipə söykənmir: “ondan böyüyü düşünülə bilməyən” yalnız Tanrıya aiddir.',
        'Anselm replied that his argument did not rely on the principle Gaunilo attacked: “that than which a greater cannot be thought” applies to God alone.',
      ),
      cite: ['sep', 'oa'],
    },
    {
      title: T('Varlıq predikat deyil', 'Existence is not a predicate'),
      objection: T(
        'Kantın ən məşhur etirazına görə ontoloji arqumentlər varlığın real predikat — şeyin anlayışına nə isə əlavə edən xüsusiyyət — olduğunu fərz edir. Əgər varlıq belə bir xüsusiyyət deyilsə, “reallıqda olan daha böyükdür” addımı çökür.',
        'Kant’s best-known objection is that ontological arguments assume existence is a real predicate — a feature that adds something to a thing’s concept. If existence is no such feature, the step “what exists in reality is greater” collapses.',
      ),
      cite: ['oa'],
    },
    {
      title: T('“Daha böyük” nəyə görə?', 'Greater by what measure?'),
      objection: T(
        'Tanrının sifətlərini “ən böyük” anlayışından çıxarmaq üçün əvvəlcə hansı keyfiyyətin daha böyük olduğuna qərar vermək lazımdır. SEP qeyd edir ki, bu, arqumentin özündən gəlməyən müstəqil mühakimələr tələb edir.',
        'To derive God’s attributes from “the greatest”, one must first decide which qualities are greater. The SEP notes that this requires independent judgements that do not come from the argument itself.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Thomas Williams', title: 'Saint Anselm', container: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/anselm/', accessed: ACC },
    { id: 'oa', kind: 'secondary', form: 'encyclopedia', author: 'Graham Oppy', title: 'Ontological Arguments', container: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/ontological-arguments/', accessed: ACC },
  ],
}
