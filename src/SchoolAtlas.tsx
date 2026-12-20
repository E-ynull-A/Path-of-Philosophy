import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { SchoolIcon } from "./art";
import { absolute } from "./assetUrl";
import {
  eraOrder,
  fold,
  MAX_COMPARE,
  regions,
  subjects,
  type Region,
} from "./atlasData";
import {
  setSchoolCompare,
  toggleCompare,
  useSchoolCompare,
} from "./compareSelection";
import { at, db, lib, sc, t } from "./copy";
import {
  eras,
  findSchool,
  libSchools,
  type Era,
  type LibSchool,
  type LibSchoolId,
} from "./libraryData";
import { personPhotos } from "./photos";
import { isSaved, withSavedToggled, type Progress } from "./progress";
import { questions, type QuestionId } from "./questionData";
import { go, href } from "./router";
import {
  erasOf,
  face,
  kindLabel,
  kindOf,
  periodLabel,
  regionsOf,
  schoolHaystack,
  subjectsOfSchool,
} from "./schoolData";
import { faceThumb, roomFor, stages } from "./schoolShowcase";
import type { Lang, School } from "./types";

/*
 * Learn → Schools (#/learn): every school record as a large slide in a
 * carousel the reader moves through at their own pace, a strip of all schools
 * under it, and a comparison of two or three schools (#/learn/schools/compare/…).
 * “Explore the school” opens its full article page (#/learn/schools/<id>).
 * Search and filters narrow the carousel itself. All words come from the app's
 * content (schoolData.ts); the pictures from schoolShowcase.ts.
 */

type Filters = {
  query: string;
  period: Era | "";
  subject: QuestionId | "";
  region: Region | "";
};
const EMPTY: Filters = { query: "", period: "", subject: "", region: "" };
const FILTER_KEY = "path-of-philosophy:school-filters";
const FEATURE_KEY = "path-of-philosophy:school-featured";

function load<T>(key: string, fallback: T, check: (value: unknown) => T): T {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? check(JSON.parse(raw)) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // fine: only remembered for this visit
  }
}

function cleanFilters(value: unknown): Filters {
  if (!value || typeof value !== "object") return EMPTY;
  const v = value as Record<string, unknown>;
  return {
    query: typeof v.query === "string" ? v.query.slice(0, 80) : "",
    period: eraOrder.includes(v.period as Era) ? (v.period as Era) : "",
    subject:
      typeof v.subject === "string" && v.subject in subjects
        ? (v.subject as QuestionId)
        : "",
    region: regions.some((r) => r.id === v.region) ? (v.region as Region) : "",
  };
}

function matches(school: LibSchool, f: Filters): boolean {
  if (f.period && !erasOf(school).includes(f.period)) return false;
  if (f.subject && !subjectsOfSchool(school).includes(f.subject)) return false;
  if (f.region && !regionsOf(school).includes(f.region)) return false;
  const q = fold(f.query.trim());
  return (
    !q || q.split(/\s+/).every((word) => schoolHaystack(school).includes(word))
  );
}

function periodText(school: LibSchool, lang: Lang): string {
  const p = periodLabel(school);
  if (!p) return "";
  return p.to ? `${t(lang, p.from)} — ${t(lang, p.to)}` : t(lang, p.from);
}

const pad = (n: number) => String(n).padStart(2, "0");

function Icon({
  name,
}: {
  name:
    | "bookmark"
    | "scale"
    | "close"
    | "search"
    | "arrow"
    | "left"
    | "right"
    | "filter"
    | "check";
}) {
  const paths: Record<string, ReactNode> = {
    bookmark: <path d="M7 3.5h10v17l-5-4-5 4z" />,
    scale: (
      <path d="M12 4v16M8 20h8M5 8h14M7 8l-3 6a3 3 0 0 0 6 0zM17 8l-3 6a3 3 0 0 0 6 0z" />
    ),
    close: <path d="M6 6l12 12M18 6 6 18" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    arrow: <path d="M5 12h13M13 7l5 5-5 5" />,
    left: <path d="M15 5l-7 7 7 7" />,
    right: <path d="M9 5l7 7-7 7" />,
    filter: <path d="M4 6h16M7 12h10M10 18h4" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      className="atlas-icon"
    >
      {paths[name]}
    </svg>
  );
}

