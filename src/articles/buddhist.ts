import type { SchoolArticle } from './types'

const A = '2026-11-01'

export const article: SchoolArticle = {
  id: 'buddhist',
  lead: {
    az: 'Qədim Hindistanda Qautama Buddanın təlimindən yaranmış, sonra çoxlu məktəblərə ayrılmış ənənə. Mərkəzində əziyyət, onun səbəbi, sona çatması və ona aparan yol haqqında Dörd nəcib həqiqət dayanır.',
    en: 'A tradition that grew from the teaching of Gautama the Buddha in ancient India and later divided into many schools. At its centre are the Four Noble Truths: suffering, its origin, its cessation and the path to it.',
  },
  tags: ['buddhism', 'anatta', 'zen'],
  sections: [
    {
      id: 'what',
      title: { az: 'Buddizm nədir?', en: 'What is Buddhism?' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'Buddizm həm dini, həm də fəlsəfi ənənədir. Bu səhifə onun fəlsəfi tərəfinə — insan, şəxsiyyət, səbəbiyyət və əxlaq haqqında iddialara — diqqət yetirir. Ən vacib qeyd əvvəldən: “Buddizm” vahid doktrina deyil; Teravada, Mahayana və Çan/Zen kimi xətlər, onların daxilində isə fərqli fəlsəfi məktəblər var.',
            en: 'Buddhism is both a religious and a philosophical tradition. This page focuses on its philosophical side — its claims about persons, self, causation and ethics. The most important caveat first: “Buddhism” is not one doctrine; there are lines such as Theravāda, Mahāyāna and Chan/Zen, and different philosophical schools within them.',
          },
          cite: ['sep'],
        },
      ],
    },
    {
      id: 'history',
      title: { az: 'Tarixi mənbələr və onların etibarlılığı', en: 'Historical sources and their reliability' },
      blocks: [
        {
          type: 'p',
          text: {
            az: 'SEP-ə görə Qautama 80 yaşına qədər yaşayıb. Onun tarixləri əvvəllər təxminən e.ə. 560–480 sayılırdı, indi isə bir çox alim ölümünü təxminən e.ə. 405-ə aid edir. O, indiki Hindistan–Nepal sərhədi bölgəsində varlı ailədə doğulub, ev həyatını tərk edib, aydınlanmadan sonra təxminən 45 il dərs deyib.',
            en: 'According to the SEP, Gautama lived to 80. His dates were once put at about 560–480 BCE, but many scholars now place his death around 405 BCE. He was born into a family of some wealth near today’s India–Nepal border, left household life, and taught for about 45 years after his enlightenment.',
          },
          cite: ['sep'],
        },
        {
          type: 'note',
          tone: 'caution',
          title: { az: 'Biz Budda haqqında nəyi bilirik?', en: 'What do we know about the Buddha?' },
          text: {
            az: 'Biliklərimiz onun ölümündən bir neçə əsr sonra, çox güman ki, danışdığı dildən fərqli dillərdə yazıya alınmış və bəzən bir-biri ilə uyğun gəlməyən mətnlərdən gəlir. Şifahi ötürmə nitqləri qoruya bilib, amma sonradan əlavə və ya çıxarışlar da mümkündür. Alimlər ilkin təlimin bərpa oluna bilib-bilməməsi barədə razılaşmır; SEP bu mövqelərdən birini seçmir və Buddanı sonrakı fəlsəfi ənənənin anladığı kimi şərh edir.',
            en: 'Our knowledge comes from texts written down several centuries after his death, probably in languages other than the one he spoke, which sometimes disagree. Oral transmission may have preserved his discourses, but later insertions or deletions are possible. Scholars disagree on whether the original teaching can be recovered; the SEP takes no side and reads the Buddha as the later philosophical tradition understood him.',
          },
          cite: ['sep'],
        },
      ],
    },
    {
      id: 'system',
      title: { az: 'Əsas təlim', en: 'The core teaching' },
      blocks: [
        { type: 'h3', id: 'truths', title: { az: 'Dörd nəcib həqiqət', en: 'The Four Noble Truths' } },
        {
          type: 'p',
          text: {
            az: 'Təlimin xülasəsi dörd həqiqətdir: əziyyət var; əziyyətin mənşəyi var; əziyyətin sona çatması mümkündür; və bu sona aparan yol var. Ənənə ilk nitq sayılan *Dhammaçakkappavattana Sutta*da bu yolu iki ifrat — hissi zövqə dalmaq və özünü işgəncəyə salmaq — arasında “orta yol” kimi, səkkiz hissəli yol kimi təqdim edir.',
            en: 'The teaching is summed up in four truths: there is suffering; suffering has an origin; there is a cessation of suffering; and there is a path to that cessation. The *Dhammacakkappavattana Sutta*, traditionally the first discourse, presents this path as a “middle way” between two extremes — indulgence in sensual pleasure and self-affliction — namely the eightfold path.',
          },
          cite: ['sep', 'sutta'],
        },
        { type: 'diagram', name: 'four-truths', caption: { az: 'Dörd həqiqət və səkkizqat yol; amil adları Thanissaro Bhikkhunun tərcüməsinə əsaslanır.', en: 'The four truths and the eightfold path; factor names follow Thanissaro Bhikkhu’s translation.' }, cite: ['sutta'] },
        { type: 'h3', id: 'not-self', title: { az: 'Mənsizlik və beş skandha', en: 'Non-self and the five skandhas' } },
        {
          type: 'p',
          text: {
            az: 'Şəxs beş psixofiziki ünsürdən (*skandha*) ibarətdir. *Anātman* (mənsizlik) təliminə görə “mən” və “mənim” təkəbbürü əziyyət doğurur. SEP iki arqumenti müzakirə edir: daimilikdən arqument (mən daimi olmalı idi, amma heç bir skandha daimi deyil) və nəzarətdən arqument. Alimlər Buddanın transsendent “mən”i də inkar edib-etmədiyi barədə fərqli fikirdədir.',
            en: 'A person consists of five psychophysical elements (*skandhas*). On the teaching of *anātman* (non-self), the conceit of “I” and “mine” causes suffering. The SEP discusses two arguments: from impermanence (a self would be permanent, but no skandha is) and from control. Scholars differ on whether the Buddha also denied a transcendent self.',
          },
          cite: ['sep'],
        },
        { type: 'h3', id: 'causation', title: { az: 'Səbəb zənciri, karma və yenidən doğulma', en: 'The causal chain, karma and rebirth' } },
        {
          type: 'p',
          text: {
            az: 'Mətnlərdə cəhalətdən başlayıb qocalıq, xəstəlik və ölümlə bitən on iki halqalı səbəb zənciri var (sonrakı ənənədə “asılı yaranma” adlanır); SEP qeyd edir ki, bu siyahı sonrakı kompilyasiyadır və daha qısa variantları da mövcuddur. Karma hərfən “hərəkət”dir: hərəkətlə onun agent üçün “meyvəsi” arasında səbəb əlaqəsi. Budda hərəkəti niyyətlə eyniləşdirirdi. SEP-ə görə o, karma və yenidən doğulmanı qəbul edirdi, və köçən “mən” olmadan yenidən doğulma məntiqən mümkündür.',
            en: 'The texts give a twelve-link causal chain beginning with ignorance and ending with old age, disease and death (later called dependent origination); the SEP notes that this list is a later compilation and that shorter versions exist. Karma literally means “action”: a causal link between an act and its “fruit” for the agent. The Buddha identified action with intention. On the SEP’s reading he accepted karma and rebirth, and rebirth without a transmigrating self is logically possible.',
          },
          cite: ['sep'],
        },
        { type: 'h3', id: 'silence', title: { az: 'Cavabsız suallar', en: 'The unanswered questions' } },
        {
          type: 'p',
          text: {
            az: 'Aydınlanmış insanın (*arhat*) ölümdən sonrakı vəziyyəti soruşulanda Budda dörd variantın — var, yoxdur, hər ikisi, heç biri — hamısını rədd edirdi. O, belə spekulyativ sualları əziyyətin sonuna aparmayan diqqət yayındırıcılar sayır və onları oxla yaralanmış, amma oxu kimin atdığını bilməyincə müalicəyə razı olmayan adamla müqayisə edirdi.',
            en: 'Asked about the state of an enlightened person (*arhat*) after death, the Buddha rejected all four options — exists, does not, both, neither. He called such speculative questions distractions that do not lead to the end of suffering, comparing the questioner to a man wounded by an arrow who refuses treatment until he learns who shot it.',
          },
          cite: ['sep'],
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
              term: 'duḥkha / dukkha',
              name: { az: 'Əziyyət (narahatlıq)', en: 'Suffering (unsatisfactoriness)' },
              definition: { az: 'Birinci həqiqətin mövzusu. Thanissaro Bhikkhu bu sözü “stress” kimi tərcümə edir; SEP birinci həqiqətin müxtəlif dərinlik səviyyələrində dərk olunduğunu qeyd edir.', en: 'The subject of the first truth. Thanissaro Bhikkhu translates it as “stress”; the SEP notes that the first truth is appreciated at different levels.' },
              plain: { az: 'Yalnız ağrı deyil — heç nəyin tam qane etməməsi, dəyişən şeylərə bağlanmanın gətirdiyi narahatlıq.', en: 'Not only pain — the sense that nothing fully satisfies, the unease of clinging to what changes.' },
              example: { az: 'Uzun gözlənilən telefonu almaq sevindirir, amma tezliklə yeni model və cızıq haqqında narahatlıq başlayır.', en: 'Getting the long-awaited phone is a joy, but soon come worries about the new model and scratches.' },
              role: { az: 'Bütün təlimin çıxış nöqtəsi.', en: 'The starting point of the whole teaching.' },
              cite: ['sutta', 'sep'],
            },
            {
              term: 'anātman / anattā',
              name: { az: 'Mənsizlik', en: 'Non-self' },
              definition: { az: 'Beş skandhadan heç biri daimi, müstəqil “mən” deyil.', en: 'None of the five skandhas is a permanent, independent self.' },
              plain: { az: '“Mən” sabit əşya yox, dəyişən proseslər axınıdır.', en: '“I” is not a fixed thing but a flow of changing processes.' },
              example: { az: 'On il əvvəlki “mən”inin bədəni, fikirləri, hissləri dəyişib — dəyişməyən nüvəni göstərmək çətindir.', en: 'Your body, thoughts and feelings of ten years ago have changed — it is hard to point to an unchanging core.' },
              role: { az: 'Yapışmanın kökünü — “mən” təkəbbürünü — hədəf alır.', en: 'Targets the root of clinging — the conceit of “I”.' },
              glossary: 'anatta',
              cite: ['sep'],
            },
            {
              term: 'karma',
              name: { az: 'Karma (əməl)', en: 'Karma (action)' },
              definition: { az: 'Niyyətli hərəkət ilə onun agent üçün xoş, ağrılı və ya neytral “meyvəsi” arasında səbəb əlaqəsi.', en: 'The causal link between intentional action and its pleasant, painful or neutral “fruit” for the agent.' },
              plain: { az: 'Niyyətlə etdiyin şey səni formalaşdırır.', en: 'What you do with intention shapes you.' },
              example: { az: 'Kinlə deyilən söz həm qarşı tərəfə, həm də danışanın öz zehninə iz qoyur.', en: 'Words spoken in spite leave a mark on the listener and on the speaker’s own mind.' },
              role: { az: 'İstək, nifrət və cəhalət — üç “ləkə” — karmik meyvə yaradır.', en: 'Desire, aversion and ignorance — the three defilements — produce karmic fruit.' },
              cite: ['sep'],
            },
            {
              term: 'nirvāṇa / bodhi',
              name: { az: 'Nirvana və aydınlanma', en: 'Nirvana and enlightenment' },
              definition: { az: 'Nirvana — əziyyətin sona çatması; *bodhi* (aydınlanma) — sonrakı əziyyətə son qoyan hal.', en: 'Nirvana — the cessation of suffering; *bodhi* (enlightenment) — the state that ends further suffering.' },
              plain: { az: 'Yapışmanın söndüyü, əziyyətin bitdiyi hal.', en: 'The state in which clinging is extinguished and suffering ends.' },
              example: { az: 'Budda sönmüş alovun “hara getdiyi” sualını yanlış fərziyyəyə əsaslanan sual sayırdı — bu, nirvana haqqında spekulyativ suallara yanaşmasını göstərir.', en: 'The Buddha treated the question of “where” an extinguished fire goes as resting on a false presupposition — showing his approach to speculative questions about nirvana.' },
              role: { az: 'Üçüncü həqiqətin məzmunu və yolun məqsədi.', en: 'The content of the third truth and the goal of the path.' },
              cite: ['sep'],
            },
          ],
        },
      ],
    },
    {
      id: 'traditions',
      title: { az: 'Ənənələrin müxtəlifliyi', en: 'The diversity of traditions' },
      blocks: [
        {
          type: 'list',
          items: [
            { az: '*Teravada* aydınlanmaya həm meditasiya, həm də təhlil vasitəsilə yanaşır; SEP-ə görə bəziləri üçün təhlilin özü kifayət edə bilər.', en: '*Theravāda* uses both meditation and analysis; according to the SEP, analysis alone may suffice for some.' },
            { az: '*Çan* (yapon dilində Zen) aydınlanmaya yalnız meditasiya ilə çatmağın mümkün olduğunu deyir.', en: '*Chan* (Japanese Zen) holds that enlightenment can be reached through meditation alone.' },
            { az: '*Pudqalavadinlər* şəxsin ünsürlərlə nə eyni, nə də fərqli olaraq son həqiqətdə mövcud olduğunu iddia edirdilər; Buddist filosofların çoxu bunu rədd etdi.', en: 'The *Pudgalavādins* held that the person exists ultimately, neither identical with nor distinct from the elements; most Buddhist philosophers rejected this.' },
            { az: 'Sonrakı mütəfəkkirlər *iki həqiqət* — şərti və son həqiqət — fərqini inkişaf etdirdilər: araba kimi şərti həqiqi şeylər son həqiqətdə real hissələrdən qurulmuş konseptual uydurmalardır.', en: 'Later thinkers developed the *two truths* — conventional and ultimate: conventionally real things such as a chariot are conceptual fictions built from ultimately real parts.' },
          ],
          cite: ['sep'],
        },
        {
          type: 'note',
          tone: 'caution',
          title: { az: 'Bu səhifənin həddi', en: 'The limits of this page' },
          text: {
            az: 'Abhidharma, Madhyamaka (Naqarcuna) və Yoqaçara kimi böyük fəlsəfi məktəblər burada ayrıca izah olunmur: istifadə etdiyimiz SEP məqaləsi onları yalnız əlaqəli mövzular kimi göstərir.',
            en: 'Major philosophical schools such as Abhidharma, Madhyamaka (Nāgārjuna) and Yogācāra are not explained separately here: the SEP entry used lists them only as related topics.',
          },
          cite: ['sep'],
        },
      ],
    },
    {
      id: 'example',
      title: { az: 'Gündəlik həyatdan nümunə', en: 'An everyday example' },
      blocks: [
        {
          type: 'example',
          title: { az: 'Tənqid edilən layihə', en: 'A project criticised' },
          text: {
            az: 'Kamran aylarla hazırladığı layihənin tənqid olunduğunu eşidir və günlərlə özünü pis hiss edir. Buddist təhlil soruşur: əziyyətin mənbəyi tənqidin özüdürmü, yoxsa “bu mənim layihəmdir, deməli tənqid mənə qarşıdır” bağlılığı? Bu, tənqidi görməzdən gəlmək demək deyil; onu “mən” və “mənim” təkəbbüründən ayırıb faydalı hissəsini görmək deməkdir. (Bu, ənənənin özünün daha geniş meditativ və əxlaqi yolunun yalnız bir kiçik nümunəsidir.)',
            en: 'Kamran hears months of work on his project criticised and feels bad for days. A Buddhist analysis asks: is the source of suffering the criticism itself, or the clinging “this is my project, so the criticism is against me”? This does not mean ignoring criticism; it means separating it from the conceit of “I” and “mine” to see what is useful in it. (This is only a small illustration of the tradition’s much wider meditative and ethical path.)',
          },
        },
      ],
    },
    {
      id: 'people',
      title: { az: 'Əsas şəxsiyyət', en: 'Key figure' },
      blocks: [
        {
          type: 'people',
          items: [
            { id: 'buddha', note: { az: 'Siddhartha Qautama. Tarixləri mübahisəlidir (yuxarıya bax). Dörd həqiqət, mənsizlik, orta yol; spekulyativ metafizik suallara cavab verməkdən imtina.', en: 'Siddhārtha Gautama. His dates are disputed (see above). The four truths, non-self, the middle way; declined to answer speculative metaphysical questions.' }, cite: ['sep'] },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: { az: 'Mübahisələr', en: 'Debates' },
      blocks: [
        {
          type: 'debate',
          items: [
            {
              title: { az: '“Mən” yoxdursa, kim yenidən doğulur?', en: 'If there is no self, who is reborn?' },
              objection: { az: 'Yenidən doğulma bir “şəxsin” davam etməsini tələb edir kimi görünür; mənsizlik təlimi ilə necə uzlaşır?', en: 'Rebirth seems to require a person who continues; how does that fit with non-self?' },
              reply: { az: 'SEP-in arqumentinə görə köçən “mən” olmadan da yenidən doğulma məntiqən mümkündür: səbəb-nəticə zənciri ilə bağlı proseslər axını kifayət edir.', en: 'On the SEP’s argument, rebirth without a transmigrating self is logically possible: a causally connected stream of processes suffices.' },
              cite: ['sep'],
            },
            {
              title: { az: 'Şəxs son həqiqətdə mövcuddurmu?', en: 'Does the person exist ultimately?' },
              objection: { az: 'Pudqalavadinlər şəxsin xüsusi statusda mövcud olduğunu müdafiə edirdilər.', en: 'The Pudgalavādins argued that the person exists with a special status.' },
              reply: { az: 'Buddist filosofların əksəriyyəti bunu rədd etdi və şəxsi şərti həqiqət kimi izah etdi.', en: 'Most Buddhist philosophers rejected this and explained the person as a conventional truth.' },
              cite: ['sep'],
            },
            {
              title: { az: 'Tarixi Budda bərpa oluna bilərmi?', en: 'Can the historical Buddha be recovered?' },
              objection: { az: 'Mətnlər gec yazılıb və bir-biri ilə ziddiyyət təşkil edir.', en: 'The texts are late and disagree with one another.' },
              reply: { az: 'Alimlər bu barədə razılaşmır; ehtiyatlı yanaşma Buddanı sonrakı ənənənin anladığı kimi təqdim etməkdir.', en: 'Scholars disagree; a cautious approach presents the Buddha as the later tradition understood him.' },
              cite: ['sep'],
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
            az: 'Buddizm fəlsəfəsi əziyyətin diaqnozu kimi başlayır: əziyyət var, səbəbi var və o, aradan qaldırıla bilər. Mənsizlik, səbəbiyyət və karma haqqında təlimlər bu praktik məqsədə xidmət edir. Ənənənin sonrakı tarixi isə göstərir ki, eyni çıxış nöqtəsindən çox fərqli fəlsəfi sistemlər yarana bilər.',
            en: 'Buddhist philosophy begins as a diagnosis of suffering: there is suffering, it has a cause, and it can end. The teachings on non-self, causation and karma serve that practical aim. The tradition’s later history shows how very different philosophical systems can grow from the same starting point.',
          },
        },
        { type: 'p', text: { az: '*Düşünmək üçün sual:* “Mən” yoxdursa, mənəvi məsuliyyət kimin üzərinə düşür?', en: '*A question to think about:* If there is no self, who bears moral responsibility?' } },
      ],
    },
  ],
  sources: [
    { id: 'sutta', kind: 'primary', author: 'Thanissaro Bhikkhu (tr.)', title: 'Dhammacakkappavattana Sutta: Setting the Wheel of Dhamma in Motion (SN 56.11)', container: 'Access to Insight', date: '© 1993; revised 30 November 2013', url: 'https://www.accesstoinsight.org/tipitaka/sn/sn56/sn56.011.than.html', accessed: A },
    { id: 'sep', kind: 'secondary', author: 'Mark Siderits', title: 'Buddha', container: 'Stanford Encyclopedia of Philosophy', date: 'First published 17 February 2011; substantive revision 6 March 2023', url: 'https://plato.stanford.edu/entries/buddha/', accessed: A },
  ],
  gaps: {
    az: 'Bu məqalə əsasən bir ikinci dərəcəli mənbəyə (SEP “Buddha”) və bir ilkin mətnə əsaslanır. Abhidharma, Madhyamaka, Yoqaçara və Buddist etikası üzrə ayrıca SEP məqalələri bu versiyada işlənməyib — sonrakı genişləndirmə üçün qeyd olunub.',
    en: 'This article rests mainly on one secondary source (SEP “Buddha”) and one primary text. Separate SEP entries on Abhidharma, Madhyamaka, Yogācāra and Buddhist ethics were not used in this version — noted for a later expansion.',
  },
}
