import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'beauvoir',
  intro: T(
    'Fransız filosofu, romançısı, feminist və ictimai xadim. *İkinci cins*də qadının “Başqası” kimi qurulduğunu fenomenoloji təhlil edib; “qadın doğulmurlar, qadın olurlar” cümləsi bu əsərdəndir. *Qeyri-müəyyənlik etikası*nda azadlığın başqalarının azadlığını tələb etdiyini müdafiə edib.',
    'A French philosopher, novelist, feminist and public intellectual. In *The Second Sex* she gave a phenomenological analysis of woman constituted as “the Other”; the line “one is not born but becomes a woman” comes from it. In *The Ethics of Ambiguity* she argued that freedom requires the freedom of others.',
  ),
  tradition: T('Ekzistensializm · fenomenologiya · feminist fəlsəfə', 'Existentialism · phenomenology · feminist philosophy'),
  overview: [
    {
      type: 'p',
      text: T(
        'Simona de Bovuar 1908-də Parisdə doğulub və 1986-da vəfat edib. 1929-cu il aqreqasiya imtahanında Jan-Pol Sartrdan sonra ikinci olub, ömrünün çoxunu Paris intellektual mühitində keçirib, solçu *Les Temps Modernes* jurnalının həmredaktoru olub və *Mandarinlər* (1954) romanı ilə Qonkur mükafatı alıb.',
        'Simone de Beauvoir was born in Paris in 1908 and died in 1986. She placed second to Jean-Paul Sartre in the 1929 agrégation, spent much of her life in Parisian intellectual circles, co-edited the leftist journal *Les Temps Modernes* and won the Prix Goncourt for *The Mandarins* (1954).',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun əsas mövzuları situasiyadakı azadlıq (şəraitlə məhdudlaşan, amma heç vaxt onunla müəyyən olunmayan), qeyri-müəyyənlik, “müraciət” (layihələr yalnız başqaları onları qəbul edəndə uğur qazanır) və Başqasıdır. Uzun illər Sartrın şagirdi kimi görülüb; ölümündən sonra feminist tədqiqatlar onu orijinal filosof kimi təsdiqləyib.',
        'Her recurring themes are situated freedom (constrained but never determined by circumstance), ambiguity, the appeal (projects succeed only if others take them up) and the Other. For decades she was seen as Sartre’s disciple; feminist scholarship since her death has established her as an original philosopher.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1908', '1908'), what: T('Parisdə doğulur.', 'Born in Paris.'), cite: ['sep'] },
        { when: T('1929', '1929'), what: T('Aqreqasiya imtahanında Sartrdan sonra ikinci yeri tutur.', 'Places second to Sartre in the agrégation.'), cite: ['sep'] },
        { when: T('1943', '1943'), what: T('*Qonaq qaldı* — azadlıq, başqası və zorakılıq haqqında “metafizik roman”.', '*She Came to Stay* — a “metaphysical novel” on freedom, the other and violence.'), cite: ['sep'] },
        { when: T('1944', '1944'), what: T('İlk fəlsəfi essesi *Pirr və Kineas*.', 'Her first philosophical essay, *Pyrrhus and Cinéas*.'), cite: ['sep'] },
        { when: T('1947', '1947'), what: T('*Qeyri-müəyyənlik etikası*.', '*The Ethics of Ambiguity*.'), cite: ['sep'] },
        { when: T('1949', '1949'), what: T('*İkinci cins*.', '*The Second Sex*.'), cite: ['sep'] },
        { when: T('1954', '1954'), what: T('*Mandarinlər* Qonkur mükafatını qazanır.', '*The Mandarins* wins the Prix Goncourt.'), cite: ['sep'] },
        { when: T('1970', '1970'), what: T('*Qocalıq* — Başqası anlayışını yaşlılığa tətbiq edir.', '*The Coming of Age* — applies the concept of the Other to old age.'), cite: ['sep'] },
        { when: T('1986', '1986'), what: T('Vəfat edir.', 'Dies.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Situasiyadakı azadlıq', 'Situated freedom') },
    {
      type: 'p',
      text: T(
        'Azadlıq şəraitlə məhdudlaşır, amma heç vaxt onunla müəyyən olunmur. Layihələrimiz yalnız başqaları onlara qoşulanda uğur qazanır — Bovuar bunu “müraciət” adlandırır.',
        'Freedom is constrained by circumstance but never determined by it. Our projects succeed only if others take them up — Beauvoir calls this the “appeal”.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Qeyri-müəyyənlik etikası', 'The ethics of ambiguity') },
    {
      type: 'p',
      text: T(
        'Azadlıq başqalarının azadlığını tələb edir. Bovuar indini mütləq gələcək naminə qurban verməyə haqq qazandıran etik sistemləri rədd edir.',
        'Freedom requires the freedom of others. Beauvoir rejects ethical systems that justify sacrificing the present for an absolute future.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Qadın — Başqası', 'Woman as the Other') },
    {
      type: 'p',
      text: T(
        '*İkinci cins* qadının “Başqası” kimi qurulmasının fenomenoloji təhlilidir. “Qadın doğulmurlar, qadın olurlar” cümləsi qadınlığın təbii tale yox, situasiyada formalaşan vəziyyət olduğunu ifadə edir. *Qocalıq*da eyni Başqası anlayışını yaşlılara tətbiq edir.',
        '*The Second Sex* is a phenomenological analysis of woman constituted as “the Other”. The line “one is not born but becomes a woman” expresses that womanhood is not a natural destiny but a condition formed in a situation. In *The Coming of Age* she applies the same concept of the Other to the old.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'becomes',
      term: 'on ne naît pas femme, on le devient',
      name: T('Qadın olurlar', 'One becomes a woman'),
      short: T('Qadınlıq təbii tale deyil, situasiyada formalaşır.', 'Womanhood is not a natural destiny but formed in a situation.'),
      detail: T(
        '*İkinci cins*də Bovuar qadının kişi nəzərində “Başqası” kimi qurulduğunu göstərir. Qadınlıq bioloji faktdan çox, ictimai situasiyada qazanılan vəziyyətdir.',
        'In *The Second Sex* Beauvoir shows how woman is constituted as “the Other” from the male point of view. Womanhood is less a biological fact than a condition acquired in a social situation.',
      ),
      context: T('*İkinci cins* (1949).', '*The Second Sex* (1949).'),
      example: T(
        'Uşaqlıqdan “qızlar belə etməz” deyə tərbiyə olunan birinin sonradan bunu “təbiətim” sanması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone raised from childhood on “girls don’t do that” later taking it for their nature. (This example was written for this page.)',
      ),
      role: T('Feminist fəlsəfənin ən təsirli cümlələrindən biri.', 'One of the most influential sentences of feminist philosophy.'),
      related: ['other', 'situated'],
      cite: ['sep'],
    },
    {
      id: 'other',
      term: 'l’Autre',
      name: T('Başqası', 'The Other'),
      short: T('Bir qrupun digərini özündən aşağı “başqa” kimi qurması.', 'One group constituting another as a lesser “other”.'),
      detail: T(
        'Bovuar Başqası anlayışını əvvəl qadınların, sonra *Qocalıq*da yaşlıların vəziyyətinə tətbiq edir: cəmiyyət onları norma kimi deyil, normadan kənar kimi görür.',
        'Beauvoir applies the concept of the Other first to women and then, in *The Coming of Age*, to the old: society sees them not as the norm but as outside it.',
      ),
      context: T('Onun fəlsəfəsində təkrarlanan mövzu.', 'A recurring theme of her philosophy.'),
      example: T(
        'İş elanlarında yaşlıların gizlicə kənarda qalması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Older people being quietly left out of job advertisements. (This example was written for this page.)',
      ),
      role: T('Zülm təhlilinin əsas aləti.', 'Her main tool for analysing oppression.'),
      related: ['becomes'],
      cite: ['sep'],
    },
    {
      id: 'ambiguity',
      term: 'ambiguïté',
      name: T('Qeyri-müəyyənlik və başqalarının azadlığı', 'Ambiguity and the freedom of others'),
      short: T('Mənim azadlığım başqalarının azadlığını tələb edir.', 'My freedom requires the freedom of others.'),
      detail: T(
        'İnsan nə tam azad, nə də tam müəyyənləşmişdir — bu, onun qeyri-müəyyənliyidir. Azadlıq başqalarının azadlığı olmadan gerçəkləşmir; ona görə indini “parlaq gələcək” naminə qurban verən sistemlər rədd edilir.',
        'Humans are neither wholly free nor wholly determined — this is their ambiguity. Freedom is not realised without the freedom of others; so systems that sacrifice the present for a “bright future” are rejected.',
      ),
      context: T('*Qeyri-müəyyənlik etikası* (1947).', '*The Ethics of Ambiguity* (1947).'),
      example: T(
        'Öz azadlığını qorumaq üçün başqasının azadlığını məhdudlaşdırmağın özünü də zəiflətdiyini görmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Seeing that limiting another’s freedom to protect your own weakens your own as well. (This example was written for this page.)',
      ),
      role: T('Ekzistensializmin etik nəticələrini ən sistemli işləyən mətnlərdən biri.', 'One of the most systematic treatments of existentialism’s ethical consequences.'),
      related: ['situated', 'g:existentialism'],
      cite: ['sep'],
    },
    {
      id: 'situated',
      term: 'liberté en situation',
      name: T('Situasiyadakı azadlıq və müraciət', 'Situated freedom and the appeal'),
      short: T('Azadlıq şəraitlə məhdudlaşır, amma onunla müəyyən olunmur.', 'Freedom is constrained by circumstance but not determined by it.'),
      detail: T(
        'Bovuar üçün azadlıq həmişə konkret situasiyadadır. Layihələrimiz başqalarının cavabından asılıdır: yalnız başqaları onları qəbul edəndə uğur qazanırlar.',
        'For Beauvoir freedom is always in a concrete situation. Our projects depend on others’ response: they succeed only if others take them up.',
      ),
      context: T('*Pirr və Kineas* (1944).', '*Pyrrhus and Cinéas* (1944).'),
      example: T(
        'Yazdığın kitab oxucu tapmayanda layihənin yarımçıq qalması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A book you write remaining unfinished as a project when it finds no readers. (This example was written for this page.)',
      ),
      role: T('Onun Sartrdan fərqləndiyi əsas nöqtələrdən biri.', 'One of the main points where she differs from Sartre.'),
      related: ['ambiguity'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Qonaq qaldı', 'She Came to Stay'), date: T('1943', '1943'), kind: 'written', subject: T('Azadlıq, başqası, zorakılıq', 'Freedom, the other, violence'), about: T('“Metafizik roman”.', 'A “metaphysical novel”.'), cite: ['sep'] },
    { title: T('Pirr və Kineas', 'Pyrrhus and Cinéas'), date: T('1944', '1944'), kind: 'written', subject: T('Azadlıq etikası', 'Ethics of freedom'), about: T('İlk fəlsəfi essesi; başqalarına “müraciət”.', 'Her first philosophical essay; the “appeal” to others.'), cite: ['sep'] },
    { title: T('Qeyri-müəyyənlik etikası', 'The Ethics of Ambiguity'), date: T('1947', '1947'), kind: 'written', subject: T('Etika', 'Ethics'), about: T('Azadlığın başqalarının azadlığını tələb etdiyi tezisi.', 'The thesis that freedom requires the freedom of others.'), cite: ['sep'] },
    { title: T('İkinci cins', 'The Second Sex'), original: 'Le Deuxième Sexe', date: T('1949', '1949'), kind: 'written', subject: T('Qadının vəziyyəti', 'The situation of women'), about: T('Qadının Başqası kimi fenomenoloji təhlili.', 'A phenomenological analysis of woman as the Other.'), status: T('İlk ingiliscə tərcümə xeyli materialı buraxıb və əsas anlayışları təhrif edib.', 'The first English translation omitted substantial material and distorted key concepts.'), cite: ['sep'] },
    { title: T('Mandarinlər', 'The Mandarins'), date: T('1954', '1954'), kind: 'written', subject: T('Roman', 'Novel'), about: T('Qonkur mükafatı alıb.', 'Won the Prix Goncourt.'), cite: ['sep'] },
    { title: T('Qocalıq', 'The Coming of Age'), date: T('1970', '1970'), kind: 'written', subject: T('Yaşlılıq', 'Old age'), about: T('Başqası anlayışını yaşlılığa tətbiq edir.', 'Applies the concept of the Other to old age.'), cite: ['sep'] },
  ],
  worksNote: T(
    'SEP vurğulayır ki, onun xatirələri və həyat yazıları da (*Çox asan ölüm*, *Vidalaşma*) fəlsəfi baxımdan əhəmiyyətlidir.',
    'The SEP stresses that her memoirs and life writing (*A Very Easy Death*, *Adieux*) are also philosophically significant.',
  ),
  relations: [
    { kind: 'similar', person: 'sartre', why: T('Ömürlük həyat və fikir yoldaşı; uzun müddət onun şagirdi sayılıb, indi orijinal filosof kimi qəbul olunur.', 'Lifelong companion and intellectual partner; long seen as his disciple, now recognised as an original philosopher.'), cite: ['sep'] },
    { kind: 'similar', person: 'camus', why: T('Fikir oxşarlığı: hər ikisi gələcək naminə indini qurban verən siyasi sistemlərə qarşı çıxıb.', 'A likeness: both opposed political systems that sacrifice the present for the future.') },
    { kind: 'similar', person: 'kierkegaard', why: T('Fikir oxşarlığı: insanın qeyri-müəyyən, sintetik varlıq kimi təsviri.', 'A likeness: describing the human being as an ambiguous synthesis.') },
  ],
  critiques: [
    {
      title: T('Ağ, burjua baxışı', 'A white, bourgeois perspective'),
      objection: T('*İkinci cins* irqi məsələləri işləmə tərzinə və ağ, burjua baxışından ümumiləşdirmələr aparmasına görə tənqid olunub.', '*The Second Sex* has been faulted for its treatment of race and for generalising from a white, bourgeois perspective.'),
      cite: ['sep'],
    },
    {
      title: T('Sartrın kölgəsində?', 'In Sartre’s shadow?'),
      objection: T('Onilliklər boyu Bovuar Sartrın şagirdi kimi görülüb və orijinallığı şübhə altına alınıb.', 'For decades Beauvoir was seen as Sartre’s disciple, and her originality was doubted.'),
      reply: T('Ölümündən sonra feminist tədqiqatlar onu orijinal filosof kimi təsdiqləyib.', 'Feminist scholarship since her death has established her as an original philosopher.'),
      cite: ['sep'],
    },
    {
      title: T('Təhrif olunmuş tərcümə', 'A distorting translation'),
      objection: T('*İkinci cins*in ilk ingiliscə tərcüməsi xeyli materialı buraxıb və əsas anlayışları təhrif edib; bu, onun ingilisdilli dünyada qəbulunu uzun müddət zədələyib.', 'The first English translation of *The Second Sex* omitted substantial material and distorted key concepts, long affecting her reception in the English-speaking world.'),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Megan Burke', title: 'Simone de Beauvoir', container: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/beauvoir/', accessed: ACC },
  ],
}
