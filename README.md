# Fəlsəfə Yolu / Path of Philosophy

Fəlsəfə Yolu helps people explore fundamental questions, understand competing philosophical arguments, examine their own assumptions, and improve their ability to reason.

Three sections:

- **Suallar / Questions** — seven big questions (What should I do? Does God exist? Who am I? Am I free? …). Each question page connects positions, philosophers, schools, concepts, thought experiments, God arguments and a challenge.
- **Sına / Play** — **Fikrimə meydan oxu / Challenge my thinking** (state a position, check its strongest argument, find the weakest premise, answer the strongest objection and see the cost of your reply, think through a new case, reconsider, get a reflection summary), the **story** (the road actually splits) and **thought experiments**. Each keeps its own saved progress.
- **Öyrən / Learn** — schools, philosophers, **the question of God**, **reasoning lessons** (argument vs assertion, premises and conclusion, validity vs truth, hidden premises, counterexamples, objections and replies), a timeline and a glossary.

Copy is meant to be plain: the hard name of the idea comes after you have already lived the situation.

### Content rules

- Insight lines in the story are labelled: `kind: 'quote'` (authentic, translated), `'paraphrase'` (close to a real passage) or `'summary'` (our own wording — shown as "not a quotation"), always with a `source`.
- Challenges give every position its strongest argument and objection; every premise has a note, every reply states its cost. No position is presented as the right one.
- Names, works and dates must be real. `npm run check` enforces the structure (ids, notes per premise, both languages).

## Run

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Where to change things

- **Main story (branching, everyday life), seven chapters:**
  - `src/story.ts` — chapters I–IV (the map of every road is at the top of the file)
  - `src/aftermath.ts` — chapter V, one aftermath scene per chapter-IV scene (what the earlier choices did to people)
  - `src/eve.ts` — chapter VI, the evening before the meeting (all roads meet again)
  - `src/finale.ts` — chapter VII, the neighbourhood meeting
  - `src/epilogue.ts` — “a month later in the courtyard”, chosen from the recorded choices
  - `src/reflection.ts` — the look back after the ending (moments from the road, start vs. end)
  - Later scenes remember earlier choices with `memory` lines (`when` / `also` / `unless`, placed before or after the scene text). A choice can be offered only on some roads with `when` / `unless` on the choice. No new save fields: everything is read from the journal of choices, so older saves keep working.