// ───────────────────────────────────────── carousel

function preload(src: string) {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
}

const portraitOf = (school: LibSchool) => {
  const person = face(school);
  return person && personPhotos[person.id]
    ? { person, src: personPhotos[person.id].src }
    : undefined;
};

/** The picture side of a slide: the school's scene, and its representative's portrait in an arched frame. */
function Scene({
  school,
  lang,
  out = false,
}: {
  school: LibSchool;
  lang: Lang;
  out?: boolean;
}) {
  const stage = stages[school.id];
  const portrait = portraitOf(school);
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`sch-scene${out ? " out" : ""}`}
      aria-hidden={out || undefined}
    >
      <span
        className="sch-room"
        style={{
          backgroundImage: `url("${absolute(roomFor(stage))}")`,
          backgroundPosition: stage.roomPos,
        }}
      />
      <span className="sch-frame">
        {portrait && !failed ? (
          <img
            src={portrait.src}
            alt={t(lang, portrait.person.name)}
            decoding="async"
            style={{ objectPosition: stage.facePos }}
            onError={() => setFailed(true)}
          />
        ) : (
          <SchoolIcon school={school.id} size={72} />
        )}
      </span>
    </div>
  );
}

function StripFace({ school }: { school: LibSchool }) {
  const src = faceThumb(face(school)?.id);
  const [failed, setFailed] = useState(false);
  return (
    <span className="sch-thumb" aria-hidden="true">
      {src && !failed ? (
        <img
          src={src}
          alt=""
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <SchoolIcon school={school.id} size={22} />
      )}
    </span>
  );
}

