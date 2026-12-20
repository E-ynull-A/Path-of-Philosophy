import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'bentham',
  intro: T(
    'İngilis filosofu və hüquq islahatçısı, klassik utilitarizmin banisi. Hərəkətləri xoşbəxtliyi artırıb-azaltmasına görə qiymətləndirən fayda prinsipini qanunvericiliyin əsası etmək istəyib; təbii hüquqları “dirəklər üstündə cəfəngiyat” adlandırıb, heyvanların əzab çəkmə qabiliyyətini əxlaqi əhəmiyyətli sayıb.',
    'An English philosopher and legal reformer, founder of classical utilitarianism. He sought to make the principle of utility — judging actions by whether they increase or diminish happiness — the basis of legislation; he called natural rights “nonsense on stilts” and held that animals’ capacity to suffer matters morally.',
  ),
  tradition: T('Utilitarizm · hüquq fəlsəfəsi', 'Utilitarianism · philosophy of law'),
  overview: [
    {
      type: 'p',
      text: T(
        'Ceremi Bentam 15 fevral 1748-də Londonda doğulub və 6 iyun 1832-də orada vəfat edib. Vestminster məktəbindən sonra təxminən on iki yaşında Oksfordun Kvins kollecinə daxil olub. Hüquq təhsili alıb, 1769-da vəkillik hüququ qazanıb, amma vəkillik karyerası cəmi bir işlə bitib.',
        'Jeremy Bentham was born in London on 15 February 1748 and died there on 6 June 1832. After Westminster School he entered Queen’s College, Oxford, at about twelve. He trained for law and was called to the Bar in 1769, but his legal career lasted only one brief.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Bentama görə həzz və əzab insan davranışını idarə edir və qanunvericilik bu iki qüvvədən istifadə edərək davranışı yönəltməlidir. O, “utilitar” sözünü 1781-də işlədib; “international” sözünü də dilə gətirdiyi hesab olunur.',
        'For Bentham pleasure and pain govern human conduct, and legislation should use them to guide behaviour. He coined the word “utilitarian” in 1781 and is credited with introducing “international” into the language.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('15 fevral 1748', '15 February 1748'), what: T('Londonda doğulur.', 'Born in London.'), cite: ['sep'] },
        { when: T('1755–1760', '1755–1760'), what: T('Vestminster məktəbində oxuyur; sonra təxminən 12 yaşında Oksforda daxil olur (BA 1763, MA 1766).', 'Attends Westminster School; then enters Oxford at about twelve (BA 1763, MA 1766).'), cite: ['sep'] },
        { when: T('1769', '1769'), what: T('Vəkillik hüququ alır; Hyum, Helvetsi və Bekkariyanın əsərlərində fayda prinsipi ilə tanış olur.', 'Called to the Bar; encounters the principle of utility in Hume, Helvétius and Beccaria.'), cite: ['sep'] },
        { when: T('1776', '1776'), what: T('*Hökumət haqqında fraqment*i anonim nəşr edir.', 'Publishes *A Fragment on Government* anonymously.'), cite: ['sep'] },
        { when: T('1780 / 1789', '1780 / 1789'), what: T('*Əxlaq və qanunvericilik prinsiplərinə giriş* nəşr olunur; 1789-da əlavələrlə çıxır.', 'The *Introduction to the Principles of Morals and Legislation* appears, with additions in 1789.'), cite: ['sep'] },
        { when: T('1812', '1812'), what: T('Hökumət panoptikon həbsxana layihəsindən imtina edir və ona 23 000 funt təzminat ödəyir.', 'The government abandons his panopticon prison and pays him £23,000 in compensation.'), cite: ['sep'] },
        { when: T('dekabr 1823', 'December 1823'), what: T('Radikal *Westminster Review* jurnalını maliyyələşdirir.', 'Funds the radical *Westminster Review*.'), cite: ['sep'] },
        { when: T('6 iyun 1832', '6 June 1832'), what: T('Londonda vəfat edir; vəsiyyətinə görə cəsədi ictimai yarılır, “avto-ikonası” London Universitet Kollecində saxlanır.', 'Dies in London; his will calls for a public dissection, and his “auto-icon” is displayed at University College London.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Fayda prinsipi', 'The principle of utility') },
    {
      type: 'p',
      text: T(
        'Hərəkətlər xoşbəxtliyi artırmaq və ya azaltmaq meylinə görə qiymətləndirilir. Sonralar Bentam bu fikri “ən böyük xoşbəxtlik prinsipi” və “ümumi maraq” kimi dəqiqləşdirib.',
        'Actions are judged by their tendency to increase or diminish happiness. Later Bentham refined this into the “greatest happiness principle” and the “universal interest”.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Hüquq və cəza', 'Law and punishment') },
    {
      type: 'p',
      text: T(
        'Mülki hüququn məqsədləri prioritet sırası ilə təhlükəsizlik, yaşayış vasitəsi, bolluq və bərabərlikdir. Cəza nəzəriyyəsi çəkindirməyə və mütənasibliyə əsaslanır; 1809-a qədər Bentam bütün cinayətlər üçün ölüm cəzasına qarşı çıxıb.',
        'The aims of civil law, in order of priority, are security, subsistence, abundance and equality. His penal theory centres on deterrence and proportionality; by 1809 Bentham opposed the death penalty for all offences.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Mücərrəd sözlərə qarşı', 'Against abstractions') },
    {
      type: 'p',
      text: T(
        'Bentam təbii hüquqları “dirəklər üstündə cəfəngiyat” adlandırıb; mücərrəd terminlər real həzz və əzablara istinadla izah olunmalıdır. Blekstounun təbii hüquq əsaslandırmalarını da tənqid edib.',
        'Bentham called natural rights “nonsense on stilts”; abstract terms must be paraphrased into references to real pleasures and pains. He also criticised Blackstone’s natural-law reasoning.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'utility',
      term: 'principle of utility',
      name: T('Fayda prinsipi', 'The principle of utility'),
      short: T('Doğru hərəkət xoşbəxtliyi artırandır.', 'The right action is the one that increases happiness.'),
      detail: T(
        'Həzz və əzab insan davranışının hökmdarlarıdır. Qanunverici onlardan istifadə edərək cəmiyyətin ümumi xoşbəxtliyini artırmalıdır. Bentam insanların bəzən altruist davrandığını qəbul edir, amma institutları qurarkən şəxsi marağı sağlam ümumiləşdirmə sayır.',
        'Pleasure and pain govern human conduct. The legislator should use them to increase the general happiness. Bentham grants that people sometimes act altruistically but treats self-interest as a sound generalisation for designing institutions.',
      ),
      context: T('Bax: [[g:utilitarianism|utilitarizm]].', 'See [[g:utilitarianism|utilitarianism]].'),
      example: T(
        'Yeni yol layihəsini onun minlərlə insana qazandıracağı vaxt və təhlükəsizliklə ölçmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Judging a new road by the time and safety it gains for thousands of people. (This example was written for this page.)',
      ),
      role: T('Onun bütün sisteminin təməli.', 'The foundation of his whole system.'),
      related: ['calculus', 'suffering'],
      cite: ['sep'],
    },
    {
      id: 'calculus',
      term: 'felicific calculus',
      name: T('Xoşbəxtlik hesabı', 'The felicific calculus'),
      short: T('Həzz və əzabı yeddi ölçü ilə qiymətləndirmək.', 'Measuring pleasure and pain on seven dimensions.'),
      detail: T(
        'Bir həzzin və ya əzabın dəyəri onun intensivliyi, davamlılığı, qətiliyi, yaxınlığı, məhsuldarlığı, saflığı və əhatəsi ilə ölçülür.',
        'A pleasure or pain is measured by its intensity, duration, certainty, propinquity, fecundity, purity and extent.',
      ),
      context: T('Onun ideyaları sonralar rifah iqtisadiyyatına və xərc–fayda təhlilinə təsir edib.', 'His ideas later shaped welfare economics and cost–benefit analysis.'),
      example: T(
        'Bir saatlıq əyləncəni sabahkı imtahana təsiri ilə müqayisə etmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Weighing an hour of fun against its effect on tomorrow’s exam. (This example was written for this page.)',
      ),
      role: T('Fayda prinsipini ölçülə bilən etmək cəhdi.', 'An attempt to make the principle of utility measurable.'),
      related: ['utility'],
      cite: ['sep'],
    },
    {
      id: 'stilts',
      term: 'nonsense upon stilts',
      name: T('Təbii hüquqların tənqidi', 'The critique of natural rights'),
      short: T('Hüquqlar təbiətdən yox, qanundan doğur.', 'Rights come from law, not from nature.'),
      detail: T(
        'Bentam təbii hüquqları “dirəklər üstündə cəfəngiyat” adlandırır. Ona görə “hüquq”, “borc” kimi mücərrəd sözlər real həzz və əzablara istinadla izah edilməlidir; əks halda onlar boş ritorikadır.',
        'Bentham calls natural rights “nonsense on stilts”. For him abstract words like “right” or “duty” must be explained by reference to real pleasures and pains; otherwise they are empty rhetoric.',
      ),
      context: T('Blekstounun təbii hüquq əsaslandırmalarının tənqidi ilə bağlıdır.', 'Linked to his critique of Blackstone’s natural-law reasoning.'),
      example: T(
        '“Bu, mənim haqqımdır” demək əvəzinə, hansı qanunun və hansı faydanın bunu dəstəklədiyini göstərmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Instead of saying “it is my right”, showing which law and which benefit supports it. (This example was written for this page.)',
      ),
      role: T('Hüquqi pozitivizmin erkən mənbələrindən.', 'An early source of legal positivism.'),
      related: ['utility'],
      cite: ['sep'],
    },
    {
      id: 'suffering',
      term: 'can they suffer?',
      name: T('Heyvanların əzabı', 'Animal suffering'),
      short: T('Əxlaqi əhəmiyyət üçün ağıl yox, əzab çəkə bilmək vacibdir.', 'What matters morally is the capacity to suffer, not reason.'),
      detail: T(
        'Bentam heyvanlara əxlaqi münasibətdə həlledici meyarın ağıl və ya nitq deyil, əzab çəkmə qabiliyyəti olduğunu iddia edib.',
        'Bentham argued that what matters for the moral consideration of animals is the capacity to suffer, not reason or speech.',
      ),
      context: T('Ağıl və ya nitq deyil, əzab meyarı.', 'The criterion is suffering, not reason or speech.'),
      example: T(
        'Danışa bilməyən heyvanın ağrısını da insan ağrısı qədər ciddi saymaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Taking the pain of an animal that cannot speak as seriously as human pain. (This example was written for this page.)',
      ),
      role: T('Əxlaqi dairəni insanlardan kənara genişləndirir.', 'Widens the moral circle beyond humans.'),
      related: ['utility'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Hökumət haqqında fraqment', 'A Fragment on Government'), date: T('1776', '1776'), kind: 'written', subject: T('Hüquq və siyasət', 'Law and politics'), about: T('Blekstounun tənqidi; anonim nəşr olunub.', 'A critique of Blackstone, published anonymously.'), cite: ['sep'] },
    { title: T('Əxlaq və qanunvericilik prinsiplərinə giriş', 'An Introduction to the Principles of Morals and Legislation'), date: T('1780; 1789', '1780; 1789'), kind: 'written', subject: T('Etika, hüquq', 'Ethics, law'), about: T('Fayda prinsipinin və xoşbəxtlik hesabının əsas təqdimatı.', 'The main statement of the principle of utility and the felicific calculus.'), cite: ['sep'] },
    { title: T('Panoptikon', 'Panopticon'), kind: 'written', subject: T('Həbsxana layihəsi', 'Prison design'), about: T('Mərkəzdən müşahidə olunan həbsxana layihəsi; hökumət ondan imtina edib.', 'A design for a centrally observed prison; the government abandoned it.'), cite: ['sep'] },
    { title: T('Qanunvericilik traktatları (Dümonun redaktəsi)', 'Traités de législation (ed. Dumont)'), date: T('1802', '1802'), kind: 'compiled', subject: T('Qanunvericilik', 'Legislation'), about: T('Etyen Dümonun fransızca nəşri onun fikirlərini Avropa və Latın Amerikasına yaydı.', 'Étienne Dumont’s French edition spread his ideas across Europe and Latin America.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'influence', person: 'hume', why: T('Fayda prinsipi ilə ilk dəfə Hyum, Helvetsi və Bekkariyanın yazılarında tanış olub.', 'He first encountered the principle of utility in the writings of Hume, Helvétius and Beccaria.'), cite: ['sep'] },
    { kind: 'influenced', person: 'mill', why: T('Con Stüart Mill, Con Ostin və Henri Sicvik onun əsərlərindən təsirlənib.', 'John Stuart Mill, John Austin and Henry Sidgwick were shaped by his work.'), cite: ['sep'] },
    { kind: 'similar', person: 'singer', why: T('Fikir oxşarlığı: əzab çəkmə qabiliyyətini əxlaqi əhəmiyyətin meyarı saymaq.', 'A likeness: making the capacity to suffer the criterion of moral consideration.') },
  ],
  critiques: [
    {
      title: T('Fayda anlayışı qeyri-müəyyəndir', 'Utility is vague'),
      objection: T('Benjamen Konstan fayda anlayışının qeyri-müəyyənliyini sorğulayıb.', 'Benjamin Constant questioned the vagueness of utility.'),
      cite: ['sep'],
    },
    {
      title: T('Toplama problemi', 'The problem of aggregation'),
      objection: T(
        'T. H. Qrin, Con Rouls və Robert Nozik ümumi faydanın toplanması ideyasına etiraz ediblər: ümumi cəm böyüdükcə ayrı-ayrı insanların itkiləri görünməz qala bilər.',
        'T. H. Green, John Rawls and Robert Nozick challenged the aggregation of total utility: as the total grows, individual losses can go unseen.',
      ),
      cite: ['sep'],
    },
    {
      title: T('Panoptikon — nəzarət cəmiyyətinin simvolu', 'The panopticon as a symbol of surveillance'),
      objection: T('Mişel Fuko panoptikonu intizam cəmiyyətinin simvolu kimi işlədib.', 'Michel Foucault used the panopticon as a symbol of disciplinary society.'),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'James E. Crimmins', title: 'Jeremy Bentham', container: 'Stanford Encyclopedia of Philosophy', date: '2015, rev. 2026', url: 'https://plato.stanford.edu/entries/bentham/', accessed: ACC },
  ],
}
