import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'singer',
  intro: T(
    'Avstraliyalı etika və siyasət filosofu, bioetika üzrə işləri və müasir heyvan hüquqları hərəkatının intellektual banilərindən biri kimi tanınır. *Heyvanların azadlığı* (1975) və “Aclıq, rifah və əxlaq” (1972) əsərləri tətbiqi etikada geniş müzakirələrə səbəb olub.',
    'An Australian ethical and political philosopher, known for his work in bioethics and as one of the intellectual founders of the modern animal rights movement. *Animal Liberation* (1975) and “Famine, Affluence, and Morality” (1972) sparked wide debate in applied ethics.',
  ),
  tradition: T('Utilitarizm · tətbiqi etika · bioetika', 'Utilitarianism · applied ethics · bioethics'),
  overview: [
    {
      type: 'p',
      text: T(
        'Piter Singer 6 iyul 1946-da Avstraliyada, Melburnda doğulub. Melburn universitetində fəlsəfə və tarix üzrə bakalavr (1967), fəlsəfə üzrə magistr (1969), Oksfordda B.Phil. (1971) dərəcəsi alıb. Oksfordda və Nyu-York universitetində (1973–74) dərs deyərkən *Heyvanların azadlığı*nı yazıb; 1977-dən Monaş universitetinin professoru, 1999-dan Prinstonda bioetika professorudur.',
        'Peter Singer was born on 6 July 1946 in Melbourne, Australia. He took a BA in philosophy and history (1967) and an MA in philosophy (1969) at the University of Melbourne and a B.Phil. at Oxford (1971). While at Oxford and as a visiting professor at New York University (1973–74) he wrote *Animal Liberation*; from 1977 he was professor at Monash University and from 1999 professor of bioethics at Princeton.',
      ),
      cite: ['brit'],
    },
    {
      type: 'p',
      text: T(
        'Onun tətbiqi etikası utilitarizmə söykənir: hərəkətlər xoşbəxtliyi nə qədər artırdığına və əzabı nə qədər azaltdığına görə qiymətləndirilir. Həzz və əzab hiss edə bilən bütün varlıqların maraqları əxlaqi nəzərə alınmalıdır.',
        'His applied ethics rests on utilitarianism: actions are judged by how much they promote happiness or prevent pain. The interests of all beings capable of enjoyment or suffering deserve moral consideration.',
      ),
      cite: ['brit'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('6 iyul 1946', '6 July 1946'), what: T('Melburnda doğulur.', 'Born in Melbourne.'), cite: ['brit'] },
        { when: T('1967 · 1969', '1967 · 1969'), what: T('Melburn universitetində BA və MA.', 'BA and MA at the University of Melbourne.'), cite: ['brit'] },
        { when: T('1971–1973', '1971–1973'), what: T('Oksfordda B.Phil.; Universitet Kollecində Radkliff müəllimi.', 'B.Phil. at Oxford; Radcliffe Lecturer at University College.'), cite: ['brit'] },
        { when: T('1972', '1972'), what: T('“Aclıq, rifah və əxlaq” məqaləsi.', 'The article “Famine, Affluence, and Morality”.'), cite: ['brit'] },
        { when: T('1975', '1975'), what: T('*Heyvanların azadlığı* çıxır.', '*Animal Liberation* appears.'), cite: ['brit'] },
        { when: T('1977', '1977'), what: T('Monaş universitetində fəlsəfə professoru; 1983-də İnsan Bioetikası Mərkəzinin direktoru.', 'Professor of philosophy at Monash University; director of its Centre for Human Bioethics from 1983.'), cite: ['brit'] },
        { when: T('1979', '1979'), what: T('*Praktik etika* çıxır.', '*Practical Ethics* appears.'), cite: ['brit'] },
        { when: T('1999', '1999'), what: T('Prinstonda bioetika professoru təyin olunur; əlil hüquqları fəalları etiraz edir.', 'Appointed professor of bioethics at Princeton; disability rights activists protest.'), cite: ['brit'] },
        { when: T('2009', '2009'), what: T('*Xilas edə biləcəyin həyat* çıxır.', '*The Life You Can Save* appears.'), cite: ['brit'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Növçülük', 'Speciesism') },
    {
      type: 'p',
      text: T(
        'Həzz və əzab hiss edə bilən bütün varlıqların əxlaqi nəzərə alınmalı maraqları var. Növ mənsubiyyətini əxlaqi baxımdan həlledici saymaq irqçilik və ya cinsiyyətçiliyə bənzər qərəzdir.',
        'All beings capable of enjoyment or suffering have interests that deserve moral consideration. Treating species membership as morally decisive is a prejudice comparable to racism or sexism.',
      ),
      cite: ['brit'],
    },
    { type: 'h', title: T('Yoxsullara yardım borcu', 'The duty to aid the poor') },
    {
      type: 'p',
      text: T(
        '“Aclıq, rifah və əxlaq”da Singer fiziki məsafənin başqalarına qarşı əxlaqi öhdəliklərimizi dəyişmədiyini iddia edir. Nəticəsi budur ki, varlı cəmiyyətlərdəki insanların çoxu aclığa qarşı yardım etməlidir; bu, borcla xeyriyyəçilik arasındakı sərhədi silir.',
        'In “Famine, Affluence, and Morality” Singer argues that physical distance does not change our moral obligations to others. He concludes that most people in affluent societies should give to famine relief, blurring the line between duty and charity.',
      ),
      cite: ['brit'],
    },
    { type: 'h', title: T('Bioetika', 'Bioethics') },
    {
      type: 'p',
      text: T(
        'Singer bəzi hallarda ağır əlil körpələrin aktiv evtanaziyasını müdafiə edib, kök hüceyrə tədqiqatları kimi mövzuları da araşdırıb. Bu görüşlər onun ən çox etiraz doğuran fikirləridir.',
        'Singer has defended active euthanasia of severely disabled infants in some circumstances and has explored topics such as stem cell research. These are his most contested views.',
      ),
      cite: ['brit'],
    },
  ],
  ideas: [
    {
      id: 'speciesism',
      term: 'speciesism',
      name: T('Növçülük', 'Speciesism'),
      short: T('Yalnız növə görə ayrı-seçkilik irqçilik kimi qərəzdir.', 'Discrimination by species alone is a prejudice like racism.'),
      detail: T(
        'Əxlaqi əhəmiyyətin meyarı əzab və həzz hiss etmə qabiliyyətidir. Bu qabiliyyəti olan hər varlığın maraqları nəzərə alınmalıdır; növə görə sərhəd çəkmək əsassız qərəzdir.',
        'The criterion of moral consideration is the capacity for suffering and enjoyment. Every being with this capacity has interests to be considered; drawing the line by species is an unjustified prejudice.',
      ),
      context: T('*Heyvanların azadlığı* (1975).', '*Animal Liberation* (1975).'),
      example: T(
        'Ağrı hiss edən heyvanı yalnız “insan deyil” deyə nəzərə almamaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Ignoring an animal’s pain simply because “it is not human”. (This example was written for this page.)',
      ),
      role: T('Müasir heyvan hüquqları hərəkatının intellektual əsası.', 'An intellectual basis of the modern animal rights movement.'),
      related: ['aid', 'g:utilitarianism'],
      cite: ['brit'],
    },
    {
      id: 'aid',
      term: 'famine, affluence, and morality',
      name: T('Uzaqdakılara kömək borcu', 'The duty to help the distant'),
      short: T('Məsafə əxlaqi öhdəliyi azaltmır.', 'Distance does not reduce moral obligation.'),
      detail: T(
        'Uzaqda aclıq çəkən insanlara kömək etmək xeyriyyə yox, borcdur. Varlı cəmiyyətlərin insanlarının çoxu aclığa qarşı yardıma pul verməlidir.',
        'Helping people starving far away is not charity but duty. Most people in affluent societies should give to famine relief.',
      ),
      context: T('“Aclıq, rifah və əxlaq” (1972); sonra *Xilas edə biləcəyin həyat* (2009).', '“Famine, Affluence, and Morality” (1972); later *The Life You Can Save* (2009).'),
      example: T(
        'Yeni telefon əvəzinə həmin pulu başqa ölkədə uşaqların peyvəndinə vermək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Giving the money for a new phone to vaccinate children in another country instead. (This example was written for this page.)',
      ),
      role: T('Qlobal etikada ən çox müzakirə olunan arqumentlərdən biri.', 'One of the most discussed arguments in global ethics.'),
      related: ['speciesism', 'g:dana'],
      cite: ['brit'],
    },
    {
      id: 'utility',
      term: 'utilitarianism',
      name: T('Tətbiqi utilitarizm', 'Applied utilitarianism'),
      short: T('Hərəkət xoşbəxtliyi artırıb, əzabı azaltdığı qədər doğrudur.', 'An act is right insofar as it promotes happiness and prevents pain.'),
      detail: T(
        'Singerin tətbiqi etikası utilitarizmə söykənir: hərəkətlər nə qədər xoşbəxtlik yaratdığına və nə qədər əzabı önlədiyinə görə qiymətləndirilir. Bu prinsipi heyvanlara, qlobal yoxsulluğa və tibbi qərarlara tətbiq edir.',
        'Singer’s applied ethics rests on utilitarianism: actions are judged by how much happiness they promote and pain they prevent. He applies this principle to animals, global poverty and medical decisions.',
      ),
      context: T('*Praktik etika* (1979; 3-cü nəşr 2011).', '*Practical Ethics* (1979; 3rd ed. 2011).'),
      example: T(
        'Xəstəxana büdcəsini ən çox həyat ilini xilas edəcək müalicələrə yönəltmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Directing a hospital budget to treatments that save the most years of life. (This example was written for this page.)',
      ),
      role: T('Onun bütün işinin nəzəri əsası.', 'The theoretical basis of all his work.'),
      related: ['speciesism', 'aid'],
      cite: ['brit'],
    },
  ],
  works: [
    { title: T('Aclıq, rifah və əxlaq', 'Famine, Affluence, and Morality'), date: T('1972', '1972'), kind: 'written', subject: T('Qlobal yoxsulluq', 'Global poverty'), about: T('Məsafənin əxlaqi öhdəliyi dəyişmədiyini iddia edən məqalə.', 'An article arguing that distance does not change moral obligation.'), cite: ['brit'] },
    { title: T('Heyvanların azadlığı', 'Animal Liberation'), date: T('1975', '1975'), kind: 'written', subject: T('Heyvan etikası', 'Animal ethics'), about: T('Onun ən məşhur və ən təsirli əsəri.', 'His best-known and most influential work.'), cite: ['brit'] },
    { title: T('Praktik etika', 'Practical Ethics'), date: T('1979; 3-cü nəşr 2011', '1979; 3rd ed. 2011'), kind: 'written', subject: T('Tətbiqi etika', 'Applied ethics'), about: T('Utilitarist tətbiqi etikanın sistemli təqdimatı.', 'A systematic presentation of utilitarian applied ethics.'), cite: ['brit'] },
    { title: T('Həyat və ölümü yenidən düşünmək', 'Rethinking Life and Death'), date: T('1994', '1994'), kind: 'written', subject: T('Bioetika', 'Bioethics'), about: T('Ənənəvi həyat etikasının tənqidi.', 'A critique of traditional ethics of life.'), cite: ['brit'] },
    { title: T('Necə yaşamalıyıq?', 'How Are We to Live?'), date: T('1995', '1995'), kind: 'written', subject: T('Etika', 'Ethics'), about: T('Etika haqqında kitab.', 'A book on ethics.'), cite: ['brit'] },
    { title: T('Bir dünya', 'One World'), date: T('2002', '2002'), kind: 'written', subject: T('Qloballaşma etikası', 'The ethics of globalisation'), about: T('Qloballaşmanın etik məsələləri.', 'Ethical questions of globalisation.'), cite: ['brit'] },
    { title: T('Xilas edə biləcəyin həyat', 'The Life You Can Save'), date: T('2009', '2009'), kind: 'written', subject: T('Qlobal yoxsulluq', 'Global poverty'), about: T('Qlobal yoxsulluğa qarşı yardım mövzusunda kitab.', 'A book on giving to fight global poverty.'), cite: ['brit'] },
  ],
  relations: [
    { kind: 'predecessor', person: 'bentham', why: T('Bentam heyvanlara münasibətdə ağıl və ya nitqin deyil, əzab çəkmə qabiliyyətinin vacib olduğunu iddia edib — Singer bu xətti davam etdirir.', 'Bentham argued that the capacity to suffer, not reason or speech, matters for animals — Singer continues this line.'), cite: ['bent', 'brit'] },
    { kind: 'similar', person: 'mill', why: T('Fikir oxşarlığı: utilitarizm və bərabər nəzərə alma.', 'A likeness: utilitarianism and equal consideration.') },
    { kind: 'similar', person: 'buddha', why: T('Fikir oxşarlığı: bütün canlıların əzabına diqqət.', 'A likeness: concern for the suffering of all sentient beings.') },
  ],
  critiques: [
    {
      title: T('Əlil körpələr və evtanaziya', 'Disabled infants and euthanasia'),
      objection: T(
        'Singerin bəzi hallarda ağır əlil körpələrin aktiv evtanaziyasını müdafiə etməsi kəskin etiraz doğurub; 1999-da Prinstona təyinatı əlil hüquqları fəallarının etirazları ilə qarşılanıb.',
        'Singer’s defence of active euthanasia of severely disabled infants in some circumstances has drawn sharp protest; his 1999 Princeton appointment was met by protests from disability rights activists.',
      ),
      cite: ['brit'],
    },
    {
      title: T('Borc və xeyriyyəçilik', 'Duty and charity'),
      objection: T(
        'Singerin arqumenti borcla xeyriyyəçilik arasındakı sərhədi silir. Bu, sual doğurur: əgər belədirsə, varlı cəmiyyətlərdə yaşayanların çoxu daim borcunu yerinə yetirməmiş sayılmırmı?',
        'Singer’s argument blurs the line between duty and charity. This raises a question: if so, are most people in affluent societies not constantly failing their duty?',
      ),
      cite: ['brit'],
    },
    {
      title: T('Toplama problemi', 'The problem of aggregation'),
      objection: T(
        'Utilitarizmə qarşı ümumi etiraz Singerə də aiddir: Qrin, Rouls və Nozik ümumi faydanın toplanması ideyasına etiraz ediblər — cəm böyüdükcə fərdlərin itkiləri görünməz qala bilər.',
        'A general objection to utilitarianism applies to Singer as well: Green, Rawls and Nozick challenged the aggregation of total utility — as the sum grows, individual losses can go unseen.',
      ),
      cite: ['bent'],
    },
  ],
  sources: [
    { id: 'brit', kind: 'secondary', form: 'encyclopedia', author: 'Encyclopaedia Britannica', title: 'Peter Singer', container: 'Encyclopaedia Britannica', url: 'https://www.britannica.com/print/article/1053194', accessed: ACC },
    { id: 'bent', kind: 'secondary', form: 'encyclopedia', author: 'James E. Crimmins', title: 'Jeremy Bentham', container: 'Stanford Encyclopedia of Philosophy', date: '2015, rev. 2026', url: 'https://plato.stanford.edu/entries/bentham/', accessed: ACC },
  ],
}
