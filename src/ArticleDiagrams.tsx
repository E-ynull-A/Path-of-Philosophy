import type { ReactNode } from 'react'
import type { DiagramName } from './articles/types'
import type { Lang, Text } from './types'

/*
 * Diagrams for the school articles, drawn in SVG from what the article's
 * sources say. Words come in both languages; nothing here is decorative.
 */

const tr = (lang: Lang, x: Text) => x[lang]

/** Splits a label into lines of about `max` characters. */
function wrap(text: string, max: number): string[] {
  const out: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      out.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  if (line) out.push(line)
  return out
}

function Label({ x, y, text, max = 18, size = 13, weight, anchor = 'middle', className }: { x: number; y: number; text: string; max?: number; size?: number; weight?: number; anchor?: 'start' | 'middle' | 'end'; className?: string }) {
  const lines = wrap(text, max)
  const lh = size * 1.25
  const top = y - ((lines.length - 1) * lh) / 2
  return (
    <text x={x} y={top} fontSize={size} fontWeight={weight} textAnchor={anchor} dominantBaseline="middle" className={className}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

function Box({ x, y, w, h, title, sub, strong = false, max }: { x: number; y: number; w: number; h: number; title: string; sub?: string; strong?: boolean; max?: number }) {
  // stack the title and the note so that neither runs into the other, centred in the box
  const tMax = max ?? Math.floor(w / 8)
  const sMax = max ?? Math.floor(w / 6.6)
  const tLines = wrap(title, tMax).length
  const sLines = sub ? wrap(sub, sMax).length : 0
  const tH = tLines * 13 * 1.25
  const sH = sLines * 11.5 * 1.25
  const gap = sub ? 6 : 0
  const start = y + (h - (tH + gap + sH)) / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} className={strong ? 'dg-box strong' : 'dg-box'} />
      <Label x={x + w / 2} y={start + tH / 2} text={title} max={tMax} weight={600} className="dg-title" />
      {sub && <Label x={x + w / 2} y={start + tH + gap + sH / 2} text={sub} max={sMax} size={11.5} className="dg-sub" />}
    </g>
  )
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className="dg-line" markerEnd="url(#dg-arrow)" />
}

