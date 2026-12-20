import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'descartes',
  intro: T(
    'Fransız filosofu, riyaziyyatçısı və təbiətşünası. Şübhə metodu, “düşünürəm” (*cogito*) yəqinliyi və ruh–bədən dualizmi ilə Yeni dövr fəlsəfəsinin başlanğıcında dayanır; analitik həndəsəyə və optikaya da töhfə verib.',
    'A French philosopher, mathematician and natural scientist. With his method of doubt, the certainty of the *cogito* and mind–body dualism he stands at the beginning of modern philosophy; he also contributed to analytic geometry and optics.',
  ),
  tradition: T('Erkən Yeni dövr · rasionalizm', 'Early modern philosophy · rationalism'),
  overview: [
    {
      type: 'p',
      text: T(
        'Rene Dekart 31 mart 1596-cı ildə Fransada, Turendəki La Ayedə doğulub. La Flèche yezuit kollecində oxuyub, 1616-da Puatyedə hüquq dərəcəsi alıb, amma vəkillik etməyib. 1628-dən əsasən Niderlandda yaşayıb; 1649-da İsveç kraliçası Kristinanın sarayına gedib və 11 fevral 1650-də vəfat edib.',
        'René Descartes was born on 31 March 1596 in La Haye, Touraine, France. He attended the Jesuit college of La Flèche, took a law degree at Poitiers in 1616 but never practised. From 1628 he lived mostly in the Netherlands; in 1649 he joined the court of Queen Christina of Sweden, and he died on 11 February 1650.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Onun layihəsi bütün biliyi yeni əsaslar üzərində qurmaqdır: şübhə metodu ilə başlayıb aydın və fərqli intellektual qavrayışı həqiqətin əlaməti sayır. Ruh düşünən, genişliyi olmayan substansiyadır, materiya isə genişlikdir; fizikası mexanistdir.',
        'His project is to rebuild all knowledge on new foundations: beginning with a method of doubt, he takes clear and distinct intellectual perception as the mark of truth. Mind is an unextended thinking substance and matter is extension; his physics is mechanistic.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('31 mart 1596', '31 March 1596'), what: T('La Ayedə (Turen) doğulur.', 'Born in La Haye, Touraine.'), cite: ['sep'] },
        { when: T('təx. 1606/07 – 1614/15', 'c. 1606/07 – 1614/15'), what: T('La Flèche yezuit kollecində oxuyur.', 'Attends the Jesuit college of La Flèche.'), cite: ['sep'] },
        { when: T('1616', '1616'), what: T('Puatyedə hüquq dərəcəsi alır.', 'Takes a law degree at Poitiers.'), cite: ['sep'] },
        { when: T('1618', '1618'), what: T('Zadəgan əsgər kimi xidmət edərkən riyaziyyatçı İsaak Bekmanla tanış olur.', 'Serving as a gentleman soldier, meets the mathematician Isaac Beeckman.'), cite: ['sep'] },
        { when: T('10 noyabr 1619', '10 November 1619'), what: T('Üç yuxu görür və onları bütün biliyi islah etmək missiyası kimi qəbul edir.', 'Has three dreams that he takes as a mission to reform all knowledge.'), cite: ['sep'] },
        { when: T('1628-dən', 'from 1628'), what: T('Əsasən Niderlandda yaşayır. Qalileyin məhkum edildiyini öyrənəndə *Dünya* əsərini nəşr etmir.', 'Lives mostly in the Netherlands. On learning of Galileo’s condemnation he withholds his *World*.'), cite: ['sep'] },
        { when: T('1637 · 1641 · 1644', '1637 · 1641 · 1644'), what: T('*Metod haqqında mühakimə*, *Meditasiyalar* və *Fəlsəfənin prinsipləri* çıxır.', 'The *Discourse on the Method*, *Meditations* and *Principles of Philosophy* appear.'), cite: ['sep'] },
        { when: T('1649', '1649'), what: T('*Ruhun ehtirasları* çıxır; kraliça Kristinanın sarayına gedir.', 'The *Passions of the Soul* appears; joins Queen Christina’s court.'), cite: ['sep'] },
        { when: T('11 fevral 1650', '11 February 1650'), what: T('İsveçdə vəfat edir.', 'Dies in Sweden.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Şübhə metodu', 'The method of doubt') },
    {
      type: 'p',
      text: T(
        'Dekart şübhə doğura bilən hər şeyi kənara qoyur ki, şübhəsiz bir əsas tapsın. Həqiqətin əlaməti aydın və fərqli intellektual qavrayışdır.',
        'Descartes sets aside everything that can be doubted in order to find an indubitable foundation. The mark of truth is clear and distinct intellectual perception.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Cogito və Tanrı', 'The cogito and God') },
    {
      type: 'p',
      text: T(
        '“Düşünürəm, deməli, varam” — şübhə edən özünün varlığına şübhə edə bilmir; bu, ilk yəqinlikdir. Sonra Dekart Tanrının varlığı üçün arqumentlər qurur ki, aydın və fərqli qavrayışa etibarı təmin etsin.',
        '“I think, therefore I am” — one who doubts cannot doubt his own existence; this is the first certainty. Descartes then builds arguments for God’s existence to secure trust in clear and distinct perception.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Ruh və bədən', 'Mind and body') },
    {
      type: 'p',
      text: T(
        'Ruh genişliyi olmayan düşünən substansiyadır, materiya isə genişlikdir. Fizikada yalnız bir növ materiya var və o, qanunlara görə hərəkət edir; heyvanlar maşındır.',
        'Mind is an unextended thinking substance; matter is extension. In physics there is one kind of matter moving according to laws; animals are machines.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'cogito',
      term: 'cogito, ergo sum',
      name: T('Düşünürəm, deməli, varam', 'I think, therefore I am'),
      short: T('Şübhə edən öz varlığına şübhə edə bilmir.', 'One who doubts cannot doubt his own existence.'),
      detail: T(
        'Hisslər aldada bilər, riyazi həqiqətlərə də şübhə etmək mümkündür; amma şübhə etmək özü düşünməkdir, düşünən isə var olmalıdır. Bu, Dekartın biliyi qurmağa başladığı ilk yəqinlikdir.',
        'The senses may deceive, and even mathematical truths can be doubted; but doubting is itself thinking, and a thinker must exist. This is the first certainty from which Descartes builds knowledge.',
      ),
      context: T('*Metod haqqında mühakimə* və *Meditasiyalar*da işlənib.', 'Worked out in the *Discourse* and the *Meditations*.'),
      example: T(
        'Nə qədər “bəlkə yuxu görürəm” desən də, bunu düşünən kimsə var. (Bu nümunə bu səhifə üçün yazılıb.)',
        'However much you say “maybe I am dreaming”, someone is doing the thinking. (This example was written for this page.)',
      ),
      role: T('Onun fəlsəfəsinin Arximed nöqtəsi.', 'The fixed point of his philosophy.'),
      related: ['doubt', 'dualism'],
      cite: ['sep'],
    },
    {
      id: 'doubt',
      term: 'doute méthodique',
      name: T('Metodik şübhə', 'Methodical doubt'),
      short: T('Biliyi yoxlamaq üçün hər şübhəlini müvəqqəti kənara qoymaq.', 'Temporarily setting aside everything doubtful to test knowledge.'),
      detail: T(
        'Şübhə məqsəd deyil, vasitədir: o, möhkəm əsas tapmaq üçündür. Aydın və fərqli qavranılan isə həqiqət sayılır.',
        'Doubt is a means, not an end: its purpose is to find a firm foundation. What is perceived clearly and distinctly counts as true.',
      ),
      context: T('Üç yuxudan sonra qəbul etdiyi “bütün biliyi islah etmək” missiyasının metodu.', 'The method of the mission to reform all knowledge he took from his three dreams.'),
      example: T(
        'Çürük almaları tapmaq üçün səbətdəki bütün almaları boşaldıb bir-bir yoxlamaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Emptying a basket to check every apple one by one for rotten ones. (This example was written for this page.)',
      ),
      role: T('Yeni dövr bilik nəzəriyyəsinin başlanğıc nöqtəsi.', 'A starting point of modern epistemology.'),
      related: ['cogito'],
      cite: ['sep'],
    },
    {
      id: 'dualism',
      term: 'res cogitans · res extensa',
      name: T('Ruh–bədən dualizmi', 'Mind–body dualism'),
      short: T('Düşünən substansiya ilə genişlik iki ayrı reallıqdır.', 'Thinking substance and extension are two distinct realities.'),
      detail: T(
        'Ruhun mahiyyəti düşünməkdir və onun genişliyi yoxdur; materiyanın mahiyyəti genişlikdir. Bu bölgü təbiəti mexaniki izah etməyə imkan verir, amma ruhla bədənin necə qarşılıqlı təsirdə olduğu sualını doğurur.',
        'The essence of mind is thought and it has no extension; the essence of matter is extension. This division lets nature be explained mechanically but raises the question of how mind and body interact.',
      ),
      context: T('Şahzadə Elizabet bu qarşılıqlı təsir sualını qaldırıb.', 'Princess Elisabeth raised the interaction question.'),
      example: T(
        'Qərar verirsən ki, əlini qaldırasan, və əl qalxır — bəs düşüncə əti necə hərəkətə gətirir? (Bu nümunə bu səhifə üçün yazılıb.)',
        'You decide to raise your hand and it rises — but how does a thought move flesh? (This example was written for this page.)',
      ),
      role: T('Ağıl fəlsəfəsinin əsas mübahisələrindən birini açıb.', 'Opened one of the central debates of philosophy of mind.'),
      related: ['cogito', 'mechanism', 'g:identity'],
      cite: ['sep'],
    },
    {
      id: 'mechanism',
      term: 'mécanisme',
      name: T('Mexanistik təbiət', 'Mechanistic nature'),
      short: T('Təbiət qanunlara görə hərəkət edən vahid materiyadır.', 'Nature is one kind of matter moving according to laws.'),
      detail: T(
        'Dekartın fizikasında yalnız bir növ materiya var və o, qanunlara tabe hərəkət edir; heyvanlar maşın kimi izah olunur. Bu fizika XVIII əsrdə əsasən tərk edilib.',
        'In Descartes’s physics there is one kind of matter moving according to laws; animals are explained as machines. This physics was largely abandoned in the eighteenth century.',
      ),
      context: T('Qalileyin məhkumluğundan sonra *Dünya* əsərini nəşr etməyib.', 'He withheld his *World* after Galileo’s condemnation.'),
      example: T(
        'Saatın içini açıb dişlilərin hərəkəti ilə onun işini izah etmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Opening a clock and explaining how it works by the motion of its gears. (This example was written for this page.)',
      ),
      role: T('Yeni dövr elminin mexaniki dünya mənzərəsinə töhfə.', 'A contribution to the mechanical world picture of modern science.'),
      related: ['dualism'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Metod haqqında mühakimə', 'Discourse on the Method'), original: 'Discours de la méthode', date: T('1637', '1637'), kind: 'written', subject: T('Metod, cogito, elm', 'Method, the cogito, science'), about: T('Ağlı düzgün istiqamətləndirmək metodu.', 'A method for rightly conducting reason.'), cite: ['sep'] },
    { title: T('İlk fəlsəfə haqqında meditasiyalar', 'Meditations on First Philosophy'), original: 'Meditationes de prima philosophia', date: T('1641', '1641'), kind: 'written', subject: T('Şübhə, ruh, Tanrı', 'Doubt, mind, God'), about: T('Şübhədən cogitoya, Tanrıya və ruh–bədən fərqinə gedən meditasiyalar; Hobbs, Qassendi və başqalarının etirazları ilə birlikdə nəşr olunub.', 'Meditations moving from doubt to the cogito, God and the mind–body distinction; published with objections by Hobbes, Gassendi and others.'), cite: ['sep'] },
    { title: T('Fəlsəfənin prinsipləri', 'Principles of Philosophy'), original: 'Principia philosophiae', date: T('1644', '1644'), kind: 'written', subject: T('Metafizika və fizika', 'Metaphysics and physics'), about: T('Onun fəlsəfəsinin və fizikasının sistemli təqdimatı.', 'A systematic presentation of his philosophy and physics.'), cite: ['sep'] },
    { title: T('Ruhun ehtirasları', 'The Passions of the Soul'), original: 'Les passions de l’âme', date: T('1649', '1649'), kind: 'written', subject: T('Emosiyalar, ruh–bədən', 'Emotions, mind and body'), about: T('Ehtiraslar haqqında son əsəri.', 'His last work, on the passions.'), cite: ['sep'] },
    { title: T('Dünya', 'The World'), original: 'Le Monde', kind: 'written', subject: T('Fizika', 'Physics'), about: T('Qalileyin məhkumluğundan sonra nəşrdən çəkdiyi əsər.', 'The work he withheld after Galileo’s condemnation.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'influence', name: T('İsaak Bekman', 'Isaac Beeckman'), why: T('1618-də tanış olduğu riyaziyyatçı.', 'The mathematician he met in 1618.'), cite: ['sep'] },
    { kind: 'predecessor', person: 'anselm', why: T('Kamil varlıq anlayışından Tanrının varlığına gedən arqument Anselmin ontoloji arqumentinin xəttini davam etdirir.', 'His argument from the idea of a perfect being continues the line of Anselm’s ontological argument.'), cite: ['oa'] },
    { kind: 'influenced', person: 'hobbes', why: T('Hobbs *Meditasiyalar*a etiraz yazıb; onlar əsərlə birlikdə nəşr olunub.', 'Hobbes wrote objections to the *Meditations*, published with the work.'), cite: ['sep'] },
    { kind: 'influenced', name: T('Şahzadə Elizabet', 'Princess Elisabeth'), why: T('Onunla yazışmada ruh–bədən qarşılıqlı təsiri sualını qaldırıb.', 'In correspondence with him she raised the question of mind–body interaction.'), cite: ['sep'] },
    { kind: 'similar', person: 'ghazali', why: T('Fikir oxşarlığı: hər ikisi hisslərə və ağlın əsaslarına sistemli şübhə ilə başlayıb.', 'A likeness: both began with systematic doubt about the senses and the foundations of reason.') },
  ],
  critiques: [
    {
      title: T('Dekart dairəsi', 'The Cartesian circle'),
      objection: T(
        'Arnoya görə aydın qavrayışa etibar etmək üçün Tanrının varlığı lazımdır, amma Tanrının varlığını məhz aydın qavrayışla sübut edirik. Bu, dairəvi arqumentdir.',
        'As Arnauld put it, we seem to need God’s existence to trust clear perception, yet we prove God’s existence by clear perception. The argument looks circular.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Elizabetin sualı', 'Elisabeth’s question'),
      objection: T(
        'Şahzadə Elizabet soruşub: genişliyi olmayan ruh bədənə necə təsir edə bilər? Dekart bu suala yaxşı cavabı olmadığını etiraf edib.',
        'Princess Elisabeth asked how an unextended mind can act on a body. Descartes admitted he had no good answer.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Fizikanın taleyi', 'The fate of his physics'),
      objection: T(
        'Dekartın mexanistik fizikası XVIII əsrdə əsasən tərk edilib; bu, onun “bütün biliyi yenidən qurmaq” iddiasının hamısının dayanmadığını göstərir.',
        'Descartes’s mechanistic physics was largely abandoned in the eighteenth century, which shows that not all of his claim to rebuild knowledge held up.',
      ),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Gary Hatfield', title: 'René Descartes', container: 'Stanford Encyclopedia of Philosophy', date: '2008, rev. 2023', url: 'https://plato.stanford.edu/entries/descartes/', accessed: ACC },
    { id: 'oa', kind: 'secondary', form: 'encyclopedia', author: 'Graham Oppy', title: 'Ontological Arguments', container: 'Stanford Encyclopedia of Philosophy', url: 'https://plato.stanford.edu/entries/ontological-arguments/', accessed: ACC },
  ],
}
