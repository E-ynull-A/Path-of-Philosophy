import { T } from './text'
import type { Profile } from './types'

const ACC = '2026-11-21'

export const profile: Profile = {
  id: 'sartre',
  intro: T(
    'Fransız filosofu, yazıçısı və ictimai xadimi. *Varlıq və heçlik*də “mövcudluq mahiyyətdən əvvəl gəlir” tezisini, insan azadlığını və məsuliyyətini, “pis niyyət” (*mauvaise foi*) anlayışını işləyib; sonralar ekzistensializmi marksizmlə birləşdirməyə çalışıb.',
    'A French philosopher, writer and public intellectual. In *Being and Nothingness* he developed the thesis that “existence precedes essence”, human freedom and responsibility, and the idea of “bad faith” (*mauvaise foi*); later he tried to join existentialism with Marxism.',
  ),
  tradition: T('Ekzistensializm · fenomenologiya', 'Existentialism · phenomenology'),
  overview: [
    {
      type: 'p',
      text: T(
        'Jan-Pol Sartr 1905–1980-ci illərdə yaşayıb. Ali Normal Məktəbdə oxuyub; aqreqasiya imtahanını birinci cəhddə keçə bilməyib, ikinci dəfə birinci yeri tutub — Simona de Bovuar ikinci olub. Le Havr kimi şəhərlərdə fəlsəfə müəllimi işləyib, klassik universitet vəzifəsi tutmayıb.',
        'Jean-Paul Sartre lived from 1905 to 1980. He trained at the École Normale Supérieure; he failed the agrégation at the first attempt and came first at the second — Simone de Beauvoir came second. He taught philosophy in schools such as Le Havre and never held a classical university post.',
      ),
      cite: ['sep'],
    },
    {
      type: 'p',
      text: T(
        'Husserlin metodunu qəbul edərək şüurun intensional — həmişə nəyəsə yönəlmiş — olduğunu, gizli daxili məkan olmadığını müdafiə edib. İnsan azaddır və öz vəziyyətinə görə məsuliyyət daşıyır.',
        'Adopting Husserl’s method, he argued that consciousness is intentional — always directed at something — and not a hidden inner space. Human beings are free and responsible for their situations.',
      ),
      cite: ['sep'],
    },
  ],
  biography: [
    {
      type: 'timeline',
      items: [
        { when: T('1905', '1905'), what: T('Doğulur; Birinci Dünya müharibəsi illərində nənəsinin yanında nisbi rifah içində böyüyür.', 'Born; grows up in relative affluence with his grandmother during the First World War.'), cite: ['sep'] },
        { when: T('1931–1936', '1931–1936'), what: T('Le Havrda fəlsəfə müəllimi.', 'Teaches philosophy at Le Havre.'), cite: ['sep'] },
        { when: T('1932–1933', '1932–1933'), what: T('Fenomenologiyanı kəşf edir, sonra Berlində Husserli öyrənir.', 'Discovers phenomenology, then studies Husserl in Berlin.'), cite: ['sep'] },
        { when: T('1940', '1940'), what: T('Meteoroloq kimi xidmət edərkən əsir düşür, təxminən bir il əsirlikdə qalır.', 'Serving as a meteorologist, is captured and spends nearly a year as a prisoner.'), cite: ['sep'] },
        { when: T('1943', '1943'), what: T('*Varlıq və heçlik* çıxır.', '*Being and Nothingness* appears.'), cite: ['sep'] },
        { when: T('1945', '1945'), what: T('*Ekzistensializm humanizmdir* açıq mühazirəsi; *Les Temps Modernes* jurnalının həmtəsisçisi və redaktoru olur.', 'Gives the public lecture *Existentialism Is a Humanism*; co-founds and edits *Les Temps Modernes*.'), cite: ['sep'] },
        { when: T('1951–1952', '1951–1952'), what: T('Kamyunun *Üsyankar insan*ı ətrafında onunla açıq mübahisə və ayrılıq.', 'Public falling-out with Camus over the reception of *The Rebel*.'), cite: ['sep'] },
        { when: T('1960', '1960'), what: T('*Dialektik ağlın tənqidi*ni tamamlayır.', 'Completes the *Critique of Dialectical Reason*.'), cite: ['sep'] },
        { when: T('1980', '1980'), what: T('Vəfat edir.', 'Dies.'), cite: ['sep'] },
      ],
    },
  ],
  philosophy: [
    { type: 'h', title: T('Özündə varlıq və özü üçün varlıq', 'Being-in-itself and being-for-itself') },
    {
      type: 'p',
      text: T(
        '“Özündə varlıq” əşyaların varlığıdır; “özü üçün varlıq” isə inkar edən və aşan şüurdur. İnsanda mövcudluq mahiyyətdən əvvəl gəlir: əvvəlcə var olur, sonra seçimləri ilə özünü yaradır.',
        '“Being-in-itself” is the being of things; “being-for-itself” is consciousness, which negates and transcends. In humans existence precedes essence: one first exists and then makes oneself through one’s choices.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Pis niyyət', 'Bad faith') },
    {
      type: 'p',
      text: T(
        'Pis niyyət insanın öz azadlığı barədə özünü aldatmasıdır. Kafedə ofisiantlığı “oynayan” ofisiant buna nümunədir. Sartr Freydin şüursuzluq modelini tənqid edib və insanın əsas seçimlərinin mənasını axtaran “ekzistensial psixoanaliz” təklif edib.',
        'Bad faith is self-deception about one’s freedom. The café waiter who plays at being a waiter is the example. Sartre criticised Freud’s model of the unconscious and proposed an “existential psychoanalysis” seeking the meaning of a person’s fundamental choices.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Baxış və başqaları', 'The look and others') },
    {
      type: 'p',
      text: T(
        'Utanc başqası tərəfindən görülmə təcrübəsidir; Sartr bunu solipsizmin təkzibi sayır. Başqaları ilə münasibətləri isə əsasən münaqişəli görür.',
        'Shame is the experience of being seen by another; Sartre takes this as a refutation of solipsism. He sees relations with others as fundamentally conflictual.',
      ),
      cite: ['sep'],
    },
    { type: 'h', title: T('Marksizm və siyasət', 'Marxism and politics') },
    {
      type: 'p',
      text: T(
        '*Dialektik ağlın tənqidi*ndə ekzistensializmi marksizmlə birləşdirməyə çalışıb. İrqçiliyi və müstəmləkəçiliyi kollektiv pis niyyətlə ayaqda duran sistemlər kimi tənqid edib, Frants Fanonla fikir mübadiləsi aparıb.',
        'In the *Critique of Dialectical Reason* he tried to combine existentialism with Marxism. He criticised racism and colonialism as systems sustained by collective bad faith and engaged with Frantz Fanon.',
      ),
      cite: ['sep'],
    },
  ],
  ideas: [
    {
      id: 'existence',
      term: 'l’existence précède l’essence',
      name: T('Mövcudluq mahiyyətdən əvvəldir', 'Existence precedes essence'),
      short: T('İnsan əvvəlcə var olur, sonra seçimləri ilə özünü yaradır.', 'Humans first exist, then make themselves through their choices.'),
      detail: T(
        'Əşyalar “özündə varlıq”dır; insan isə şüur kimi “özü üçün varlıq”dır və hazır mahiyyətlə doğulmur: o, azaddır və vəziyyətinə görə məsuliyyət daşıyır.',
        'Things are “being-in-itself”; a human being, as consciousness, is “being-for-itself” and is not born with a ready-made essence: one is free and responsible for one’s situation.',
      ),
      context: T('*Varlıq və heçlik* (1943) və *Ekzistensializm humanizmdir* (1945). Bax: [[g:existentialism|ekzistensializm]].', '*Being and Nothingness* (1943) and *Existentialism Is a Humanism* (1945). See [[g:existentialism|existentialism]].'),
      example: T(
        '“Mən belə doğulmuşam” demək əvəzinə “mən belə olmağı seçirəm” demək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Saying “I choose to be this way” instead of “I was born this way”. (This example was written for this page.)',
      ),
      role: T('Ekzistensializmin ən məşhur formulu.', 'The best-known formula of existentialism.'),
      related: ['bad-faith', 'look'],
      cite: ['sep'],
    },
    {
      id: 'bad-faith',
      term: 'mauvaise foi',
      name: T('Pis niyyət', 'Bad faith'),
      short: T('Öz azadlığını inkar edərək özünü aldatmaq.', 'Deceiving oneself by denying one’s freedom.'),
      detail: T(
        'Kafedəki ofisiant hərəkətlərini həddən artıq “ofisiant kimi” edir — sanki o, sadəcə ofisiantdır, seçim edən insan deyil. Sartr bunu insanın öz azadlığından qaçması kimi təhlil edir.',
        'The café waiter moves a little too much “like a waiter” — as if he were simply a waiter and not a person who chooses. Sartre analyses this as fleeing one’s own freedom.',
      ),
      context: T('Sonralar irqçilik və müstəmləkəçiliyi kollektiv pis niyyət kimi təhlil etməyə tətbiq olunub.', 'Later applied to analyse racism and colonialism as collective bad faith.'),
      example: T(
        '“Mənim vəzifəm budur, başqa çarəm yoxdur” deyib ədalətsiz əmri yerinə yetirmək. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Carrying out an unjust order while saying “it’s my job, I have no choice”. (This example was written for this page.)',
      ),
      role: T('Onun azadlıq etikasının mənfi tərəfi.', 'The negative side of his ethics of freedom.'),
      related: ['existence'],
      cite: ['sep'],
    },
    {
      id: 'look',
      term: 'le regard',
      name: T('Baxış', 'The look'),
      short: T('Başqasının baxışı altında özümüzü obyekt kimi hiss edirik.', 'Under another’s gaze we feel ourselves as objects.'),
      detail: T(
        'Utanc başqasının bizi gördüyünü hiss etməkdir; bu təcrübə başqa şüurların varlığını göstərir. Amma Sartr münasibətləri əsasən münaqişəli görür: hər kəs başqasını obyektə çevirməyə çalışır.',
        'Shame is feeling that another sees us; this experience shows that other minds exist. But Sartre sees relations as fundamentally conflictual: each tries to make the other an object.',
      ),
      context: T('*Varlıq və heçlik*in başqaları haqqında hissəsi.', 'The part of *Being and Nothingness* on others.'),
      example: T(
        'Açar dəliyindən baxarkən arxadan addım səsi eşidib birdən utanmaq. (Bu nümunə bu səhifə üçün yazılıb.)',
        'Peeping through a keyhole, hearing footsteps behind you and suddenly feeling ashamed. (This example was written for this page.)',
      ),
      role: T('Başqa şüurlar probleminə fenomenoloji cavab.', 'A phenomenological answer to the problem of other minds.'),
      related: ['existence'],
      cite: ['sep'],
    },
    {
      id: 'practico-inert',
      term: 'pratico-inerte',
      name: T('Praktik-inert və qaynayan qrup', 'The practico-inert and the group in fusion'),
      short: T('İctimai strukturlar azadlığı daşlaşdırır; birgə hərəkət onu yenidən açır.', 'Social structures petrify freedom; joint action reopens it.'),
      detail: T(
        '“Praktik-inert” ictimai həyatın çökmüş, yadlaşdıran strukturlarıdır; “qaynayan qrup” isə kortəbii inqilabi həmrəylikdir. Bu anlayışlarla Sartr ekzistensializmi marksizmlə birləşdirməyə çalışır.',
        'The “practico-inert” is the sedimented, alienating structure of social life; the “group in fusion” is spontaneous revolutionary solidarity. With these concepts Sartre tries to join existentialism and Marxism.',
      ),
      context: T('*Dialektik ağlın tənqidi* (1960).', '*Critique of Dialectical Reason* (1960).'),
      example: T(
        'Növbədə səbirsiz gözləyən adamların birdən birləşib ədalətsiz qaydanı dəyişdirməsi. (Bu nümunə bu səhifə üçün yazılıb.)',
        'People waiting impatiently in a queue suddenly uniting to change an unfair rule. (This example was written for this page.)',
      ),
      role: T('Onun gec dövr ictimai fəlsəfəsinin özəyi.', 'The core of his late social philosophy.'),
      related: ['bad-faith'],
      cite: ['sep'],
    },
  ],
  works: [
    { title: T('Eqonun transsendensiyası', 'The Transcendence of the Ego'), kind: 'written', subject: T('Fenomenologiya, mən', 'Phenomenology, the self'), about: T('Mənin transsendental subyekt deyil, refleksiya obyekti olduğunu müdafiə edir.', 'Argues that the self is an object of reflection, not a transcendental subject.'), cite: ['sep'] },
    { title: T('Varlıq və heçlik', 'Being and Nothingness'), original: 'L’Être et le néant', date: T('1943', '1943'), kind: 'written', subject: T('Ontologiya, azadlıq, başqaları', 'Ontology, freedom, others'), about: T('Özündə və özü üçün varlıq, pis niyyət və baxış.', 'Being-in-itself and for-itself, bad faith and the look.'), cite: ['sep'] },
    { title: T('Ekzistensializm humanizmdir', 'Existentialism Is a Humanism'), date: T('1945', '1945'), kind: 'lectures', subject: T('Ekzistensialist etika', 'Existentialist ethics'), about: T('Açıq mühazirə.', 'A public lecture.'), cite: ['sep'] },
    { title: T('Antisemit və yəhudi', 'Anti-Semite and Jew'), kind: 'written', subject: T('İrqçilik', 'Racism'), about: T('Antisemitizmin pis niyyət kimi təhlili.', 'An analysis of antisemitism in terms of bad faith.'), cite: ['sep'] },
    { title: T('Dialektik ağlın tənqidi', 'Critique of Dialectical Reason'), date: T('1960', '1960'), kind: 'written', subject: T('Marksizm və ekzistensializm', 'Marxism and existentialism'), about: T('Praktik-inert və qaynayan qrup anlayışları.', 'The concepts of the practico-inert and the group in fusion.'), cite: ['sep'] },
    { title: T('Ailənin axmağı', 'The Family Idiot'), kind: 'written', subject: T('Flober', 'Flaubert'), about: T('1970-ci illərin əvvəlinə qədər üzərində işlədiyi böyük Flober tədqiqatı.', 'A large study of Flaubert he worked on until the early 1970s.'), cite: ['sep'] },
  ],
  relations: [
    { kind: 'influence', name: T('Edmund Husserl', 'Edmund Husserl'), why: T('Onun fenomenoloji metodunu qəbul edib; Berlində onu öyrənib.', 'He adopted Husserl’s phenomenological method and studied him in Berlin.'), cite: ['sep'] },
    { kind: 'similar', person: 'beauvoir', why: T('Həyat yoldaşı və fikir tərəfdaşı; aqreqasiyada o, ikinci, Sartr birinci olub.', 'His companion and intellectual partner; she came second in the agrégation when he came first.'), cite: ['sep'] },
    { kind: 'similar', person: 'camus', why: T('1951–1952-də *Üsyankar insan* ətrafında açıq mübahisə edib ayrılıblar.', 'They publicly fell out in 1951–52 over *The Rebel*.'), cite: ['sep'] },
    { kind: 'similar', person: 'kierkegaard', why: T('Fikir oxşarlığı: seçim, azadlıq və həyəcan mövzuları.', 'A likeness: the themes of choice, freedom and anxiety.') },
  ],
  critiques: [
    {
      title: T('Situasiyadakı məhdudiyyət', 'Situated limitation'),
      objection: T(
        'Bəzi tədqiqatçılar iddia edir ki, Sartrın azadlıq anlayışı insanın vəziyyətdəki real məhdudiyyətlərini izah etməkdə çətinlik çəkir.',
        'Some scholars argue that Sartre’s account of freedom struggles to explain situated limitation.',
      ),
      reply: T('Başqaları onun erken və gec əsərlərini vahid layihə kimi görür: gec dövrdə ictimai strukturlar (praktik-inert) mərkəzə keçir.', 'Others argue that his early and late work form a continuous project, in which social structures (the practico-inert) later come to the fore.'),
      cite: ['sep'],
    },
    {
      title: T('Başqaları haqqında bədbinlik', 'Pessimism about others'),
      objection: T('Markuze Sartrın Başqası haqqında yazılarını yeniyetmə paranoyasının məhsulu kimi rədd edib.', 'Marcuse dismissed Sartre’s writings on the Other as a product of adolescent paranoia.'),
      cite: ['sep'],
    },
    {
      title: T('Gec dövr', 'The late work'),
      objection: T('Fuko Sartrın gec əsərlərini XIX əsr adamının XX əsri düşünmək üçün “möhtəşəm və acınacaqlı” cəhdi adlandırıb.', 'Foucault called Sartre’s late work a “magnificent and pathetic” attempt by a nineteenth-century man to think the twentieth century.'),
      cite: ['sep'],
    },
  ],
  sources: [
    { id: 'sep', kind: 'secondary', form: 'encyclopedia', author: 'Pierre-Jean Renaudie', title: 'Jean-Paul Sartre', container: 'Stanford Encyclopedia of Philosophy', date: '2022, rev. 2026', url: 'https://plato.stanford.edu/entries/sartre/', accessed: ACC },
  ],
}