function Showcase({
  list,
  school,
  lang,
  saved,
  comparing,
  compareFull,
  onSelect,
  onExplore,
  onSave,
  onCompare,
}: {
  list: LibSchool[];
  school: LibSchool;
  lang: Lang;
  saved: boolean;
  comparing: boolean;
  compareFull: boolean;
  onSelect: (id: LibSchoolId) => void;
  onExplore: () => void;
  onSave: () => void;
  onCompare: () => void;
}) {
  const n = list.length;
  const index = Math.max(0, list.indexOf(school));
  const name = t(lang, school.name);
  // the previous slide's picture stays underneath and fades out (a crossfade, not a slide)
  const [shown, setShown] = useState<LibSchoolId>(school.id);
  const [previous, setPrevious] = useState<LibSchoolId | null>(null);
  if (shown !== school.id) {
    setPrevious(shown);
    setShown(school.id);
  }
  const before =
    previous && previous !== school.id ? findSchool(previous) : undefined;
  const strip = useRef<HTMLDivElement>(null);
  const focusTab = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const step = (d: number) => onSelect(list[(index + d + n) % n].id);

  // only this slide's pictures are loaded; the neighbours' are fetched ahead of time
  useEffect(() => {
    if (n < 2) return;
    for (const d of [1, -1]) {
      const next = list[(index + d + n) % n];
      preload(absolute(roomFor(stages[next.id])));
      const portrait = portraitOf(next);
      if (portrait) preload(portrait.src);
    }
  }, [index, n, list]);

  // keep the chosen school visible in the strip (the strip scrolls sideways; the page does not move)
  useEffect(() => {
    const box = strip.current;
    const el = box?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!box || !el) return;
    const smooth = !window.matchMedia?.("(prefers-reduced-motion: reduce)")
      .matches;
    const behavior: ScrollBehavior = smooth ? "smooth" : "auto";
    if (el.offsetLeft < box.scrollLeft)
      box.scrollTo({ left: el.offsetLeft - 8, behavior });
    else if (el.offsetLeft + el.offsetWidth > box.scrollLeft + box.clientWidth)
      box.scrollTo({
        left: el.offsetLeft + el.offsetWidth - box.clientWidth + 8,
        behavior,
      });
    if (focusTab.current) {
      focusTab.current = false;
      el.focus({ preventScroll: true });
    }
  }, [school.id]);

  function onKey(event: ReactKeyboardEvent<HTMLElement>) {
    const target = event.target as HTMLElement;
    if (
      /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName) ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const k = event.key;
    const to =
      k === "ArrowRight"
        ? (index + 1) % n
        : k === "ArrowLeft"
          ? (index - 1 + n) % n
          : k === "Home"
            ? 0
            : k === "End"
              ? n - 1
              : null;
    if (to === null || n < 2) return;
    event.preventDefault();
    focusTab.current = !!target.closest(".sch-strip");
    onSelect(list[to].id);
  }

  function onTouchStart(event: ReactTouchEvent) {
    const p = event.touches[0];
    touch.current = p ? { x: p.clientX, y: p.clientY } : null;
  }

  function onTouchEnd(event: ReactTouchEvent) {
    const start = touch.current;
    const p = event.changedTouches[0];
    touch.current = null;
    if (!start || !p || n < 2) return;
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4)
      step(dx < 0 ? 1 : -1);
  }

  return (
    <section
      className="sch-show"
      aria-roledescription={t(lang, sc.carouselRole)}
      aria-label={t(lang, sc.carousel)}
      onKeyDown={onKey}
    >
      <p className="sr-only" id="sch-keys">
        {t(lang, sc.keysHint)}
      </p>
      <div
        className="sch-stage"
        id="sch-slide"
        role="tabpanel"
        aria-label={t(lang, sc.slideLabel(index + 1, n, name))}
        aria-describedby="sch-keys"
        tabIndex={0}
        data-school={school.id}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {before && (
          <Scene key={`out-${before.id}`} school={before} lang={lang} out />
        )}
        <Scene key={school.id} school={school} lang={lang} />
        <div className="sch-copy" key={`copy-${school.id}`}>
          <p className="sch-kicker">
            {t(lang, kindLabel[kindOf(school)])}
            {periodText(school, lang) && (
              <>
                <span aria-hidden="true"> · </span>
                {periodText(school, lang)}
              </>
            )}
          </p>
          <h2 id="sch-name" className={name.length > 22 ? "long" : undefined}>
            {name}
          </h2>
          <p className="sch-lead">{t(lang, school.tagline)}</p>
          <ul className="sch-points" aria-label={t(lang, sc.keyIdeas)}>
            {school.ideas.slice(0, 3).map((idea) => (
              <li key={idea.az}>{t(lang, idea)}</li>
            ))}
          </ul>
          <div className="sch-actions">
            <a
              className="sch-cta"
              href={href.school(school.id)}
              onClick={(event) => {
                if (
                  event.button !== 0 ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                onExplore();
              }}
            >
              {t(lang, sc.explore)} <Icon name="arrow" />
            </a>
            <button
              type="button"
              className={`sch-add${comparing ? " on" : ""}`}
              aria-pressed={comparing}
              disabled={!comparing && compareFull}
              title={
                !comparing && compareFull
                  ? t(lang, sc.compareFull)
                  : t(
                      lang,
                      comparing ? sc.compareRemove(name) : sc.compareAdd(name),
                    )
              }
              onClick={onCompare}
            >
              <Icon name={comparing ? "check" : "scale"} />
              {t(lang, comparing ? sc.inCompare : sc.addCompare)}
              <span className="sr-only">: {name}</span>
            </button>
            <button
              type="button"
              className={`sch-keep${saved ? " on" : ""}`}
              aria-pressed={saved}
              aria-label={t(
                lang,
                saved ? at.saveRemove(name) : at.saveAdd(name),
              )}
              title={t(lang, saved ? db.savedOn : db.save)}
              onClick={onSave}
            >
              <Icon name="bookmark" />
            </button>
          </div>
        </div>
        {n > 1 && (
          <>
            <button
              type="button"
              className="sch-arrow prev"
              aria-controls="sch-slide"
              aria-label={t(lang, sc.prev)}
              onClick={() => step(-1)}
            >
              <Icon name="left" />
            </button>
            <button
              type="button"
              className="sch-arrow next"
              aria-controls="sch-slide"
              aria-label={t(lang, sc.next)}
              onClick={() => step(1)}
            >
              <Icon name="right" />
            </button>
          </>
        )}
      </div>

      <div
        className="sch-strip"
        role="tablist"
        aria-label={t(lang, sc.strip)}
        ref={strip}
      >
        {list.map((s) => {
          const on = s === school;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              data-id={s.id}
              aria-selected={on}
              aria-controls="sch-slide"
              tabIndex={on ? 0 : -1}
              className={on ? "on" : ""}
              onClick={() => onSelect(s.id)}
            >
              <StripFace school={s} />
              <span>{t(lang, s.name)}</span>
            </button>
          );
        })}
      </div>

      <div className="sch-progress">
        <span className="sch-track" aria-hidden="true">
          <span
            className="sch-fill"
            style={{ "--p": `${((index + 1) / n) * 100}%` } as CSSProperties}
          />
        </span>
        <p className="sch-count" aria-live="polite" aria-atomic="true">
          <span className="sr-only">
            {t(lang, sc.position)}: {name},{" "}
          </span>
          {pad(index + 1)} / {pad(n)}
        </p>
      </div>
    </section>
  );
}