- **Thought experiments:** `src/problems.ts` and `src/problems-more.ts` (each needs a photo in `src/photos.ts` or a drawing in `src/art.tsx`)
- **Saving / resuming:** `src/storage.ts` — separate progress per mode, plus God-page answers
- **Glossary (tap-to-explain words):** `src/glossary.ts` — add a term and it is underlined everywhere automatically
- **Photos and artworks:** `src/photos.ts` (credits) + the files in `public/photos/` — real images from Wikimedia Commons, stored locally so the site works on any host and offline (licences checked; credits on the *Sources* page, linked from the footer). Keep that page. To add a photo: put the file in `public/photos/…` and add an entry with its Commons page, author and licence.
- **Section backgrounds:** `src/backdrops.ts` decides which picture sits behind which section, its focal point and its treatment (`band` on a section's front page, `quiet` behind detail and reading pages, `ambient` behind the story and the thought experiments); `src/Backdrop.tsx` renders it, styles are in `design.css` §28. Files: `public/photos/bg/<key>-lg.webp` (desktop) and `<key>-sm.webp` (a crop around the subject, for phones) — only the current one is downloaded. The pictures are decorative images supplied for this project; their lettering was removed before use. To change a section's picture, replace both files and adjust its `pos` / `posSm` in `backdrops.ts`.
- **Illustrations (SVG):** `src/art.tsx` — shown when a photo can't load (offline); set `image: '<name>'` on a scene. Every scene of the main story, chapters V–VI included, now has a real photo
- **Learn (schools, philosophers, timeline):** `src/libraryData.ts` (content) and `src/Library.tsx` (pages)
- **The question of God:** `src/godData.ts` (views, arguments — keep it fair to every side) and `src/God.tsx` (pages)
- **Home page and play section:** `src/App.tsx`
- **Navigation:** `src/router.ts` — hash routes like `#/questions/self`, `#/play/challenge/free-will`, `#/play/experiments/p-cave`, `#/learn/reasoning/validity`, `#/learn/god/a/kalam`, `#/learn/p/kant` (old `#/library/…` links still work)
- **Logo:** `src/Logo.tsx` (in the app); `public/favicon.svg`, app icons and `public/brand/` (logo SVG/PNG for dark and light backgrounds) for use elsewhere
- **Endings and reading lists:** `src/endings.ts`
- **Scoring and contradiction:** `src/engine.ts`
- **UI strings (AZ/EN):** `src/copy.ts`
- **Big questions:** `src/questionData.ts` (content) and `src/Questions.tsx` (pages); shared link blocks in `src/Related.tsx`
- **Challenge my thinking:** one file per challenge in `src/challenges/` (types and rules in `types.ts`), the step flow in `src/Challenge.tsx`
- **Reasoning lessons:** `src/reasoningData.ts` and `src/Reasoning.tsx`
- **Ending critiques ("the strongest criticism of this road"):** `src/endingCritique.ts`
- **Progress for challenges and lessons:** `src/progress.ts` — its own key (`path-of-philosophy:thinking:v1`), never touches the story save

## Deploy (GitHub Pages)

Every push to `main` builds the site and publishes it through `.github/workflows/deploy.yml`.
One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**.
The site then lives at `https://<user>.github.io/<repo>/`. Paths are relative, so no extra config is needed.

## Design

The look lives in `src/design.css` ("ink and parchment"), loaded after `src/index.css` in `src/main.tsx`.
It only restyles: dark ink for browsing, warm parchment pages for long reading (story, insight card,
endings, detail pages, arguments, glossary), one bronze/gold accent and a restrained colour per school
(`data-school` attributes). Tokens for colour, type scale, spacing, radii, shadows and motion are at the
top of the file. Remove that one import to get the previous look back.

## Interaction and motion

One motion language (see section 20 of `src/design.css`): `--t-fast` for feedback (hover, press, focus),
`--t-med` for state changes (selection, tabs, disclosures), `--t-slow` for narrative moments (a new scene,
results). Motion is used only to say something — a choice was recorded, a consequence appeared, the
reader moved on — and `prefers-reduced-motion` switches it off (CSS rule in section 9; the short
"choice recorded" pause in `App.tsx` checks it too).

In the story: a chosen option is shown as selected for a moment, the insight card says what was
recorded, the side compass moves only after the card closes and marks the last change (+n, also
announced to screen readers), and focus moves to the new scene's title. The journal and the ending's
road list the user's own decisions. Endings show how close the result was and which rival tendencies
pulled against each other (`rivals` in `engine.ts`).

### Living scenes

`src/Living.tsx` and `src/motion.ts` (styles in section 24 of `src/design.css`):

- **The picture moves.** Photos drift slowly. Some scenes get weather on top of the picture: snow in the courtyard, dust in lamplight indoors, a flickering light on the stairs and in the shop at night. Inside the drawings, lamps breathe, stars twinkle, snow falls, steam rises and the phone ripples. The scene → weather map is `WEATHER` in `Living.tsx`.
- **The chapter name** rises over the picture once when a new chapter opens (main story only).
- **Scene text** arrives a paragraph at a time, then the choices one by one. This never blocks reading or clicking.
- **Remembered lines** (memory lines this player earned) are shown apart from the scene text, marked “From an earlier choice”. The engine returns them as `scene.recall` instead of merging them into the body; `fullText()` in `engine.ts` gives the merged text when it is needed.
- **The ending page:** the sections further down fade in as you scroll to them (or appear at once if you jump past them). The compass bars grow and the percentages count up when the compass comes into view.
- **Reduced motion:** weather and the chapter name are hidden, nothing drifts or loops, nothing waits to be revealed, and numbers show their final value at once.

## The philosophy journey

`#/journey` is a map laid over the existing content, not a parallel system:

- `src/journeyData.ts` holds the content: five journeys and nine chapters. Each chapter has a question, an opening situation, **core steps** (links to existing pages: a big question, a thought experiment, the story, a challenge, a lesson), optional steps, an ending (the tension left open, positions to weigh, the question that leads on), and a journal prompt. Seven chapters form the recommended main path; two are optional side roads (`branchOf`). Prerequisites (`after`) are used only where a chapter builds on another.
- `src/journeyLogic.ts` holds the rules, as pure functions:
  - a chapter is complete when all its core steps are done — no "right answer" is needed;
  - completion is saved with a time, so restarting a game never undoes it;
  - recommendations go: an unfinished chapter first, then the next open main-path chapter, then a side road;
  - milestones never claim to know what the user believes.
- `src/Journey.tsx` holds the screens: the journey home (current chapter, Continue, progress, one side road, recent notes, milestones), the map, the chapter page, the journal, and a gentle "chapter complete" notice.
- **Saving:** progress and the journal live in the same browser storage as challenges and lessons (`path-of-philosophy:thinking:v1`, new optional fields: `steps`, `completed`, `seenEndings`, `notes`, `noteDrafts`). There is no backend. Older saves load unchanged, and earlier exploration counts toward chapters. Typed reflections are kept as drafts until saved, so leaving the page loses nothing.
- **Checks:** `npm run check` verifies every journey id and prerequisite, and simulates a new user following the recommendations through all chapters.

## Check the story

```bash
npm run check
```

Finds broken `next` links, missing AZ/EN text and unreachable scenes, then walks every road through the main story (about 5,100 of them) and prints how often each ending comes up. On every road it checks that the chapters come in order I → VII, that each scene offers at least two choices, and that the road ends with at least one “a month later” line; across all roads, that every choice, memory line and epilogue line actually appears somewhere, that every ending is reached, and that a player who keeps leaning towards one school reaches that school’s ending. It also checks the God section's links, that every insight has a source label, every question/challenge/lesson link and id, notes per premise and costs per reply, and that no two code files differ only in letter case (that breaks Windows).

## Memory lines

A scene can have `memory`: lines that show up only if the player picked one of the listed choices earlier (`when`; optionally also one of `also`, and none of `unless`). `at: 'end'` puts the line after the scene text instead of before it. Chapters V–VII use this so that people react to what you actually did; the first answer of the morning comes back in chapter VI.

Each choice carries `weights` (which school it feeds), an `insight` (quote + explanation), and an `echo` (what the path remembers next).
