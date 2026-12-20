import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'spinoza',
  intro: T(
    'Amsterdamda doğulmuş Hollandiya filosofu. *Etika*da yalnız bir substansiyanın — “Tanrı, yaxud Təbiət”in — olduğunu, hər şeyin zərurətlə ondan çıxdığını və azadlığın adekvat dərketmə ilə qazanıldığını göstərib; düşüncə azadlığının erkən müdafiəçilərindəndir.',
    'A Dutch philosopher born in Amsterdam. In the *Ethics* he argued that there is only one substance — “God, or Nature” — that everything follows necessarily from it, and that freedom is won through adequate understanding; he was an early defender of freedom of thought.',
  ),
  tradition: T('Erkən Yeni dövr · rasionalizm', 'Early modern philosophy · rationalism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Bento (Barux, Benediktus) Spinoza 1632-ci ildə Amsterdamda orta gəlirli portuqal-yəhudi ailəsində doğulub. Təxminən on yeddi yaşında təhsili buraxıb ailənin idxal işinə kömək edib. 27 iyul 1656-da Amsterdam sefard icması ona qarşı heç vaxt ləğv olunmayan herem (qadağa) elan edib.',
        'Bento (Baruch, Benedictus) Spinoza was born in 1632 in Amsterdam into a Portuguese-Jewish family of moderate means. At about seventeen he left formal studies to help run the family’s import business. On 27 July 1656 Amsterdam’s Sephardic community issued a herem (ban) against him that was never rescinded.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun fəlsəfəsində Tanrı ilə Təbiət eynidir; fərdi şeylər onun atributlarının modusalarıdır. Hər şey Tanrının təbiətindən zərurətlə çıxır, ona görə də möcüzələr, son məqsədlər və təsadüf yoxdur. Ən yüksək xoşbəxtlik Tanrıya intellektual məhəbbətdir.',
        'In his philosophy God and Nature are identical; particular things are modes of God’s attributes. Everything follows necessarily from God’s nature, so there are no miracles, no final causes and no contingency. The highest happiness is the intellectual love of God.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1632', '1632'), what: T('Amsterdamda doğulur.', 'Born in Amsterdam.'), cite: ['sep'] },
        { when: T('təx. 17 yaşında', 'about seventeen'), what: T('Təhsili buraxıb ailənin ticarətinə qoşulur.', 'Leaves formal studies to join the family business.'), cite: ['sep'] },
        { when: T('27 iyul 1656', '27 July 1656'), what: T('Sefard icması ona herem elan edir.', 'The Sephardic community issues a herem against him.'), cite: ['sep'] },
        { when: T('1661-ə qədər', 'by 1661'), what: T('Leyden yaxınlığında Reynsburqda yaşayır; sonra Haaqa yaxınlığındakı Forburqa köçür.', 'Lives in Rijnsburg near Leiden; later moves to Voorburg outside The Hague.'), cite: ['sep'] },
        { when: T('1663', '1663'), what: T('Dekartın *Fəlsəfənin prinsipləri*nin tənqidi şərhini nəşr edir — sağlığında öz adı ilə çıxan yeganə əsəri.', 'Publishes his critical exposition of Descartes’s *Principles of Philosophy* — his only work published under his own name in his lifetime.'), cite: ['sep'] },
        { when: T('1670', '1670'), what: T('*İlahiyyat-siyasət traktatı*nı anonim nəşr edir.', 'Publishes the *Theological-Political Treatise* anonymously.'), cite: ['sep'] },
        { when: T('1677', '1677'), what: T('Haaqada, *Siyasi traktat* üzərində işləyərkən vəfat edir; dostları *Etika* da daxil olmaqla əsərlərini nəşr edir.', 'Dies in The Hague while working on the *Political Treatise*; friends publish his writings, including the *Ethics*.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Tanrı, yaxud Təbiət', 'God, or Nature') },
    {
      type: 'p',
      text: T(
        'Yalnız bir substansiya var — Tanrı, o da Təbiətlə eynidir. Tanrının sonsuz atributu var, insanlar onlardan ikisini — düşüncə və genişliyi — tanıyır. Fərdi şeylər bu atributların modusalarıdır.',
        'There is only one substance — God, identical with Nature. God has infinitely many attributes, of which humans know two — thought and extension. Particular things are modes of these attributes.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Ruh və bədən', 'Mind and body') },
    {
      type: 'p',
      text: T(
        'Cisimlərin və ideyaların sırası paraleldir; ruhla bədən arasında səbəb təsiri yoxdur. Bu, Dekartın qarşılıqlı təsir probleminə fərqli cavabdır.',
        'The order of bodies and the order of ideas run in parallel; there is no causal interaction between mind and body. It is a different answer to Descartes’s interaction problem.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Ehtiraslar və azadlıq', 'Passions and freedom') },
    {
      type: 'p',
      text: T(
        'Ehtiraslar əsasən xarici şeylərin səbəb olduğu, fəaliyyət gücümüzdəki dəyişmələrdir. Azadlıq iradənin səbəbsiz seçimi deyil, adekvat dərketmədir: nəyin niyə baş verdiyini anladıqca ehtirasların hakimiyyətindən azad oluruq.',
        'Passions are changes in our power of acting caused largely by external things. Freedom is not uncaused choice but adequate understanding: as we grasp why things happen, we are freed from the rule of the passions.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Müqəddəs mətn və siyasət', 'Scripture and politics') },
    {
      type: 'p',
      text: T(
        'Müqəddəs mətnin əsas mesajı sadə əxlaqi mesajdır: Tanrını və qonşunu sev. Spinoza fəlsəfə etmək azadlığını müdafiə edir və demokratiyaya meyilli siyasi nəzəriyyə qurur.',
        'Scripture’s core message is a simple moral one: love God and your neighbour. Spinoza defends the freedom to philosophise and builds a democratic-leaning political theory.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'deus-sive-natura',
      term: 'Deus sive Natura',
      name: T('Tanrı, yaxud Təbiət', 'God, or Nature'),
      short: T('Yalnız bir substansiya var və o, həm Tanrı, həm Təbiətdir.', 'There is one substance, and it is both God and Nature.'),
      detail: T(
        'Spinozanın Tanrısı dünyadan kənarda duran şəxs deyil; dünya Tanrının özündədir. Tənqidçilər onu uzun müddət ateist və ya [[g:pantheism|panteist]] adlandırıblar; SEP-ə görə əsas sual Tanrıya, yaxud Təbiətə qarşı hansı münasibəti saxlamaq lazım olduğudur.',
        'Spinoza’s God is not a person standing outside the world; the world is in God. Critics long called him an atheist or a [[g:pantheism|pantheist]]; according to the SEP, the key question is what attitude one should take toward God or Nature.',
      ),
      context: T('*Etika*nın birinci hissəsinin mövzusu.', 'The subject of the first part of the *Ethics*.'),
      example: T(
        'Okeanın dalğaları okeandan ayrı şeylər deyil, onun formalarıdır. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The waves of the ocean are not things apart from it but forms it takes. (This example was written for this page.)',
      ),
      role: T('Onun bütün sisteminin təməli.', 'The foundation of his whole system.'),
      related: ['necessity', 'g:pantheism'],
      cite: ['sep'],
    },
    {
      id: 'necessity',
      term: 'necessitas',
      name: T('Hər şey zərurətlə baş verir', 'Everything happens by necessity'),
      short: T('Təsadüf, möcüzə və son məqsəd yoxdur.', 'There is no chance, no miracle, no final cause.'),
      detail: T(
        'Hər şey Tanrının təbiətindən zərurətlə çıxır. Ona görə dünyada məqsəd axtarmaq (“yağış bitkilər üçün yağır”) xəyaldır, möcüzə də mümkün deyil.',
        'Everything follows necessarily from God’s nature. So looking for purposes in the world (“rain falls for the plants”) is an illusion, and miracles are impossible.',
      ),
      context: T('[[g:determinism|Determinizmin]] ən radikal formalarından biri.', 'One of the most radical forms of [[g:determinism|determinism]].'),
      example: T(
        'Üçbucağın bucaqlarının cəmi onun təbiətindən çıxır — seçim deyil. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The sum of a triangle’s angles follows from its nature — it is not a choice. (This example was written for this page.)',
      ),
      role: T('Onun metafizikası ilə etikasını birləşdirir.', 'Links his metaphysics and his ethics.'),
      related: ['deus-sive-natura', 'freedom'],
      cite: ['sep'],
    },
    {
      id: 'freedom',
      term: 'libertas',
      name: T('Azadlıq — anlamaqdır', 'Freedom as understanding'),
      short: T('Ehtiraslardan azadlıq onların səbəblərini anlamaqla gəlir.', 'Freedom from the passions comes from understanding their causes.'),
      detail: T(
        'Xarici şeylər bizi ehtiraslarla sarsıdır. Onları adekvat dərk etdikcə daha az passiv, daha çox fəal oluruq; bu, Spinozanın azadlıq anlayışıdır.',
        'External things shake us with passions. As we understand them adequately we become less passive and more active; that is Spinoza’s idea of freedom.',
      ),
      context: T('*Etika*nın son hissələrində işlənib.', 'Worked out in the later parts of the *Ethics*.'),
      example: T(
        'Qəzəbinin yorğunluqdan gəldiyini anlayan adamın daha sakit danışması. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Someone who realises their anger comes from tiredness speaking more calmly. (This example was written for this page.)',
      ),
      role: T('Onun etikasının məqsədi.', 'The goal of his ethics.'),
      related: ['love', 'g:compatibilism'],
      cite: ['sep'],
    },
    {
      id: 'love',
      term: 'amor Dei intellectualis',
      name: T('Tanrıya intellektual məhəbbət', 'The intellectual love of God'),
      short: T('Ən yüksək xoşbəxtlik mükafat ümidi və cəza qorxusundan asılı deyil.', 'The highest happiness depends on no hope of reward or fear of punishment.'),
      detail: T(
        'Təbiəti, yəni Tanrını dərk etmək sevinc doğurur və bu sevinc ən yüksək fəzilət və xoşbəxtlikdir. Spinozaya görə o, axirət mükafatına və ya cəza qorxusuna bağlı deyil.',
        'Understanding Nature, that is God, brings joy, and this joy is the highest virtue and happiness. For Spinoza it is not tied to reward in an afterlife or fear of punishment.',
      ),
      context: T('*Etika*nın sonunda gəlir.', 'Comes at the end of the *Ethics*.'),
      example: T(
        'Kainatın qanunlarını öyrənən alimin heç bir mükafat gözləmədən hiss etdiyi heyranlıq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'The wonder a scientist feels learning the laws of the cosmos, with no reward expected. (This example was written for this page.)',
      ),
      role: T('Onun etik yolunun son nöqtəsi.', 'The end point of his ethical path.'),
      related: ['freedom'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Dekartın “Fəlsəfənin prinsipləri”', 'Descartes’s “Principles of Philosophy”'), date: T('1663', '1663'), kind: 'written', subject: T('Dekart fəlsəfəsi', 'Descartes’s philosophy'), about: T('Dekartın sisteminin tənqidi şərhi.', 'A critical exposition of Descartes’s system.'), status: T('Sağlığında öz adı ilə çıxan yeganə əsəri.', 'His only work published under his own name in his lifetime.'), cite: ['sep'] },
    { title: T('İlahiyyat-siyasət traktatı', 'Theological-Political Treatise'), original: 'Tractatus theologico-politicus', date: T('1670', '1670'), kind: 'written', subject: T('Müqəddəs mətn, din, siyasət', 'Scripture, religion, politics'), about: T('Müqəddəs mətnin tənqidi və fəlsəfə etmək azadlığının müdafiəsi.', 'A critique of scripture and a defence of the freedom to philosophise.'), status: T('Anonim nəşr olunub.', 'Published anonymously.'), cite: ['sep'] },
    { title: T('Etika', 'Ethics'), original: 'Ethica ordine geometrico demonstrata', kind: 'written', subject: T('Metafizika, ruh, ehtiraslar, azadlıq', 'Metaphysics, mind, passions, freedom'), about: T('Onun sisteminin baş əsəri.', 'The main statement of his system.'), status: T('Ölümündən sonra dostları tərəfindən nəşr olunub.', 'Published posthumously by his friends.'), cite: ['sep'] },
    { title: T('Siyasi traktat', 'Political Treatise'), kind: 'written', subject: T('Siyasət', 'Politics'), about: T('Ölümü zamanı üzərində işlədiyi əsər.', 'The work he was writing when he died.'), status: T('Tamamlanmayıb.', 'Unfinished.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'predecessor', person: 'descartes', why: T('Onun *Prinsiplər*inin şərhini yazıb; ruh–bədən məsələsinə paralelizmlə fərqli cavab verib.', 'He wrote an exposition of his *Principles* and gave a different, parallelist answer to the mind–body problem.'), cite: ['sep'] },
    { kind: 'similar', person: 'epictetus', why: T('Fikir oxşarlığı: hər ikisi ehtiraslardan azadlığı dərketmə və zərurəti qəbul etmə ilə bağlayır.', 'A likeness: both link freedom from the passions to understanding and accepting necessity.') },
    { kind: 'similar', person: 'nietzsche', why: T('Fikir oxşarlığı: son məqsədlər və iradə azadlığı ideyasının tənqidi.', 'A likeness: the critique of final causes and of free will.') },
  ],
  critiques: [
    {
      title: T('Ateizm, yoxsa panteizm?', 'Atheism or pantheism?'),
      objection: T(
        'Tənqidçilər Spinozanı uzun müddət ateist və ya panteist adlandırıblar: Tanrını Təbiətlə eyniləşdirmək Tanrını aradan qaldırmaq kimi görünüb.',
        'Critics long labelled Spinoza an atheist or a pantheist: identifying God with Nature seemed to do away with God.',
      ),
      reply: T('SEP “panteizm” sözünün ona uyğun olub-olmadığını müzakirə edir və əsas sualın Tanrıya, yaxud Təbiətə qarşı hansı münasibəti saxlamaq lazım olduğu olduğunu irəli sürür.', 'The SEP discusses whether “pantheism” fits him and argues that the key question is what attitude one should take toward God or Nature.'),
      cite: ['sep'],
    },
    {
      title: T('Zərurət və məsuliyyət', 'Necessity and responsibility'),
      objection: T(
        'Hər şey zərurətlə baş verirsə və təsadüf yoxdursa, adi mənada seçim və məsuliyyət üçün yer qalmır. Spinoza azadlığı yenidən tərif etsə də, bu tərif çoxlarına iradə azadlığından imtina kimi görünür.',
        'If everything happens by necessity and there is no contingency, there is no room for choice and responsibility in the ordinary sense. Spinoza redefines freedom, but to many this looks like giving up free will.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Steven Nadler', title: 'Baruch Spinoza', container: 'Stanford Encyclopedia of Philosophy', date: '2001, rev. 2023', url: 'https://plato.stanford.edu/entries/spinoza/', accessed: ACC },
  ],
}