// ───────────────────────────────────────── comparison panel

const SUGGESTED: LibSchoolId[] = ["stoic", "utilitarian", "kantian"];

function CompareBar({ ids, lang }: { ids: string[]; lang: Lang }) {
  const chosen = ids
    .map((x) => findSchool(x))
    .filter((s): s is LibSchool => !!s);
  const suggested = SUGGESTED.map((x) => findSchool(x)).filter(
    (s): s is LibSchool => !!s,
  );
  return (
    <section
      className={`sch-compare${chosen.length ? "" : " calm"}`}
      id="sch-compare"
      aria-labelledby="sch-compare-h"
    >
      <span
        className="sch-compare-art"
        aria-hidden="true"
        style={
          {
            "--sch-art": `url("${absolute("photos/dash/compare.webp")}")`,
          } as CSSProperties
        }
      />
      <div className="sch-compare-head">
        <h3 id="sch-compare-h">{t(lang, sc.compareTitle)}</h3>
        <p>
          {chosen.length
            ? t(lang, sc.selected(chosen.length))
            : t(lang, sc.invite)}
        </p>
      </div>
      {chosen.length > 0 ? (
        <ul className="sch-compare-list">
          {chosen.map((s) => (
            <li key={s.id}>
              <SchoolIcon school={s.id} size={20} />
              <span>{t(lang, s.name)}</span>
              <button
                type="button"
                onClick={() => setSchoolCompare(ids.filter((x) => x !== s.id))}
                aria-label={t(lang, sc.compareRemove(t(lang, s.name)))}
              >
                <Icon name="close" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <a
          className="sch-suggest"
          href={href.compareSchools(SUGGESTED)}
          onClick={() => setSchoolCompare(SUGGESTED)}
        >
          {t(
            lang,
            sc.suggest(suggested.map((s) => t(lang, s.name)).join(", ")),
          )}{" "}
          →
        </a>
      )}
      {chosen.length > 0 && (
        <div className="sch-compare-actions">
          {chosen.length >= 2 ? (
            <a
              className="tray-go"
              href={href.compareSchools(chosen.map((s) => s.id))}
            >
              {t(lang, sc.start)} <Icon name="arrow" />
            </a>
          ) : (
            <span className="tray-go off">{t(lang, sc.pickOneMore)}</span>
          )}
          <button
            type="button"
            className="tray-clear"
            onClick={() => setSchoolCompare([])}
          >
            {t(lang, at.trayClear)}
          </button>
        </div>
      )}
    </section>
  );
}

// ───────────────────────────────────────── the page

export default function SchoolAtlas({
  lang,
  lean,
  progress,
  setProgress,
}: {
  lang: Lang;
  lean: School | null;
  progress: Progress;
  setProgress: (update: (progress: Progress) => Progress) => void;
}) {
  const [filters, setFilters] = useState<Filters>(() =>
    load(FILTER_KEY, EMPTY, cleanFilters),
  );
  const [featured, setFeatured] = useState<LibSchoolId>(() =>
    load(FEATURE_KEY, "stoic" as LibSchoolId, (v) =>
      findSchool(String(v)) ? (v as LibSchoolId) : "stoic",
    ),
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; n: number } | null>(null);
  const compare = useSchoolCompare();
  const leanSchool = lean ? findSchool(lean) : undefined;

  const list = useMemo(
    () => libSchools.filter((s) => matches(s, filters)),
    [filters],
  );
  const featuredSchool = findSchool(featured) ?? libSchools[0];
  // when the filters leave out the school on show, the first school that matches takes its place
  if (list.length && !list.includes(featuredSchool)) setFeatured(list[0].id);
  const current = list.includes(featuredSchool) ? featuredSchool : list[0];

  useEffect(() => save(FILTER_KEY, filters), [filters]);
  useEffect(() => save(FEATURE_KEY, featured), [featured]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const set = (patch: Partial<Filters>) =>
    setFilters((f) => ({ ...f, ...patch }));
  const reset = () => setFilters(EMPTY);

  type Active = { key: keyof Filters; label: string };
  const active: Active[] = [];
  if (filters.period)
    active.push({
      key: "period",
      label: t(lang, eras.find((e) => e.id === filters.period)!.name),
    });
  if (filters.subject)
    active.push({ key: "subject", label: t(lang, subjects[filters.subject]) });
  if (filters.region)
    active.push({
      key: "region",
      label: t(lang, regions.find((r) => r.id === filters.region)!.name),
    });
  if (filters.query.trim())
    active.push({ key: "query", label: `“${filters.query.trim()}”` });
  const activeFilters = active.filter((a) => a.key !== "query").length;

  // "Explore the school" opens its full article page; the carousel keeps this school on show for the way back
  function open(id: LibSchoolId) {
    setFeatured(id);
    go(href.school(id));
  }

  function toggleSave(school: LibSchool) {
    const key = `school:${school.id}`;
    const was = isSaved(progress, key);
    setProgress((p) => withSavedToggled(p, key));
    const name = t(lang, school.name);
    setToast((old) => ({
      text: t(lang, was ? at.unsavedToast(name) : at.savedToast(name)),
      n: (old?.n ?? 0) + 1,
    }));
  }

  return (
    <section className="schools" aria-label={t(lang, sc.title)}>
      <div className="sch-discover">
        <label className="atlas-search sch-search">
          <Icon name="search" />
          <span className="sr-only">{t(lang, sc.searchLabel)}</span>
          <input
            type="search"
            value={filters.query}
            placeholder={t(lang, sc.search)}
            onChange={(event) => set({ query: event.target.value })}
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => set({ query: "" })}
              aria-label={t(lang, at.clearSearch)}
            >
              <Icon name="close" />
            </button>
          )}
        </label>
        <button
          type="button"
          className={`sch-filter-btn${filtersOpen ? " open" : ""}`}
          aria-expanded={filtersOpen}
          aria-controls="sch-filters"
          onClick={() => setFiltersOpen((o) => !o)}
        >
          <Icon name="filter" />
          {t(lang, sc.filters)}
          {activeFilters > 0 && (
            <span className="atlas-n">{activeFilters}</span>
          )}
        </button>
        <p className="atlas-results sch-results" aria-live="polite">
          {t(lang, at.results(list.length))}
        </p>
      </div>

      <div className="sch-filters" id="sch-filters" hidden={!filtersOpen}>
        <label className="atlas-select">
          <span className="sch-filter-label">{t(lang, sc.period)}</span>
          <select
            value={filters.period}
            onChange={(event) =>
              set({ period: event.target.value as Era | "" })
            }
          >
            <option value="">{t(lang, sc.anyPeriod)}</option>
            {eras.map((e) => (
              <option key={e.id} value={e.id}>
                {t(lang, e.name)} (
                {libSchools.filter((s) => erasOf(s).includes(e.id)).length})
              </option>
            ))}
          </select>
        </label>
        <label className="atlas-select">
          <span className="sch-filter-label">{t(lang, sc.subject)}</span>
          <select
            value={filters.subject}
            onChange={(event) =>
              set({ subject: event.target.value as QuestionId | "" })
            }
          >
            <option value="">{t(lang, at.anySubject)}</option>
            {questions.map((q) => (
              <option key={q.id} value={q.id}>
                {t(lang, subjects[q.id])} ({q.schools.length})
              </option>
            ))}
          </select>
        </label>
        <label className="atlas-select">
          <span className="sch-filter-label">{t(lang, sc.region)}</span>
          <select
            value={filters.region}
            onChange={(event) =>
              set({ region: event.target.value as Region | "" })
            }
          >
            <option value="">{t(lang, at.anyRegion)}</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>
                {t(lang, r.name)} (
                {libSchools.filter((s) => regionsOf(s).includes(r.id)).length})
              </option>
            ))}
          </select>
        </label>
      </div>

      {active.length > 0 && (
        <div className="atlas-active">
          {active.map((item) => (
            <button
              key={item.key}
              type="button"
              className="atlas-chip"
              onClick={() => set({ [item.key]: "" } as Partial<Filters>)}
              aria-label={t(lang, at.removeFilter(item.label))}
            >
              {item.label} <Icon name="close" />
            </button>
          ))}
          <button type="button" className="atlas-reset" onClick={reset}>
            {t(lang, at.reset)}
          </button>
        </div>
      )}

      {current ? (
        <Showcase
          list={list}
          school={current}
          lang={lang}
          saved={isSaved(progress, `school:${current.id}`)}
          comparing={compare.includes(current.id)}
          compareFull={compare.length >= MAX_COMPARE}
          onSelect={setFeatured}
          onExplore={() => open(current.id)}
          onSave={() => toggleSave(current)}
          onCompare={() => setSchoolCompare(toggleCompare(compare, current.id))}
        />
      ) : (
        <div className="sch-show sch-none atlas-empty" role="status">
          <p>{t(lang, sc.none)}</p>
          <p className="muted">{t(lang, at.noneHint)}</p>
          <button type="button" className="atlas-reset" onClick={reset}>
            {t(lang, at.reset)}
          </button>
        </div>
      )}

      <CompareBar ids={compare} lang={lang} />

      {leanSchool && (
        <a className="lean" href={href.school(leanSchool.id)}>
          <span className="lean-icon">
            <SchoolIcon school={leanSchool.id} size={26} />
          </span>
          <span>
            <span className="label">{t(lang, lib.yourLean)}</span>
            <span className="lean-text">
              {t(lang, lib.yourLeanBody)}{" "}
              <strong>{t(lang, leanSchool.name)}</strong>
            </span>
          </span>
          <span className="lean-arrow">→</span>
        </a>
      )}

      <p
        className={`atlas-toast${toast ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast?.text}
      </p>
    </section>
  );
}
