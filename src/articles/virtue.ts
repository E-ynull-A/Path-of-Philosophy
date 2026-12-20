import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'virtue',
  lead: {
    az: 'Etikanın mərkəzinə qayda və nəticəni yox, xarakteri qoyan yanaşma. Kökləri Platon və Aristotelə, Şərqdə Konfutsi və Mensiyə gedir; XX əsrin ortalarında yenidən canlanıb.',
    en: 'An approach that puts character, rather than rules or outcomes, at the centre of ethics. Its roots go back to Plato and Aristotle, and in the East to Confucius and Mencius; it revived in the mid-20th century.',
  },
  tags: ['virtue', 'eudaimonia', 'golden-mean'],
  sections: [
    {
      id: 'what',
      title: { az: 'Fəzilət etikası nədir?', en: 'What is virtue ethics?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Fəzilət etikası normativ etikanın üç əsas yanaşmasından biridir. Deontologiya vəzifə və qaydaları, nəticəçilik nəticələri önə çəkirsə, fəzilət etikası fəzilət və əxlaqi xarakteri mərkəzə qoyur. Onun fərqləndirici cəhəti fəzilətin nəzəriyyədəki yeridir: fəzilət nəticə və ya vəzifə ilə müəyyən edilmir, əksinə, təməl anlayışdır.',
            en: 'Virtue ethics is one of the three major approaches in normative ethics. Where deontology stresses duties and rules and consequentialism stresses outcomes, virtue ethics puts virtue and moral character at the centre. What distinguishes it is the place of virtue in the theory: virtue is not defined through outcomes or duties but is foundational.',
          },
          cite: ['sep-ve'],
        },
        {
          type: 'p',
          text: {
            az: 'Tətbiqdəki məktəb qeydinin sualı buna yaxşı uyğun gəlir: əsas sual “nə edim?” yox, “necə insan olum?” sualıdır.',
            en: 'The app’s school record puts it well: the main question is not “what should I do?” but “what kind of person should I be?”.',
          },
        },
      ],
    },
    {
      id: 'history',
      title: { az: 'Tarixi yaranma və canlanma', en: 'Origins and revival' },
      blocks: [
        {
          type: 'timeline',
          items: [
            { when: { az: 'e.ə. 551–479 (ənənəvi tarixlər)', en: '551–479 BCE (traditional dates)' }, what: { az: 'Konfutsi; *Analektlər* — insanpərvərlik (*ren*), ritual (*li*), örnək insan (*junzi*).', en: 'Confucius; the *Analects* — humaneness (*ren*), ritual (*li*), the exemplary person (*junzi*).' }, cite: ['sep-conf'] },
            { when: { az: 'e.ə. IV əsr', en: '4th c. BCE' }, what: { az: 'Platon və Aristotel; Aristotelin *Nikomax etikası* və *Evdem etikası*.', en: 'Plato and Aristotle; Aristotle’s *Nicomachean Ethics* and *Eudemian Ethics*.' }, cite: ['sep-ve', 'sep-ae'] },
            { when: { az: 'Maarifçilik dövrünə qədər', en: 'Until the Enlightenment' }, what: { az: 'Qərb əxlaq fəlsəfəsində dominant yanaşma; XIX əsrdə arxa plana keçir.', en: 'The dominant approach in Western moral philosophy; eclipsed in the 19th century.' }, cite: ['sep-ve'] },
            { when: { az: '1958', en: '1958' }, what: { az: 'Elizabet Anskomb, “Müasir əxlaq fəlsəfəsi” — ingilis-amerikan fəlsəfəsində canlanmanın xəbərçisi.', en: 'Elizabeth Anscombe, “Modern Moral Philosophy” — heralding the revival in Anglo-American philosophy.' }, cite: ['sep-ve'] },
          ],
        },
        {
          type: 'note',
          tone: 'history',
          title: { az: 'Aristotelin iki etikası', en: 'Aristotle’s two ethics' },
          text: {
            az: 'Aristotelin iki etik əsəri var: *Nikomax etikası* və *Evdem etikası*. SEP qeyd edir ki, bu adları Aristotel özü qoymayıb və *Nikomax etikası* adətən sonrakı, yenidən işlənmiş variant sayılır.',
            en: 'Aristotle has two ethical works: the *Nicomachean Ethics* and the *Eudemian Ethics*. The SEP notes that he did not give them these titles and that the *Nicomachean* is widely assumed to be the later, revised version.',
          },
          cite: ['sep-ae'],
        },
      ],
    },
    {
      id: 'system',
      title: { az: 'Aristotelin sistemi', en: 'Aristotle’s system' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Aristotel üçün ən yüksək məqsəd *eudaimonia*dır — “yaxşı yaşamaq”. Funksiya (*ergon*) arqumentinə görə insanın xüsusi fəaliyyəti ruhun ağıllı hissəsinin fəzilətə uyğun fəaliyyətidir; insan üçün xeyir də budur.',
            en: 'For Aristotle the highest end is *eudaimonia* — “living well”. On the function (*ergon*) argument, the distinctive human activity is the activity of the rational part of the soul in accordance with virtue; that is the human good.',
          },
          cite: ['sep-ae'],
        },
        {
          type: 'p',
          text: {
            az: 'Etik fəzilət *hexis*dir — vərdişlə formalaşan, uyğun hissləri doğru şəkildə yaşamağa meyl. Ona görə tərbiyə uşaqlıqdan başlayır. Fəzilət iki ifrat arasında “orta”dadır, amma bu orta “bizə nisbətən” müəyyən olunur və SEP vurğulayır ki, bu təlim qərar proseduru deyil. Etik fəzilət yalnız praktik müdrikliklə (*phronesis*) birləşdikdə tam inkişaf edir.',
            en: 'Ethical virtue is a *hexis* — a disposition, formed by habit, to have the appropriate feelings in the right way. That is why upbringing starts in childhood. Virtue lies in a “mean” between extremes, but the mean is fixed “relative to us”, and the SEP stresses that the doctrine is not a decision procedure. Ethical virtue is fully developed only together with practical wisdom (*phronesis*).',
          },
          cite: ['sep-ae'],
        },
        { type: 'diagram', name: 'mean', caption: { az: 'Orta yol təlimi; cəsarət nümunəsi Aristotelin özünün məşhur nümunəsidir.', en: 'The doctrine of the mean; courage is Aristotle’s own well-known example.' }, cite: ['sep-ae', 'ne'] },
        {
          type: 'p',
          text: {
            az: '*Nikomax etikası* həmçinin iradə zəifliyini (*akrasia*), həzzi, dostluğu müzakirə edir və sonda üç həyat tərzini müqayisə edərək fəlsəfi (təfəkkür) həyatı ən xoşbəxt, siyasi həyatı isə ikinci sayır.',
            en: 'The *Nicomachean Ethics* also discusses weakness of will (*akrasia*), pleasure and friendship, and ends by comparing three lives, judging the philosophical (contemplative) life happiest and the political life second.',
          },
          cite: ['sep-ae'],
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
              name: { az: 'Fəzilət (mükəmməllik)', en: 'Virtue (excellence)' },
              definition: { az: 'Xarakterin möhkəm kök salmış mükəmməl meyli. Tam fəzilət — əks istəkləri sadəcə boğan “özünü saxlamaq”dan fərqlidir.', en: 'A well-entrenched excellent disposition of character. Full virtue differs from continence, which merely controls contrary desires.' },
              plain: { az: 'Yaxşı işi çətinlik çəkmədən, həvəslə etmək.', en: 'Doing the good thing gladly, without a struggle.' },
              example: { az: 'Biri pul kisəsini qaytarmaq üçün özünü məcbur edir, digəri başqa cür düşünmür belə — ikincisi tam fəzilətə yaxındır.', en: 'One person forces themselves to return a lost wallet; another doesn’t even consider not doing so — the second is closer to full virtue.' },
              role: { az: 'Nəzəriyyənin təməl anlayışı.', en: 'The foundational concept of the theory.' },
              glossary: 'virtue',
              cite: ['sep-ve'],
            },
            {
              term: 'phronêsis',
              name: { az: 'Praktik müdriklik', en: 'Practical wisdom' },
              definition: { az: 'Konkret vəziyyətdə yaxşı hərəkət etməyi mümkün edən, təcrübə ilə inkişaf edən bacarıq; vəziyyətin hansı cəhətinin daha vacib olduğunu görmək.', en: 'The capacity, developed through experience, to act well in particular situations — seeing which features of a situation matter most.' },
              plain: { az: 'Kitabdan öyrənilməyən “nə vaxt nə etmək lazımdır” biliyi.', en: 'The “what to do when” knowledge you can’t get from a book.' },
              example: { az: 'Dürüstlük vacibdir, amma ağır xəstə dosta acı həqiqəti necə və nə vaxt demək — praktik müdriklik məsələsidir.', en: 'Honesty matters, but how and when to tell a seriously ill friend a hard truth is a matter of practical wisdom.' },
              role: { az: 'Fəzilətləri birləşdirir və onların toqquşmasını həll edir.', en: 'Unifies the virtues and resolves apparent conflicts between them.' },
              cite: ['sep-ve', 'sep-ae'],
            },
            {
              term: 'eudaimonia',
              name: { az: 'Çiçəklənmə (evdemoniya)', en: 'Flourishing (eudaimonia)' },
              definition: { az: 'Adətən “xoşbəxtlik” və ya “çiçəklənmə” kimi tərcümə olunur; SEP “çiçəklənmə”ni üstün tutur, çünki “xoşbəxtlik” yanlış anlaşıla bilər.', en: 'Usually translated “happiness” or “flourishing”; the SEP prefers “flourishing”, since “happiness” can mislead.' },
              plain: { az: 'Yaxşı hiss etmək yox, yaxşı yaşamaq.', en: 'Not feeling good but living well.' },
              example: { az: 'Uğurlu karyera, amma dostsuz və dürüstlükdən uzaq həyat — Aristotelə görə çiçəklənən həyat deyil.', en: 'A successful career without friends or honesty is, for Aristotle, not a flourishing life.' },
              role: { az: 'Evdemonist fəzilət etikasında fəzilətlər çiçəklənmə ilə münasibətinə görə müəyyən edilir.', en: 'In eudaimonist virtue ethics the virtues are defined by their relation to flourishing.' },
              glossary: 'eudaimonia',
              cite: ['sep-ve'],
            },
            {
              term: 'mesotês',
              name: { az: 'Orta yol', en: 'The mean' },
              definition: { az: 'Etik fəzilət çatışmazlıq və artıqlıq arasında, şəraitə uyğun müəyyən olunan ortadadır.', en: 'Ethical virtue lies in a mean between deficiency and excess, set to fit the circumstances.' },
              plain: { az: 'Doğru miqdar, doğru vaxt, doğru şəkildə.', en: 'The right amount, at the right time, in the right way.' },
              example: { az: 'Haqsızlığa qarşı qəzəb: heç qəzəblənməmək də, hər şeyə partlamaq da səhvdir.', en: 'Anger at injustice: never feeling it and exploding at everything are both wrong.' },
              role: { az: 'Fəzilətin strukturunu təsvir edir, amma alqoritm vermir.', en: 'Describes the structure of virtue but gives no algorithm.' },
              glossary: 'golden-mean',
              cite: ['sep-ae'],
            },
          ],
        },
      ],
    },
    {
      id: 'forms',
      title: { az: 'Müasir formalar', en: 'Contemporary forms' },
      blocks: [
        {
          type: 'table',
          caption: { az: 'SEP-in təsnifatı üzrə fəzilət etikasının formaları', en: 'Forms of virtue ethics, following the SEP' },
          head: [
            { az: 'Forma', en: 'Form' },
            { az: 'Əsas fikir', en: 'Main idea' },
          ],
          rows: [
            [{ az: 'Evdemonist', en: 'Eudaimonist' }, { az: 'Fəzilətlər çiçəklənmə ilə münasibətə görə müəyyən olunur. Aristotel fəziləti xoşbəxtlik üçün zəruri, amma kafi saymırdı; Platon və stoiklər həm zəruri, həm kafi.', en: 'Virtues are defined by their relation to flourishing. Aristotle held virtue necessary but not sufficient for it; Plato and the Stoics held it both.' }],
            [{ az: 'Agent-əsaslı və örnəkçi', en: 'Agent-based and exemplarist' }, { az: 'Normativ anlayışlar agentin motivləri ilə izah olunur (Slote); Zaqzebski örnəklərə münasibəti əsas götürür.', en: 'Normative notions are explained by agents’ motives (Slote); Zagzebski grounds them in our responses to exemplars.' }],
            [{ az: 'Hədəf-mərkəzli', en: 'Target-centred' }, { az: 'Svanton hər fəzilətin sahəsini, tərzini, əsasını və hədəfini xəritələyir.', en: 'Swanton maps each virtue’s field, mode, basis and target.' }],
            [{ az: 'Platonçu', en: 'Platonistic' }, { az: 'Xeyirin seyri eqoya qarşı çıxır (Merdok, Çappel); Adams xeyiri mükəmməl xeyirə — Tanrıya — bağlayır.', en: 'Contemplating the good counters the ego (Murdoch, Chappell); Adams grounds goodness in a supremely perfect good — God.' }],
          ],
          cite: ['sep-ve'],
        },
      ],
    },
    {
      id: 'example',
      title: { az: 'Gündəlik həyatdan nümunə', en: 'An everyday example' },
      blocks: [
        {
          type: 'example',
          title: { az: 'Yeni komanda rəhbəri', en: 'A new team leader' },
          text: {
            az: 'Leyla ilk dəfə komanda rəhbəri olur. Qayda kitabçası ona prosedurları deyir, amma hansı işçiyə nə vaxt güzəşt etmək, nə vaxt sərt olmaq lazım olduğunu demir. Fəzilət etikasına görə əsas sual “qayda nə deyir?” yox, “ədalətli və mərhəmətli rəhbər burada nə edərdi?” sualıdır. Belə rəhbər olmaq isə bir qərarla yox, illər boyu təkrarlanan seçimlərlə formalaşır.',
            en: 'Leyla becomes a team leader for the first time. The handbook tells her the procedures, but not when to make allowances for whom, or when to be firm. For virtue ethics the question is not “what does the rule say?” but “what would a fair and kind leader do here?” And becoming such a leader takes not one decision but years of repeated choices.',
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
            { id: 'aristotle', note: { az: '*Nikomax etikası*: funksiya arqumenti, vərdişlə qazanılan fəzilət, orta yol, praktik müdriklik, dostluq.', en: '*Nicomachean Ethics*: the function argument, virtue acquired by habit, the mean, practical wisdom, friendship.' }, cite: ['sep-ae'] },
            { id: 'socrates', note: { az: 'Platonun dialoqları vasitəsilə tanınır; SEP Platon və Aristoteli Qərbdə fəzilət etikasının banilərindən sayır.', en: 'Known through Plato’s dialogues; the SEP names Plato and Aristotle as founders of virtue ethics in the West.' }, cite: ['sep-ve'] },
            { id: 'confucius', note: { az: 'Ənənəvi tarixlər e.ə. 551–479. SEP onun təlimini Aristotel fəzilət etikası ilə müqayisə edir, amma *Analektlər*in sistemli olmadığını da qeyd edir.', en: 'Traditional dates 551–479 BCE. The SEP compares his teaching to Aristotelian virtue ethics, while noting that the *Analects* lacks systematic structure.' }, cite: ['sep-conf'] },
            { id: 'tusi', note: { az: '*Əxlaqi-Nasiri* (633/1235 h. tamamlanıb) daxil olmaqla bir neçə etik əsərin müəllifi (IEP). Bu tətbiq onu fəzilət etikası ilə əlaqələndirir.', en: 'Author of several ethical works, including the *Akhlaq-i Nasiri* (completed 633/1235) (IEP). This app links him with virtue ethics.' }, cite: ['iep-tusi'] },
            { id: 'nizami', note: { az: 'Şair (1141–1209); *Xəmsə*nin ilk poeması *Məxzənül-əsrar* “didaktik poema”dır (Iranica). Tətbiqdəki yeri əxlaqi-didaktik şeirinə görədir; o, sistemli fəlsəfi traktat müəllifi deyil.', en: 'Poet (1141–1209); the first poem of his *Khamsa*, *Makhzan al-asrar*, is a “didactic poem” (Iranica). He appears here for his ethical-didactic poetry; he did not write systematic philosophical treatises.' }, cite: ['iranica-khamsa'] },
          ],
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
              title: { az: 'Tətbiq (yol göstərmə) problemi', en: 'The application (action-guidance) problem' },
              objection: { az: '“Fəzilətli insan kimi et” konkret vəziyyətdə nə etməyi demir.', en: '“Do what a virtuous person would do” doesn’t tell you what to do in a concrete case.' },
              reply: { az: 'Fəzilət terminləri ilə qurulmuş qaydalar (“v-qaydalar”: dürüst ol, xəsis olma) və qüsurları adlandıran zəngin söz ehtiyatı konkret istiqamət verir.', en: 'Rules framed in virtue terms (“v-rules”: be honest, don’t be mean) and the long list of vice terms give specific guidance.' },
              cite: ['sep-ve'],
            },
            {
              title: { az: 'Situasionizm', en: 'Situationism' },
              objection: { az: 'Sosial psixologiya göstərir ki, davranışı xarakterdən çox vəziyyət müəyyən edir; sabit xarakter xüsusiyyətləri yoxdursa, fəzilət də yoxdur.', en: 'Social psychology suggests behaviour depends more on situations than on character; if there are no stable traits, there are no virtues.' },
              reply: { az: 'Fəzilət çoxtərəfli, tələbkar meyl olduğu üçün nadirdir — bu, onun olmadığını sübut etmir (Sreenivasan, Kamtekar); Adams xüsusiyyətlərin “zəif və hissə-hissə” ola biləcəyini, amma yenə fəzilət sayıla biləcəyini deyir.', en: 'Virtue is a demanding, multi-track disposition and therefore rare — which does not show it doesn’t exist (Sreenivasan, Kamtekar); Adams holds that traits can be “frail and fragmentary” and still be virtues.' },
              cite: ['sep-ve'],
            },
            {
              title: { az: 'Mədəni nisbilik', en: 'Cultural relativity' },
              objection: { az: 'Fəzilətlər mədəniyyətdən mədəniyyətə dəyişir.', en: 'Virtues vary from culture to culture.' },
              reply: { az: 'Qaydalar və xoşbəxtlik anlayışları da dəyişir (*tu quoque*); Nussbaum fəzilətlərin özünün nisbi olmadığını müdafiə edir.', en: 'Rules and ideas of happiness vary too (*tu quoque*); Nussbaum argues that the virtues themselves are not culturally relative.' },
              cite: ['sep-ve'],
            },
            {
              title: { az: 'Eqoizm ittihamı', en: 'The charge of egoism' },
              objection: { az: 'Öz çiçəklənməsinə yönələn agent əslində eqoist deyilmi?', en: 'Isn’t an agent aiming at their own flourishing really an egoist?' },
              reply: { az: 'Fəzilətli insan başqaları naminə səbəblərlə hərəkət edir; “özünə aid” fəzilətlər də başqalarına fayda verir.', en: 'The virtuous act for other-regarding reasons; even the “self-regarding” virtues benefit others.' },
              cite: ['sep-ve'],
            },
          ],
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
            az: 'Fəzilət etikası əxlaqı tək-tək qərarlardan ömür boyu formalaşan xarakterə doğru genişləndirir. O, qayda və hesablamanın görmədiyi şeyləri — tərbiyəni, dostluğu, praktik müdrikliyi — görür. Onun sınağı isə çətin anlarda konkret yol göstərə bilməsidir.',
            en: 'Virtue ethics widens morality from single decisions to a character formed over a lifetime. It sees what rules and calculation miss — upbringing, friendship, practical wisdom. Its test is whether it can give concrete guidance in hard moments.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* Fəzilət öyrədilə bilərmi, yoxsa yalnız vərdişlə qazanılır?', en: '*A question to think about:* Can virtue be taught, or only acquired by habit?' } },
      ],
    },
  ],
  sources: [
    { id: 'ne', kind: 'primary', author: 'Aristotle', title: 'Nicomachean Ethics', container: 'The Internet Classics Archive (MIT)', url: 'http://classics.mit.edu/Aristotle/nicomachaen.html', note: { az: 'Tərcüməçi: W. D. Ross.', en: 'Translated by W. D. Ross.' }, accessed: A },
    { id: 'sep-ve', kind: 'secondary', author: 'Rosalind Hursthouse and Glen Pettigrove', title: 'Virtue Ethics', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 18 July 2003; substantive revision 3 May 2026', url: 'https://plato.stanford.edu/entries/ethics-virtue/', accessed: A },
    { id: 'sep-ae', kind: 'secondary', author: 'Richard Kraut', title: 'Aristotle’s Ethics', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 1 May 2001; substantive revision 11 August 2026', url: 'https://plato.stanford.edu/entries/aristotle-ethics/', accessed: A },
    { id: 'sep-conf', kind: 'secondary', author: 'Mark Csikszentmihalyi', title: 'Confucius', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 31 March 2020; substantive revision 2 May 2024', url: 'https://plato.stanford.edu/entries/confucius/', accessed: A },
    { id: 'iep-tusi', kind: 'secondary', author: 'S. J. Badakhchani', title: 'Nasir al-Din Tusi (1201—1274)', container: 'Internet Encyclopedia of Philosophy', url: 'https://iep.utm.edu/tusi/', accessed: A },
    { id: 'iranica-khamsa', kind: 'secondary', author: 'Domenico Parrello', title: 'Ḵamsa of Neẓāmi', container: 'Encyclopaedia Iranica', date: 'Originally published 1 January 2000; last updated 10 November 2010', url: 'https://iranicaonline.org/articles/kamsa-of-nezami', accessed: A },
  ],
  gaps: {
    az: 'Tusi və Nizaminin bu məktəblə əlaqəsi tətbiqin öz təsnifatıdır; mənbələr onların etik əsərlərini təsdiqləyir, lakin onları “fəzilət etikası” məktəbinə aid etmir.',
    en: 'Linking al-Tusi and Nizami with this school is the app’s own classification; the sources confirm their ethical works but do not assign them to “virtue ethics” as a school.',
  },
}
