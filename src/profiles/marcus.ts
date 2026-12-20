import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'marcus',
  intro: T(
    'Roma imperatoru (161–180) və stoik filosof. Hərbi yürüşlərin son illərində yalnız özü üçün yunanca yazdığı qeydlər — sonradan *Düşüncələr* adlandırılan kitab — antik fəlsəfənin ən çox sitat gətirilən əsərlərindən biridir.',
    'Roman emperor (161–180) and Stoic philosopher. The notes he wrote in Greek, for himself alone, in the last years of his military campaigns — later called the *Meditations* — are among the most quoted works of ancient philosophy.',
  ),
  tradition: T('Roma stoisizmi · etika', 'Roman Stoicism · ethics'),
  overview: [
    {
      type: 'p',
      text: T(
        'Mark Avreli 121-ci ildə Romada varlı və nüfuzlu ailədə doğulub. İmperator Adrianın tədbiri ilə o və Lusi Ver gələcək imperator Antonin Piyin övladlığına götürülüb; Antonin Marki öz varisi kimi hazırlayıb.',
        'Marcus Aurelius was born in Rome in 121 into a wealthy and prominent family. By Hadrian’s arrangement he and Lucius Verus were adopted by the future emperor Antoninus Pius, who groomed Marcus as his heir.',
      ),
      cite: ['brit', 'sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun fəlsəfəsi stoikdir: yalnız fəzilət xeyirdir, qalan hər şey xoşbəxtlik üçün fərqsizdir; kainat bir şəhərdir və ağıllı varlıqlar onun vətəndaşlarıdır. *Düşüncələr* bu təlimi sistemli izah etmir — onları gündəlik həyatda yada salmaq üçün yazılmış qısa xatırlatmalardır.',
        'His philosophy is Stoic: only virtue is good, everything else is indifferent to happiness; the cosmos is a city whose citizens are rational beings. The *Meditations* do not set out this teaching systematically — they are short reminders written to keep it alive in daily life.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('26 aprel 121', '26 April 121'), what: T('Romada doğulur; əsl adı Mark Anni Verdir.', 'Born in Rome; his original name is Marcus Annius Verus.'), cite: ['brit'] },
        { when: T('gəncliyi', 'youth'), what: T('Ritorika və fəlsəfə üzrə geniş təhsil alır. Ritorika müəllimi Fronton ömürlük dostu olur; stoik müəllimləri Rustik, Apollonius və Sekstdir.', 'Receives a broad education in rhetoric and philosophy. Fronto, his rhetoric teacher, becomes a lifelong friend; his Stoic teachers are Rusticus, Apollonius and Sextus.'), cite: ['sep'] },
        { when: T('161', '161'), what: T('Antonin Piyin ölümündən sonra imperator olur; hakimiyyəti övladlıq qardaşı Lusi Verlə bölür.', 'Becomes emperor on the death of Antoninus Pius and shares power with his adoptive brother Lucius Verus.'), cite: ['brit'] },
        { when: T('162–166', '162–166'), what: T('Parfiyaya qarşı uğurlu müharibə; qayıdan qoşunlar Romaya dağıdıcı vəba gətirir.', 'Successful war against Parthia; returning troops bring a devastating plague to Rome.'), cite: ['brit'] },
        { when: T('169', '169'), what: T('German hücumlarına qarşı yürüş zamanı Lusi Ver ölür.', 'Lucius Verus dies during the campaign against the German invasions.'), cite: ['brit'] },
        { when: T('177', '177'), what: T('Oğlu Kommodu həmimperator edir.', 'Makes his son Commodus co-emperor.'), cite: ['brit'] },
        { when: T('17 mart 180', '17 March 180'), what: T('Vindobonada (Vyana) və ya Sirmiumda (Pannoniya) vəfat edir.', 'Dies at Vindobona (Vienna) or Sirmium (Pannonia).'), uncertain: true, cite: ['brit'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Yalnız fəzilət xeyirdir', 'Only virtue is good') },
    {
      type: 'p',
      text: T(
        'Stoik ənənəyə uyğun olaraq Mark üçün fəzilət yeganə xeyirdir; sağlamlıq, şöhrət, var-dövlət xoşbəxtliyə nə əlavə edir, nə də ondan nə isə alır. O, özünü “Sezarlaşmamağa” — diktatora çevrilməməyə — çağırır və filosof kimi yaşamaqdan hələ çox uzaq olduğunu etiraf edir.',
        'In line with the Stoic tradition, for Marcus virtue is the only good; health, fame and wealth neither add to nor take from happiness. He warns himself against becoming “Caesarified” — turned into a dictator — and admits he is still far from living as a philosopher.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('İlahi qayğı, yoxsa atomlar', 'Providence or atoms') },
    {
      type: 'p',
      text: T(
        'Mark *Düşüncələr*də doqquz dəfəyə yaxın eyni seçimi qarşıya qoyur: ya dünyanı ilahi qayğı (providensiya) idarə edir, ya da hər şey atomların təsadüfi toqquşmasıdır. Atomlar onun üçün dinsizliyi təmsil edir; ilahi qayğı isə baş verənləri qəbul etməyin əsasıdır.',
        'Some nine times in the *Meditations* Marcus sets out the same alternative: either providence governs the world, or everything is a random concourse of atoms. For him atoms stand for impiety, while providence grounds the acceptance of what happens.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Kainat — böyük şəhər', 'The cosmos as a city') },
    {
      type: 'p',
      text: T(
        'Kainat bir şəhərdir (*kosmopolis*), ağıllı varlıqlar onun vətəndaşlarıdır. Ona görə insan ədalətlə və ümumi xeyir üçün davranmalıdır: başqalarına xidmət etmək insanın təbiətindən irəli gəlir.',
        'The cosmos is a city (*cosmopolis*) and rational beings are its citizens. So one should act justly and for the common good: serving others follows from human nature.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Ölüm və dəyişmə', 'Death and change') },
    {
      type: 'p',
      text: T(
        'Mark ölümün yaxınlığına və kainatdakı dəyişmə dövrlərinə tez-tez qayıdır. Bu xatırlatmalar qorxutmaq üçün deyil: həyatın qısalığını görmək insanı lazımsız narahatlıqlardan azad edir və indiki vəzifəyə yönəldir.',
        'Marcus returns often to the nearness of death and the cycles of change in the cosmos. These reminders are not meant to frighten: seeing how short life is frees one from needless worries and turns one to the task at hand.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'providence',
      term: 'πρόνοια ἢ ἄτομοι',
      name: T('İlahi qayğı, yoxsa atomlar', 'Providence or atoms'),
      short: T('Hər iki halda da baş verənə üsyan etmək mənasızdır.', 'Either way, rebelling against what happens makes no sense.'),
      detail: T(
        'Mark iki mümkün dünya şəklini müqayisə edir. Əgər dünyanı ilahi ağıl idarə edirsə, baş verən hər şeyin yeri var və onu qəbul etmək lazımdır. Əgər hər şey atomların təsadüfüdürsə, bu, dinsizliyə aparan mənzərədir. Mark ilahi qayğını üstün tutur və onu qəbuletmənin əsası sayır.',
        'Marcus compares two possible pictures of the world. If a divine reason governs it, everything that happens has its place and should be accepted. If all is a chance of atoms, that is a picture leading to impiety. Marcus favours providence and makes it the basis of acceptance.',
      ),
      context: T('Stoik fizikası ilə Epikür atomizmi arasındakı qədim mübahisəyə işarədir.', 'It points to the old dispute between Stoic physics and Epicurean atomism.'),
      example: T(
        'Qatar gecikir: onu söyüb-söyməmək qatarı tezləşdirmir; yalnız gözləmə tərzini seçə bilərsən. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The train is late: cursing it does not bring it sooner; only the way you wait is yours to choose. (This example was written for this page.)',
      ),
      role: T('Qəbuletmə etikasının metafizik dayağı.', 'The metaphysical support of his ethics of acceptance.'),
      related: ['virtue', 'g:stoicism'],
      cite: ['sep'],
    },
    {
      id: 'cosmopolis',
      term: 'κοσμόπολις',
      name: T('Kainat-şəhər', 'The cosmic city'),
      short: T('Bütün ağıllı varlıqlar bir şəhərin vətəndaşlarıdır.', 'All rational beings are citizens of one city.'),
      detail: T(
        'İnsanın təbiəti ictimaidir; ədalətli və ümumi xeyrə xidmət edən əməl ağıllı varlığa yaraşan əməldir. Başqalarının səhvləri də bizi ümumi işdən ayırmamalıdır.',
        'Human nature is social; acting justly and for the common good is what befits a rational being. Even other people’s faults should not separate us from the common work.',
      ),
      context: T('Stoik kosmopolitizminin imperatorun dilindən ifadəsi.', 'Stoic cosmopolitanism in the words of an emperor.'),
      example: T(
        'Komanda işində səni qıcıqlandıran həmkarla belə ümumi nəticə üçün əməkdaşlıq etmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Working with an irritating colleague for the sake of the shared result. (This example was written for this page.)',
      ),
      role: T('Onun ictimai və siyasi vəzifə anlayışının əsası.', 'The basis of his sense of social and political duty.'),
      related: ['virtue'],
      cite: ['sep'],
    },
    {
      id: 'virtue',
      term: 'ἀρετή',
      name: T('Fəzilət yeganə xeyirdir', 'Virtue is the only good'),
      short: T('Şöhrət, var-dövlət, sağlamlıq xoşbəxtlik üçün fərqsizdir.', 'Fame, wealth and health are indifferent to happiness.'),
      detail: T(
        'İmperator olaraq Mark hər cür xarici nemətə sahib idi; elə buna görə də özünə xatırladırdı ki, bunlar xoşbəxtliyi müəyyən etmir və onu “Sezarlaşmaqdan” — hakimiyyətin pozmasından — qorumalıdır.',
        'As emperor Marcus had every external good; precisely for that reason he reminded himself that these do not decide happiness, and that he must guard against becoming “Caesarified” — corrupted by power.',
      ),
      context: T('Stoik etikanın əsas tezisi; Mark onu öz vəziyyətinə tətbiq edir.', 'The central thesis of Stoic ethics, applied by Marcus to his own position.'),
      example: T(
        'Vəzifə artımı aldıqdan sonra da əvvəlki kimi təvazökar qalmağı özünə xatırlatmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Reminding yourself, after a promotion, to stay as modest as before. (This example was written for this page.)',
      ),
      role: T('*Düşüncələr*in əxlaqi oxu.', 'The moral axis of the *Meditations*.'),
      related: ['cosmopolis', 'death'],
      cite: ['sep'],
    },
    {
      id: 'death',
      term: 'θάνατος',
      name: T('Ölümü xatırlamaq', 'Remembering death'),
      short: T('Ölümün yaxınlığını düşünmək indiki anı aydınlaşdırır.', 'Thinking of death’s nearness clarifies the present.'),
      detail: T(
        'Mark keçmiş nəsillərin, məşhur adamların, şəhərlərin yoxa çıxdığını xatırladır. Kainatdakı dəyişmə dövrlərini görmək şöhrət və uzun ömür istəyini kiçildir, indiki vəzifəni isə önə çıxarır.',
        'Marcus recalls how past generations, famous men and cities have vanished. Seeing the cycles of change in the cosmos shrinks the desire for fame and long life and brings the present task to the fore.',
      ),
      context: T('Müharibə və vəba illərində yazılıb; ölüm onun üçün mücərrəd mövzu deyildi.', 'Written in years of war and plague; death was no abstract topic for him.'),
      example: T(
        'Bir mübahisədə haqlı çıxmağın bir ildən sonra nə qədər əhəmiyyət daşıyacağını soruşmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Asking how much winning an argument will matter in a year’s time. (This example was written for this page.)',
      ),
      role: T('Etikasını gündəlik praktikaya bağlayan mövzu.', 'The theme that ties his ethics to daily practice.'),
      related: ['virtue'],
      cite: ['sep'],
    },
  ],
  works: [
    {
      title: T('Düşüncələr', 'Meditations'),
      original: 'Τὰ εἰς ἑαυτόν (Ta eis heauton)',
      date: T('hərbi yürüşlərinin son illəri', 'the last years of his campaigns'),
      kind: 'written',
      subject: T('Stoik etika, ölüm, ictimai vəzifə, kainat', 'Stoic ethics, death, social duty, the cosmos'),
      about: T(
        'On iki kitablıq şəxsi qeydlər; Mark onları “dayaqlar, qeydlər və qaydalar” adlandırırdı. Aforistik üslub stoik təlimi yada salmağa xidmət edir. Tədqiqatçılar indi ümumən onun bu qeydləri öz əxlaqi təkmilləşməsi üçün yazdığını qəbul edir (Brunt, 1974).',
        'Private notes in twelve books; Marcus called them supports, records and rules. Their aphoristic style serves to recall Stoic doctrine. Scholars now generally agree that he wrote them for his own moral improvement (Brunt, 1974).',
      ),
      status: T(
        'Yunanca *ta eis heauton* (“özünə yazılanlar”) ifadəsini X əsrdə yepiskop Aretas işlədib; *Düşüncələr* adını isə müasir naşir Kasaubon verib. Ən erkən məlum xatırlanmalar Bizans dövrünə (Suda, Aretas) aiddir.',
        'The Greek phrase *ta eis heauton* (“the writings to himself”) was used by the tenth-century bishop Arethas; the title *Meditations* was given by the modern editor Casaubon. The earliest known mentions are Byzantine (the Suda, Arethas).',
      ),
      cite: ['sep'],
    },
    {
      title: T('Frontonla məktublaşma', 'Correspondence with Fronto'),
      kind: 'letters',
      subject: T('Ritorika, dostluq, gündəlik həyat', 'Rhetoric, friendship, daily life'),
      about: T('Ritorika müəllimi və ömürlük dostu Frontonla yazışma; o, iyirmi yaşına çatmazdan əvvəl başlayıb.', 'Letters with his rhetoric teacher and lifelong friend Fronto, begun before Marcus turned twenty.'),
      cite: ['sep'],
    },
  ],
  relations: [
    {
      kind: 'teacher',
      name: T('Rustik, Apollonius və Sekst', 'Rusticus, Apollonius and Sextus'),
      why: T('Onun stoik müəllimləri.', 'His Stoic teachers.'),
      cite: ['sep'],
    },
    {
      kind: 'teacher',
      name: T('Fronton', 'Fronto'),
      why: T('Ritorika müəllimi və ömürlük dostu.', 'His rhetoric teacher and lifelong friend.'),
      cite: ['sep'],
    },
    {
      kind: 'influence',
      person: 'epictetus',
      why: T('Heç vaxt onun tələbəsi olmayıb, amma əsərlərindən dərin təsirlənib və özünü onun ardıcılı sayıb; *Düşüncələr*də onu xüsusi qeyd edir.', 'Never his pupil, but deeply impressed by his writings and considered himself a follower; he singles him out in the *Meditations*.'),
      cite: ['sep'],
    },
    {
      kind: 'similar',
      person: 'seneca',
      why: T('Fikir oxşarlığı: hər ikisi hakimiyyətin mərkəzində olan stoikdir və fəlsəfə ilə siyasi güc arasındakı gərginliyi yaşayıb.', 'A likeness: both were Stoics at the centre of power and lived the tension between philosophy and political rule.'),
    },
  ],
  critiques: [
    {
      title: T('Filosof-imperatorun ziddiyyətləri', 'The contradictions of a philosopher-emperor'),
      objection: T(
        'Ümumi xeyir və mərhəmət təbliğ edən imperatorun hakimiyyəti dayanmadan müharibələr və xristianlara qarşı təqib iddiaları ilə yadda qalıb. Xristianları təqib etməyi onun başlatdığı iddia edilib.',
        'An emperor who preached the common good and gentleness is remembered for a reign of incessant warfare and alleged persecution of Christians. It has been claimed that he instigated that persecution.',
      ),
      reply: T('Müasir tədqiqat onun xristian təqibini şəxsən başlatdığı iddiasına qarşı çıxır.', 'Modern scholarship argues against the claim that he personally instigated a persecution of Christians.'),
      cite: ['whe'],
    },
    {
      title: T('Kommodu varis seçmək', 'Choosing Commodus'),
      objection: T(
        'Mark 177-ci ildə oğlu Kommodu həmimperator edərək ona yol açdı; Kommodun hakimiyyəti uğursuz oldu və onun nüfuzu atası ilə müqayisədə daha da zədələndi. Ağıl və fəzilət hakimiyyətini təbliğ edən filosofun varisliyi sadəcə qan bağına buraxması tənqid olunur.',
        'In 177 Marcus made his son Commodus co-emperor, paving his way to the throne; Commodus’s reign went badly and his reputation suffered further by comparison with his father. That a philosopher who preached rule by reason and virtue left the succession to blood ties is a point of criticism.',
      ),
      cite: ['brit', 'whe'],
    },
    {
      title: T('Sistem yoxdur', 'No system'),
      objection: T(
        '*Düşüncələr* sərbəst quruluşlu qeydlərdir; ayrı-ayrı cümlələri kontekstdən çıxarmaq asandır. SEP qeyd edir ki, əsərin ən çox sitat gətirilən olmasının bir səbəbi də budur — bu isə Markın fikirlərini sadələşdirmək riskini yaradır.',
        'The *Meditations* are loosely structured notes, and single sentences are easy to lift from context. The SEP notes that this is partly why the work is so often quoted — which risks simplifying Marcus’s thought.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    {
      id: 'sep',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Rachana Kamtekar',
      title: 'Marcus Aurelius',
      container: 'Stanford Encyclopedia of Philosophy',
      date: '2010, rev. 2025',
      url: 'https://plato.stanford.edu/entries/marcus-aurelius/',
      accessed: ACC,
    },
    {
      id: 'brit',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Encyclopaedia Britannica',
      title: 'Marcus Aurelius (summary)',
      container: 'Encyclopaedia Britannica',
      url: 'https://www.britannica.com/summary/Marcus-Aurelius-Roman-emperor',
      accessed: ACC,
    },
    {
      id: 'whe',
      kind: 'secondary',
      form: 'encyclopedia',
      author: 'Joshua J. Mark',
      title: 'Marcus Aurelius',
      container: 'World History Encyclopedia',
      url: 'https://www.worldhistory.org/Marcus_Aurelius/',
      accessed: ACC,
    },
  ],
}
