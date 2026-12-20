import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'camus',
  intro: T(
    'Əlcəzairdən çıxmış fransız yazıçısı, jurnalist, dramaturq və esseist; 1957-ci ildə ədəbiyyat üzrə Nobel mükafatı alıb. *Sizif haqqında mif*də absurd və intihar sualını, *Üsyankar insan*da üsyanı və inqilabi zorakılığın təhlükəsini araşdırıb. Özünü filosof adlandırmaqdan çəkinib.',
    'A French writer from Algeria — journalist, playwright, novelist and essayist — who won the Nobel Prize in Literature in 1957. In *The Myth of Sisyphus* he explored the absurd and the question of suicide; in *The Rebel*, revolt and the danger of revolutionary violence. He called himself a philosopher only hesitantly.',
  ),
  tradition: T('Absurd fəlsəfəsi · siyasi esseistika', 'Philosophy of the absurd · political essays'),
  overview: [
    {
      type: 'p',
      text: T(
        'Alber Kamyu 1913–1960-cı illərdə yaşayıb; Əlcəzairdən çıxıb, valideynləri yarı-proletar idi. İşğal illərində Müqavimət hərəkatına qoşulub, azadlıqdan sonra *Combat* qəzetinin köşə yazarı və redaktoru olub. 1957-də Nobel mükafatı alıb və 1960-cı ilin yanvarında, 46 yaşında avtomobil qəzasında həlak olub.',
        'Albert Camus lived from 1913 to 1960; he came from Algeria, and his parents were “semi-proletarian”. He joined the Resistance during the occupation and after the liberation wrote for and edited the newspaper *Combat*. He won the Nobel Prize in 1957 and died in a car accident in January 1960, aged 46.',
      ),
      cite: ['sep', 'nobel'],
    },
    {
      type: 'p',
      text: T(
        'Absurd Kamyunun düşüncəsinin mərkəzidir: insan məna axtarır, dünya isə məna vermir. Onun cavabı ümid yox, aydın və ehtiraslı bağlılıqdır. Sartrla siyasi ayrılığı Soyuq müharibə dövründə antikommunist və kommunistyönlü sollar arasındakı bölgünü simvolizə edib.',
        'The absurd is at the centre of Camus’s thought: humans seek meaning, but the world offers none. His answer is not hope but lucid, passionate engagement. His political break with Sartre came to define the Cold War divide between anti-Communist and pro-Communist leftists.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1913', '1913'), what: T('Əlcəzairdə doğulur.', 'Born in Algeria.'), cite: ['nobel'] },
        { when: T('işğal illəri', 'the occupation'), what: T('Müqavimət hərəkatına qoşulur; sonra *Combat* qəzetində işləyir.', 'Joins the Resistance; later works on the newspaper *Combat*.'), cite: ['sep', 'nobel'] },
        { when: T('1942', '1942'), what: T('*Yad* və *Sizif haqqında mif* çıxır.', '*The Stranger* and *The Myth of Sisyphus* appear.'), cite: ['nobel'] },
        { when: T('1947', '1947'), what: T('*Taun* çıxır.', '*The Plague* appears.'), cite: ['nobel'] },
        { when: T('1951–1952', '1951–1952'), what: T('*Üsyankar insan*ın qəbulu ətrafında Sartrla açıq ayrılıq.', 'Public break with Sartre over the reception of *The Rebel*.'), cite: ['sartre'] },
        { when: T('1956', '1956'), what: T('*Süqut* çıxır.', '*The Fall* appears.'), cite: ['nobel'] },
        { when: T('1957', '1957'), what: T('Ədəbiyyat üzrə Nobel mükafatı.', 'Nobel Prize in Literature.'), cite: ['sep'] },
        { when: T('4 yanvar 1960', '4 January 1960'), what: T('Avtomobil qəzasında həlak olur.', 'Dies in a car accident.'), cite: ['nobel', 'sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Absurd', 'The absurd') },
    {
      type: 'p',
      text: T(
        'İnsan məna axtarır, dünya isə məna vermir. Kamyu bu gərginliyi insan varlığının mərkəzi faktı sayır.',
        'Humans seek meaning, but the world offers none. Camus treats this tension as the central fact of human existence.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('İntihar sualı və Sizif', 'The question of suicide and Sisyphus') },
    {
      type: 'p',
      text: T(
        '*Sizif haqqında mif* həyatın yaşamağa dəyib-dəyməməsini soruşur. Kamyunun cavabı axirət və ya ali məqsəd ümidi deyil, aydın və ehtiraslı bağlılıqdır. Sonsuz əməyini tam şüurla qarşılayan Sizif ləyaqət nümunəsinə çevrilir; esse onun “xoşbəxt” obrazı ilə bitir.',
        '*The Myth of Sisyphus* asks whether life is worth living. Camus’s answer is not hope in an afterlife or a higher cause but lucid, passionate engagement. Sisyphus, facing his endless labour in full awareness, becomes an image of dignity; the essay ends with him “happy”.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Üsyan', 'Revolt') },
    {
      type: 'p',
      text: T(
        '*Üsyankar insan*da sual intihardan qətlə keçir. Üsyan həmrəyliyin mənbəyidir, amma Kamyu inqilabi siyasətin, xüsusilə kommunizmin, tarix və ya ədalət naminə qətlə haqq qazandırmaq riskini daşıdığını iddia edir.',
        'In *The Rebel* the question shifts from suicide to murder. Revolt is a source of solidarity, but Camus argues that revolutionary politics, especially Communism, risks justifying murder in the name of history or justice.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'absurd',
      term: 'l’absurde',
      name: T('Absurd', 'The absurd'),
      short: T('Məna axtaran insanla susan dünya arasındakı gərginlik.', 'The tension between a meaning-seeking human and a silent world.'),
      detail: T(
        'Absurd nə insanda, nə də dünyadadır, onların qarşılaşmasındadır. Kamyu bu gərginliyi aradan qaldırmağa çalışmır; onunla aydın şəkildə yaşamağı təklif edir.',
        'The absurd lies neither in the human nor in the world but in their encounter. Camus does not try to dissolve this tension; he proposes living lucidly with it.',
      ),
      context: T('Bax: [[g:absurd|absurd]].', 'See [[g:absurd|the absurd]].'),
      example: T(
        'Hər gün eyni marşrutla işə gedərkən birdən “bütün bunlar nə üçündür?” sualının ortaya çıxması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Taking the same route to work every day and suddenly asking “what is all this for?” (This example was written for this page.)',
      ),
      role: T('Onun fəlsəfəsinin çıxış nöqtəsi.', 'The starting point of his philosophy.'),
      related: ['sisyphus', 'revolt'],
      cite: ['sep'],
    },
    {
      id: 'sisyphus',
      term: 'Sisyphe heureux',
      name: T('Xoşbəxt Sizif', 'Sisyphus happy'),
      short: T('Mənasız görünən əməyi şüurla qarşılamaq ləyaqətdir.', 'Meeting seemingly pointless labour with awareness is dignity.'),
      detail: T(
        'Sizif daşı dağa itələyir, daş yenidən aşağı yuvarlanır. Kamyu üçün onun böyüklüyü vəziyyətini tam dərk edib yenə də davam etməsindədir. Esse Sizifi “xoşbəxt” təsəvvür etməklə bitir.',
        'Sisyphus pushes the rock uphill and it rolls back down. For Camus his greatness lies in fully grasping his situation and carrying on. The essay ends by imagining Sisyphus “happy”.',
      ),
      context: T('*Sizif haqqında mif* (1942).', '*The Myth of Sisyphus* (1942).'),
      example: T(
        'Hər gün eyni xəstələrə qulluq edən tibb bacısının işinə ruh verməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'A nurse caring for the same patients every day and putting heart into the work. (This example was written for this page.)',
      ),
      role: T('Absurda cavabın obrazı.', 'The image of his answer to the absurd.'),
      related: ['absurd'],
      cite: ['sep'],
    },
    {
      id: 'revolt',
      term: 'la révolte',
      name: T('Üsyan və həmrəylik', 'Revolt and solidarity'),
      short: T('Üsyan insanları birləşdirir, amma qətlə haqq qazandırmamalıdır.', 'Revolt unites people — but must not justify murder.'),
      detail: T(
        'Üsyan insanları birləşdirən həmrəylik mənbəyidir. Amma Kamyu xəbərdarlıq edir: inqilabi siyasət tarix və ya ədalət naminə qətlə haqq qazandırmağa başlayanda üsyanın öz mənasına xəyanət edir.',
        'Revolt is a source of solidarity that unites people. But Camus warns that when revolutionary politics begins to justify murder in the name of history or justice, it betrays the meaning of revolt.',
      ),
      context: T('*Üsyankar insan*; Sartrla ayrılığın səbəbi.', '*The Rebel*; the cause of his break with Sartre.'),
      example: T(
        'Ədalətsizliyə qarşı birgə etiraz edənlərin zorakılığa keçməkdən imtina etməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'People protesting injustice together refusing to turn to violence. (This example was written for this page.)',
      ),
      role: T('Onun siyasi etikasının özəyi.', 'The core of his political ethics.'),
      related: ['absurd'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Yad', 'The Stranger'), original: 'L’Étranger', date: T('1942', '1942'), kind: 'written', subject: T('Roman', 'Novel'), about: T('Absurd mövzusunu işləyən roman.', 'A novel exploring the absurd.'), cite: ['nobel', 'sep'] },
    { title: T('Sizif haqqında mif', 'The Myth of Sisyphus'), original: 'Le Mythe de Sisyphe', date: T('1942', '1942'), kind: 'written', subject: T('Absurd, intihar', 'The absurd, suicide'), about: T('Həyatın yaşamağa dəyib-dəyməməsi sualı.', 'The question whether life is worth living.'), cite: ['nobel', 'sep'] },
    { title: T('Taun', 'The Plague'), original: 'La Peste', date: T('1947', '1947'), kind: 'written', subject: T('Roman', 'Novel'), about: T('SEP qeyd edir ki, sonralar COVID-19 pandemiyası ilə bağlı da oxunub.', 'The SEP notes it was later read in connection with the COVID-19 pandemic.'), cite: ['nobel', 'sep'] },
    { title: T('Üsyankar insan', 'The Rebel'), original: 'L’Homme révolté', kind: 'written', subject: T('Üsyan, inqilab, qətl', 'Revolt, revolution, murder'), about: T('İnqilabi zorakılığın tənqidi.', 'A critique of revolutionary violence.'), cite: ['sep'] },
    { title: T('Süqut', 'The Fall'), original: 'La Chute', date: T('1956', '1956'), kind: 'written', subject: T('Roman', 'Novel'), about: T('1956-da çıxan roman.', 'A novel published in 1956.'), cite: ['nobel'] },
  ],
  relations: [
    { kind: 'similar', person: 'sartre', why: T('Siyasətə görə ayrılıqları Soyuq müharibə dövründə sollar arasındakı bölgünü simvolizə edib.', 'Their political break came to define the Cold War divide among leftists.'), cite: ['sep'] },
    { kind: 'similar', person: 'nietzsche', why: T('Fikir oxşarlığı: ümidsiz dünyada həyatı təsdiq etmək.', 'A likeness: affirming life in a world without guarantees.') },
    { kind: 'similar', person: 'kierkegaard', why: T('Fikir fərqi: Kamyu absurdun qarşısında imana “sıçrayışı” qəbul etmir, aydınlıqda qalmağı seçir.', 'A contrast: facing the absurd, Camus refuses a turn to faith and chooses to stay lucid.') },
  ],
  critiques: [
    {
      title: T('Arqument, yoxsa metafora?', 'Argument or metaphor?'),
      objection: T('SEP qeyd edir ki, Kamyunun arqumentləri çox vaxt ardıcıl mühakimə yox, iddia və metaforadır; skeptisizmi normativ nəticələri ilə çətin uzlaşır.', 'The SEP notes that Camus’s arguments are often assertions and metaphors rather than sustained reasoning, and that his scepticism sits uneasily with his normative conclusions.'),
      cite: ['sep'],
    },
    {
      title: T('Kommunizm tənqidinin genişliyi', 'A sweeping critique of Communism'),
      objection: T('Onun kommunizm tənqidi həddən artıq ümumidir və *Üsyankar insan* müstəmləkəçiliyi və Holokostu əsasən nəzərdən qaçırır.', 'His criticism of Communism is sweeping, and *The Rebel* largely ignores colonialism and the Holocaust.'),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Ronald Aronson', title: 'Albert Camus', container: 'Stanford Encyclopedia of Philosophy', date: '2011, rev. 2021', url: 'https://plato.stanford.edu/entries/camus/', accessed: ACC },
    { id: 'nobel', kind: 'secondary', form: 'article', author: 'Nobel Foundation', title: 'Albert Camus — Biographical', container: 'NobelPrize.org', url: 'https://www.nobelprize.org/prizes/literature/1957/camus/biographical/', accessed: ACC },
    { id: 'sartre', kind: 'secondary', form: 'encyclopedia', author: 'Pierre-Jean Renaudie', title: 'Jean-Paul Sartre', container: 'Stanford Encyclopedia of Philosophy', date: '2022, rev. 2026', url: 'https://plato.stanford.edu/entries/sartre/', accessed: ACC },
  ],
}