function Frame({ w, h, title, children }: { w: number; h: number; title: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} className="dg">
      <defs>
        <marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="dg-head" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

function StoicParts({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={640} h={300} title={L('Stoik fəlsəfənin üç hissəsi: yumurta bənzətməsi', 'The three parts of Stoic philosophy: the egg image')}>
      <ellipse cx={230} cy={150} rx={150} ry={125} className="dg-shell" />
      <ellipse cx={230} cy={158} rx={108} ry={88} className="dg-white" />
      <ellipse cx={230} cy={166} rx={58} ry={50} className="dg-yolk" />
      <Label x={230} y={166} text={L('Fizika', 'Physics')} weight={700} />
      <Label x={230} y={95} text={L('Etika', 'Ethics')} weight={700} />
      <Label x={230} y={42} text={L('Məntiq', 'Logic')} weight={700} />
      <line x1={380} y1={70} x2={430} y2={60} className="dg-line thin" />
      <Label x={440} y={60} anchor="start" max={26} text={L('Məntiq — qoruyan qabıq: düzgün düşünmə və bilik', 'Logic — the protecting shell: sound reasoning and knowledge')} />
      <line x1={338} y1={150} x2={430} y2={150} className="dg-line thin" />
      <Label x={440} y={150} anchor="start" max={26} text={L('Etika — fəzilət və təbiətlə ahəngdə yaşamaq', 'Ethics — virtue and living in agreement with nature')} />
      <line x1={288} y1={190} x2={430} y2={240} className="dg-line thin" />
      <Label x={440} y={240} anchor="start" max={26} text={L('Fizika — ən dərin qat: kosmos, logos, tale', 'Physics — the innermost part: cosmos, logos, fate')} />
    </Frame>
  )
}

function Utility({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={260} title={L('Klassik utilitarizmin əsas addımları', 'The basic steps of classical utilitarianism')}>
      <Box x={10} y={80} w={140} h={90} title={L('Mümkün hərəkətlər', 'Possible actions')} sub={L('A, B, C…', 'A, B, C…')} />
      <Arrow x1={152} y1={125} x2={182} y2={125} />
      <Box x={185} y={80} w={160} h={90} title={L('Hər kəs üçün nəticələr', 'Consequences for everyone')} sub={L('hamı bərabər sayılır', 'everyone counts equally')} />
      <Arrow x1={347} y1={125} x2={377} y2={125} />
      <Box x={380} y={80} w={140} h={90} title={L('Xalis rifah', 'Net welfare')} sub={L('həzz − ağrı (Bentham)', 'pleasure − pain (Bentham)')} />
      <Arrow x1={522} y1={125} x2={552} y2={125} />
      <Box x={555} y={80} w={115} h={90} title={L('Ən yaxşısını seç', 'Choose the best')} strong />
      <Label x={340} y={215} max={90} size={12} className="dg-sub" text={L('Benthamın ölçüləri: intensivlik, müddət, əminlik, yaxınlıq, məhsuldarlıq, saflıq, əhatə', 'Bentham’s dimensions: intensity, duration, certainty, proximity, fecundity, purity, extent')} />
      <Label x={340} y={30} max={90} size={12} className="dg-sub" text={L('Meyar, qərar alqoritmi deyil: Bentham, Mill və Sidgwick prinsipi doğruluq meyarı sayırdılar', 'A criterion, not a recipe: Bentham, Mill and Sidgwick treated the principle as a criterion of rightness')} />
    </Frame>
  )
}

function KantFormulas({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={300} title={L('Kateqorik imperativin formulları', 'Formulations of the categorical imperative')}>
      <Box x={250} y={115} w={180} h={70} title={L('Kateqorik imperativ', 'Categorical imperative')} sub={L('şərtsiz əmr', 'an unconditional command')} strong />
      <Box x={10} y={20} w={220} h={78} title={L('Universal qanun', 'Universal law')} sub={L('maksimini ümumi qanun kimi istəyə bilərsənmi?', 'could you will your maxim as a universal law?')} />
      <Box x={450} y={20} w={220} h={78} title={L('İnsanlıq', 'Humanity')} sub={L('insanı heç vaxt sadəcə vasitə kimi işlətmə', 'never treat humanity merely as a means')} />
      <Box x={10} y={202} w={220} h={78} title={L('Muxtariyyət', 'Autonomy')} sub={L('ümumi qanunun qanunvericisi kimi hərəkət et', 'act as a legislator of universal law')} />
      <Box x={450} y={202} w={220} h={78} title={L('Məqsədlər səltənəti', 'Kingdom of ends')} sub={L('hər ağıllı iradə ideal birliyin üzvüdür', 'each rational will a member of an ideal community')} />
      <line x1={232} y1={70} x2={258} y2={115} className="dg-line thin" />
      <line x1={448} y1={70} x2={422} y2={115} className="dg-line thin" />
      <line x1={232} y1={232} x2={258} y2={185} className="dg-line thin" />
      <line x1={448} y1={232} x2={422} y2={185} className="dg-line thin" />
    </Frame>
  )
}

function Existence({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={240} title={L('Varlıq mahiyyətdən əvvəl gəlir', 'Existence precedes essence')}>
      <Box x={10} y={80} w={170} h={80} title={L('Varlıq', 'Existence')} sub={L('əvvəlcə varsan', 'first you exist')} />
      <Arrow x1={182} y1={120} x2={240} y2={120} />
      <Box x={243} y={60} w={190} h={120} title={L('Seçimlər', 'Choices')} sub={L('faktiklik (verilənlər) daxilində transsendensiya (aşma)', 'transcendence (going beyond) within facticity (the given)')} strong />
      <Arrow x1={435} y1={120} x2={493} y2={120} />
      <Box x={496} y={80} w={174} h={80} title={L('“Mahiyyət”', '“Essence”')} sub={L('kim olduğun — hazır deyil, qurulur', 'who you are — not given, made')} />
      <Label x={340} y={215} max={90} size={12} className="dg-sub" text={L('Azadlıq → məsuliyyət və narahatlıq; azadlığı və ya faktikliyi inkar etmək — “pis niyyət”', 'Freedom → responsibility and anxiety; denying freedom or facticity is “bad faith”')} />
    </Frame>
  )
}

function Mean({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={210} title={L('Orta yol: fəzilət iki ifrat arasında', 'The mean: virtue between two extremes')}>
      <line x1={40} y1={100} x2={640} y2={100} className="dg-line" />
      <circle cx={70} cy={100} r={7} className="dg-dot" />
      <circle cx={340} cy={100} r={11} className="dg-dot strong" />
      <circle cx={610} cy={100} r={7} className="dg-dot" />
      <Label x={70} y={66} text={L('Çatışmazlıq', 'Deficiency')} weight={600} />
      <Label x={70} y={134} text={L('qorxaqlıq', 'cowardice')} />
      <Label x={340} y={62} text={L('Fəzilət (orta)', 'Virtue (the mean)')} weight={700} />
      <Label x={340} y={138} text={L('cəsarət', 'courage')} weight={600} />
      <Label x={610} y={66} text={L('Artıqlıq', 'Excess')} weight={600} />
      <Label x={610} y={134} text={L('hədsiz cəsarət', 'rashness')} />
      <Label x={340} y={186} max={92} size={12} className="dg-sub" text={L('Orta riyazi orta deyil, “bizə nisbətən” orta-dır və onu praktik müdriklik (phronesis) tapır', 'The mean is not an arithmetic midpoint but a mean “relative to us”, found by practical wisdom (phronesis)')} />
    </Frame>
  )
}

function FourTruths({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  const path = [
    L('doğru baxış', 'right view'),
    L('doğru niyyət', 'right resolve'),
    L('doğru söz', 'right speech'),
    L('doğru əməl', 'right action'),
    L('doğru dolanışıq', 'right livelihood'),
    L('doğru səy', 'right effort'),
    L('doğru diqqət', 'right mindfulness'),
    L('doğru cəmlənmə', 'right concentration'),
  ]
  return (
    <Frame w={680} h={330} title={L('Dörd nəcib həqiqət və səkkizqat yol', 'The four noble truths and the eightfold path')}>
      <Box x={10} y={20} w={150} h={80} title={L('1. Əziyyət var', '1. There is suffering')} sub="dukkha" />
      <Arrow x1={162} y1={60} x2={180} y2={60} />
      <Box x={183} y={20} w={150} h={80} title={L('2. Onun mənşəyi', '2. Its origin')} sub={L('istək, yapışma', 'craving, clinging')} />
      <Arrow x1={335} y1={60} x2={353} y2={60} />
      <Box x={356} y={20} w={150} h={80} title={L('3. Sona çatması', '3. Its cessation')} sub="nirvana" />
      <Arrow x1={508} y1={60} x2={526} y2={60} />
      <Box x={529} y={20} w={141} h={80} title={L('4. Yol', '4. The path')} sub={L('orta yol', 'the middle way')} strong />
      <circle cx={340} cy={225} r={78} className="dg-wheel" />
      <circle cx={340} cy={225} r={14} className="dg-dot strong" />
      {path.map((label, i) => {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2
        const x = 340 + Math.cos(a) * 78
        const y = 225 + Math.sin(a) * 78
        const lx = 340 + Math.cos(a) * 112
        const ly = 225 + Math.sin(a) * 92
        return (
          <g key={i}>
            <line x1={340} y1={225} x2={x} y2={y} className="dg-line thin" />
            <Label x={lx} y={ly} text={label} max={14} size={11.5} anchor={Math.abs(Math.cos(a)) < 0.2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end'} />
          </g>
        )
      })}
    </Frame>
  )
}

function ReasonExperience({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={290} title={L('Rasionalizm və empirizm', 'Rationalism and empiricism')}>
      <Box x={10} y={20} w={250} h={110} title={L('Rasionalizm', 'Rationalism')} sub={L('bəzi biliklər intuisiya və deduksiya ilə, ya da fitri olaraq əldə edilir', 'some knowledge comes by intuition and deduction, or is innate')} />
      <Box x={420} y={20} w={250} h={110} title={L('Empirizm', 'Empiricism')} sub={L('bilik və anlayışların yeganə mənbəyi təcrübədir', 'experience is the only source of knowledge and concepts')} />
      <Label x={135} y={150} max={34} size={11.5} className="dg-sub" text={L('Dekart, Spinoza, Leybnis', 'Descartes, Spinoza, Leibniz')} />
      <Label x={545} y={150} max={34} size={11.5} className="dg-sub" text={L('Lokk, Yum, Rid', 'Locke, Hume, Reid')} />
      <Box x={180} y={180} w={320} h={92} title={L('Yumun “çəngəli”', 'Hume’s “fork”')} sub={L('ideyalar arası münasibətlər (riyaziyyat) ↔ fakt məsələləri (təcrübə)', 'relations of ideas (mathematics) ↔ matters of fact (experience)')} strong />
      <Label x={340} y={52} max={20} size={12} className="dg-sub" text={L('eyni sahə üzrə toqquşurlar', 'they clash only over the same subject area')} />
      <line x1={262} y1={75} x2={418} y2={75} className="dg-line thin" strokeDasharray="4 4" />
    </Frame>
  )
}

function Veil({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={270} title={L('İlkin vəziyyət və cəhalət pərdəsi', 'The original position and the veil of ignorance')}>
      <Box x={10} y={30} w={200} h={210} title={L('Pərdənin arxasında bilinmir', 'Unknown behind the veil')} sub={L('sinif, var-dövlət, irq, cins, istedad, öz həyat məqsədi', 'class, wealth, race, gender, talents, one’s own idea of the good')} />
      <rect x={232} y={30} width={16} height={210} rx={4} className="dg-veil" />
      <Arrow x1={250} y1={135} x2={300} y2={135} />
      <Box x={303} y={30} w={367} h={60} title={L('1. Bərabər əsas azadlıqlar', '1. Equal basic liberties')} />
      <Box x={303} y={105} w={367} h={60} title={L('2a. Ədalətli imkan bərabərliyi', '2a. Fair equality of opportunity')} />
      <Box x={303} y={180} w={367} h={60} title={L('2b. Fərq prinsipi: bərabərsizlik ən az imkanlıya ən çox fayda verməlidir', '2b. Difference principle: inequalities must benefit the least advantaged most')} strong max={50} />
    </Frame>
  )
}

function Transmission({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={280} title={L('Yunan fəlsəfəsinin ərəb dilində davamı və ötürülməsi', 'Greek philosophy continued in Arabic and passed on')}>
      <Box x={10} y={100} w={130} h={80} title={L('Aristotel, Platon', 'Aristotle, Plato')} sub={L('yunan mətnləri', 'Greek texts')} />
      <Arrow x1={142} y1={140} x2={166} y2={140} />
      <Box x={169} y={100} w={140} h={80} title={L('Fərabi', 'al-Farabi')} sub={L('“ikinci müəllim”, Bağdad', '“second master”, Baghdad')} />
      <Arrow x1={311} y1={140} x2={335} y2={140} />
      <Box x={338} y={100} w={140} h={80} title={L('İbn Sina', 'Ibn Sina')} sub={L('Buxara — İsfahan — Həmədan', 'Bukhara — Isfahan — Hamadan')} strong />
      <Arrow x1={480} y1={124} x2={516} y2={60} />
      <Arrow x1={480} y1={140} x2={516} y2={140} />
      <Arrow x1={480} y1={156} x2={516} y2={220} />
      <Box x={519} y={20} w={151} h={76} title={L('Bəhmənyar', 'Bahmanyar')} sub={L('tələbəsi; Kitab ət-Təhsil', 'student; Kitab al-Tahsil')} />
      <Box x={519} y={102} w={151} h={76} title={L('Tusi', 'al-Tusi')} sub={L('əl-İşarat şərhi', 'commentary on al-Isharat')} />
      <Box x={519} y={184} w={151} h={76} title={L('Latın Qərbi', 'The Latin West')} sub={L('XII əsrdən tərcümələr', 'translations from the 12th c.')} />
    </Frame>
  )
}

function GodArguments({ lang }: { lang: Lang }) {
  const L = (az: string, en: string) => tr(lang, { az, en })
  return (
    <Frame w={680} h={300} title={L('Din fəlsəfəsində əsas mübahisə xəritəsi', 'A map of the main debates in philosophy of religion')}>
      <Box x={250} y={10} w={180} h={56} title={L('Tanrı varmı?', 'Does God exist?')} strong />
      <line x1={340} y1={66} x2={110} y2={100} className="dg-line thin" />
      <line x1={340} y1={66} x2={340} y2={100} className="dg-line thin" />
      <line x1={340} y1={66} x2={570} y2={100} className="dg-line thin" />
      <Box x={10} y={100} w={200} h={70} title={L('Ontoloji', 'Ontological')} sub={L('Anselm, Dekart, Leybnis', 'Anselm, Descartes, Leibniz')} />
      <Box x={240} y={100} w={200} h={70} title={L('Kosmoloji', 'Cosmological')} sub={L('İbn Sina, Qəzali, Akvinalı Foma', 'Ibn Sina, al-Ghazali, Aquinas')} />
      <Box x={470} y={100} w={200} h={70} title={L('Teleoloji', 'Teleological')} sub={L('nizam və dizayn', 'order and design')} />
      <Box x={10} y={200} w={200} h={80} title={L('Şər problemi', 'Problem of evil')} sub={L('məntiqi və sübut əsaslı formalar', 'logical and evidential forms')} />
      <Box x={240} y={200} w={200} h={80} title={L('İman və ağıl', 'Faith and reason')} sub={L('fideizm, “islah olunmuş” epistemologiya', 'fideism, reformed epistemology')} />
      <Box x={470} y={200} w={200} h={80} title={L('Paskalın mərcı', 'Pascal’s wager')} sub={L('sübut yox, qərar arqumenti', 'a decision argument, not a proof')} />
    </Frame>
  )
}

const diagrams: Record<DiagramName, (props: { lang: Lang }) => ReactNode> = {
  'stoic-parts': StoicParts,
  utility: Utility,
  'kant-formulas': KantFormulas,
  existence: Existence,
  mean: Mean,
  'four-truths': FourTruths,
  'reason-experience': ReasonExperience,
  veil: Veil,
  transmission: Transmission,
  'god-arguments': GodArguments,
}

export function Diagram({ name, lang }: { name: DiagramName; lang: Lang }) {
  const D = diagrams[name]
  return <D lang={lang} />
}
