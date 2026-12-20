// Checks the story for broken links and missing translations,
// then walks every road through the main story and counts the endings.
// Run: npm run check
import { readdirSync } from 'node:fs'
import { createServer } from 'vite'

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

let failed = false
const fail = (message) => {
  failed = true
  console.error('  ✗ ' + message)
}

// File names that differ only in upper/lower case break on Windows and macOS.
console.log('File names')
{
  const seen = new Map()
  // Code files are imported without extension, so Foo.tsx and foo.ts collide.
  // A folder counts too: './foo' can mean foo.tsx or foo/index.ts.
  for (const entry of readdirSync('src', { withFileTypes: true }).filter((e) => e.isDirectory() || /\.(ts|tsx|js|jsx)$/.test(e.name))) {
    const name = entry.isDirectory() ? `${entry.name}/` : entry.name
    const key = entry.name.replace(/\.[^.]+$/, '').toLowerCase()
    if (seen.has(key)) fail(`src/${seen.get(key)} and src/${name} differ only in letter case`)
    seen.set(key, name)
  }
  if (!failed) console.log('  ✓ no case clashes')
}

try {
  const { scenes } = await server.ssrLoadModule('/src/story.ts')
  const { problemScenes, problemMetas } = await server.ssrLoadModule('/src/problems.ts')
  const engine = await server.ssrLoadModule('/src/engine.ts')

  const all = [...scenes, ...problemScenes]
  const ids = new Set(all.map((scene) => scene.id))
  const choiceIds = new Set(all.flatMap((scene) => scene.choices.map((choice) => choice.id)))
  const special = new Set(['ending', 'problems-hub'])

  console.log('Links and text')
  const seenScene = new Set()
  const seenChoice = new Set()
  const checkText = (where, text) => {
    if (!text || !text.az?.trim() || !text.en?.trim()) fail(`${where}: missing AZ or EN text`)
  }
  for (const scene of all) {
    if (seenScene.has(scene.id)) fail(`duplicate scene id "${scene.id}"`)
    seenScene.add(scene.id)
    checkText(`${scene.id}.title`, scene.title)
    checkText(`${scene.id}.body`, scene.body)
    for (const line of scene.memory ?? []) {
      checkText(`${scene.id}.memory`, line.text)
      for (const id of line.when) {
        if (!choiceIds.has(id)) fail(`${scene.id}.memory refers to unknown choice "${id}"`)
      }
    }
    for (const choice of scene.choices) {
      if (seenChoice.has(choice.id)) fail(`duplicate choice id "${choice.id}"`)
      seenChoice.add(choice.id)
      if (!ids.has(choice.next) && !special.has(choice.next)) {
        fail(`${scene.id} → ${choice.id} points to missing scene "${choice.next}"`)
      }
      checkText(`${choice.id}.text`, choice.text)
      if (!choice.skipInsight) {
        checkText(`${choice.id}.quote`, choice.insight.quote)
        checkText(`${choice.id}.explain`, choice.insight.explain)
        checkText(`${choice.id}.echo`, choice.echo)
      }
      for (const school of Object.keys(choice.weights)) {
        if (!engine.SCHOOLS.includes(school)) fail(`${choice.id} has unknown school "${school}"`)
      }
    }
  }
  for (const meta of problemMetas) {
    if (!ids.has(meta.id)) fail(`problem "${meta.id}" has no scene`)
  }
  if (!failed) console.log(`  ✓ ${all.length} scenes, ${choiceIds.size} choices`)

  // Every { az, en } pair anywhere inside `value` must have both languages.
  const deepText = (where, value) => {
    if (Array.isArray(value)) return value.forEach((item, i) => deepText(`${where}[${i}]`, item))
    if (!value || typeof value !== 'object') return
    if (typeof value.az === 'string' || typeof value.en === 'string') {
      if (!value.az?.trim() || !value.en?.trim()) fail(`${where}: missing AZ or EN text`)
      return
    }
    for (const [key, item] of Object.entries(value)) deepText(`${where}.${key}`, item)
  }
  console.log('Every road through the main story')
  const { epilogue } = await server.ssrLoadModule('/src/epilogue.ts')
  const { endings: endingList } = await server.ssrLoadModule('/src/endings.ts')
  const endings = {}
  const visited = new Set()
  const taken = new Set()
  const memoryShown = new Set()
  const epilogueShown = new Set()
  const stepsSeen = new Set()
  let roads = 0
  // Walks every road. Along the way it checks that each scene the player can
  // reach offers at least two choices, that chapters come in order I → VII,
  // and records which choices, memory lines and epilogue lines ever appear.
  const walk = (state, depth, steps) => {
    if (depth > 40) return fail(`road too long near "${state.sceneId}"`)
    if (state.sceneId === 'ending') {
      roads++
      const ending = engine.resolveEnding(state).id
      endings[ending] = (endings[ending] ?? 0) + 1
      const key = steps.join('')
      if (!stepsSeen.has(key)) {
        stepsSeen.add(key)
        if (key !== '1234567') fail(`a road passes the chapters as ${key}, not 1234567`)
      }
      const picked = engine.pickedChoices(state)
      let lines = 0
      epilogue.forEach((line, i) => {
        if (engine.holds(line, picked)) {
          epilogueShown.add(i)
          lines++
        }
      })
      if (lines === 0) fail(`a road ends with no "a month later" line (${[...picked].join(', ')})`)
      return
    }
    const raw = all.find((scene) => scene.id === state.sceneId)
    const scene = engine.getScene(state.sceneId, state)
    if (!scene || !raw) return fail(`missing scene "${state.sceneId}"`)
    visited.add(scene.id)
    if (scene.choices.length < 2) fail(`"${scene.id}" offers only ${scene.choices.length} choice(s) on some road`)
    const picked = engine.pickedChoices(state)
    ;(raw.memory ?? []).forEach((line, i) => {
      if (engine.holds(line, picked)) memoryShown.add(`${raw.id}#${i}`)
    })
    for (const choice of scene.choices) {
      taken.add(choice.id)
      let next = engine.applyChoice(state, choice.id)
      if (next.pendingInsight) next = engine.dismissInsight(next)
      walk(next, depth + 1, [...steps, scene.step])
    }
  }
  walk(engine.createGame('main'), 0, [])
  const unreachable = scenes.filter((scene) => !visited.has(scene.id)).map((scene) => scene.id)
  if (unreachable.length) fail(`unreachable scenes: ${unreachable.join(', ')}`)
  for (const scene of scenes) {
    for (const choice of scene.choices) if (!taken.has(choice.id)) fail(`choice "${choice.id}" is never offered on any road`)
    ;(scene.memory ?? []).forEach((line, i) => {
      if (!memoryShown.has(`${scene.id}#${i}`)) fail(`${scene.id}: memory line ${i + 1} (${line.when.join(', ')}) never appears on any road`)
    })
  }
  epilogue.forEach((line, i) => {
    for (const id of [...line.when, ...(line.also ?? []), ...(line.unless ?? [])]) {
      if (!choiceIds.has(id)) fail(`epilogue line ${i + 1} refers to unknown choice "${id}"`)
    }
    deepText(`epilogue line ${i + 1}`, line.text)
    if (!epilogueShown.has(i)) fail(`epilogue line ${i + 1} (${line.when.join(', ')}) never appears on any road`)
  })
  for (const ending of endingList) {
    deepText(`ending ${ending.id}`, { title: ending.title, body: ending.body, question: ending.question })
    if (!endings[ending.id]) fail(`ending "${ending.id}" is never reached`)
  }
  // A player who always picks what leans most towards one school should end there.
  for (const school of engine.SCHOOLS) {
    const reached = new Set()
    const lean = (state) => {
      if (state.sceneId === 'ending') return reached.add(engine.resolveEnding(state).id)
      const scene = engine.getScene(state.sceneId, state)
      const best = Math.max(...scene.choices.map((choice) => choice.weights[school] ?? 0))
      for (const choice of scene.choices.filter((item) => (item.weights[school] ?? 0) === best)) {
        let next = engine.applyChoice(state, choice.id)
        if (next.pendingInsight) next = engine.dismissInsight(next)
        lean(next)
      }
    }
    lean(engine.createGame('main'))
    if (reached.size !== 1 || !reached.has(school)) fail(`always leaning ${school} ends in: ${[...reached].join(', ')}`)
  }
  console.log(`  ${roads} different roads; every choice, memory line and epilogue line appears on at least one.`)
  if (!failed) console.log('  ✓ a player who keeps leaning one way reaches that school’s ending, for all six schools')
  console.log('  Endings:')
  for (const [id, count] of Object.entries(endings).sort((a, b) => b[1] - a[1])) {
    console.log(`    ${id.padEnd(12)} ${String(count).padStart(5)}  ${((count / roads) * 100).toFixed(1)}%`)
  }

  console.log('The question of God')
  const god = await server.ssrLoadModule('/src/godData.ts')
  const { findPhilosopher } = await server.ssrLoadModule('/src/libraryData.ts')
  const argIds = new Set(god.args.map((arg) => arg.id))
  const textOk = (where, text) => {
    if (!text?.az?.trim() || !text?.en?.trim()) fail(`${where}: missing az/en text`)
  }
  const godBefore = failed
  for (const view of god.views) {
    for (const key of ['name', 'short', 'def', 'traditions', 'evil', 'think']) textOk(`view ${view.id}.${key}`, view[key])
    for (const id of view.args) if (!argIds.has(id)) fail(`view ${view.id} links unknown argument "${id}"`)
    for (const item of view.thinkers) if (item.person && !findPhilosopher(item.person)) fail(`view ${view.id}: unknown person "${item.person}"`)
    if (!view.strengths.length || !view.weaknesses.length) fail(`view ${view.id}: needs strengths and weaknesses`)
  }
  for (const arg of god.args) {
    for (const key of ['name', 'short', 'origin', 'conclusion', 'plain', 'think']) textOk(`arg ${arg.id}.${key}`, arg[key])
    for (const id of arg.people ?? []) if (!findPhilosopher(id)) fail(`arg ${arg.id}: unknown person "${id}"`)
    if (arg.steps.length < 2) fail(`arg ${arg.id}: needs at least two steps`)
    if (!arg.strengths.length || !arg.objections.length || !arg.replies.length) fail(`arg ${arg.id}: needs strengths, objections and replies`)
  }
  for (const id of god.spectrum) if (!god.findView(id)) fail(`spectrum: unknown view "${id}"`)
  if (!godBefore && !failed) console.log(`  ✓ ${god.views.length} views, ${god.args.length} arguments, all links resolve`)

  const { glossary } = await server.ssrLoadModule('/src/glossary.ts')
  const { findSchool } = await server.ssrLoadModule('/src/libraryData.ts')
  const glossaryIds = new Set(glossary.map((entry) => entry.id))
  const problemIds = new Set(problemMetas.map((meta) => meta.id))

  console.log('Insight sources')
  {
    const before = failed
    const kinds = { quote: 0, paraphrase: 0, summary: 0 }
    for (const scene of all) {
      for (const choice of scene.choices) {
        if (choice.skipInsight) continue
        const insight = choice.insight
        if (!(insight.kind in kinds)) fail(`${choice.id}: insight needs kind quote | paraphrase | summary`)
        else kinds[insight.kind]++
        textOk(`${choice.id}.source`, insight.source)
        if (insight.tradition) textOk(`${choice.id}.tradition`, insight.tradition)
      }
    }
    if (!before && !failed) {
      console.log(`  ✓ every insight is labelled: ${kinds.quote} quotations, ${kinds.paraphrase} paraphrases, ${kinds.summary} summaries`)
    }
  }

  console.log('Big questions')
  const { questions } = await server.ssrLoadModule('/src/questionData.ts')
  const challengeMod = await server.ssrLoadModule('/src/challenges/index.ts')
  {
    const before = failed
    const qIds = new Set()
    for (const q of questions) {
      if (qIds.has(q.id)) fail(`duplicate question "${q.id}"`)
      qIds.add(q.id)
      deepText(`question ${q.id}`, q)
      if (q.positions.length < 2) fail(`question ${q.id}: needs at least two positions`)
      for (const position of q.positions) for (const id of position.people ?? []) if (!findPhilosopher(id)) fail(`question ${q.id}: unknown person "${id}"`)
      for (const id of q.experiments) if (!problemIds.has(id)) fail(`question ${q.id}: unknown experiment "${id}"`)
      if (q.challenge && !challengeMod.findChallenge(q.challenge)) fail(`question ${q.id}: unknown challenge "${q.challenge}"`)
      for (const id of q.godArgs ?? []) if (!argIds.has(id)) fail(`question ${q.id}: unknown God argument "${id}"`)
      for (const id of q.godViews ?? []) if (!god.findView(id)) fail(`question ${q.id}: unknown God view "${id}"`)
      for (const id of q.schools) if (!findSchool(id)) fail(`question ${q.id}: unknown school "${id}"`)
      for (const id of q.people) if (!findPhilosopher(id)) fail(`question ${q.id}: unknown person "${id}"`)
      for (const id of q.concepts) if (!glossaryIds.has(id)) fail(`question ${q.id}: unknown glossary concept "${id}"`)
    }
    for (const q of questions) for (const id of q.related) if (!qIds.has(id)) fail(`question ${q.id}: unknown related question "${id}"`)
    if (!before && !failed) console.log(`  ✓ ${questions.length} questions, all links resolve`)
  }

  console.log('Challenge my thinking')
  {
    const before = failed
    const moves = new Set(['deny', 'distinguish', 'revise', 'accept'])
    let replyCount = 0
    for (const c of challengeMod.challenges) {
      const where = `challenge ${c.id}`
      deepText(where, c)
      if (!questions.some((q) => q.id === c.question)) fail(`${where}: unknown question "${c.question}"`)
      if (!questions.some((q) => q.challenge === c.id)) fail(`${where}: no question links to it`)
      if (c.positions.length < 2) fail(`${where}: needs at least two positions`)
      const positionIds = new Set()
      for (const position of c.positions) {
        const pw = `${where} / ${position.id}`
        if (positionIds.has(position.id)) fail(`${pw}: duplicate position id`)
        positionIds.add(position.id)
        if (position.argument.godArg && !argIds.has(position.argument.godArg)) fail(`${pw}: unknown God argument "${position.argument.godArg}"`)
        const arg = challengeMod.resolveArgument(position.argument)
        textOk(`${pw}.conclusion`, arg.conclusion)
        if (arg.premises.length < 2) fail(`${pw}: argument needs at least two premises`)
        if (arg.notes.length !== arg.premises.length) fail(`${pw}: ${arg.notes.length} notes for ${arg.premises.length} premises`)
        if (!(arg.contested >= 0 && arg.contested < arg.premises.length)) fail(`${pw}: contested premise out of range`)
        if (position.replies.length < 2) fail(`${pw}: needs at least two replies`)
        const replyIds = new Set()
        for (const reply of position.replies) {
          replyCount++
          if (replyIds.has(reply.id)) fail(`${pw}: duplicate reply id "${reply.id}"`)
          replyIds.add(reply.id)
          if (!moves.has(reply.move)) fail(`${pw}: reply "${reply.id}" has unknown move "${reply.move}"`)
          textOk(`${pw}.${reply.id}.cost`, reply.cost)
        }
      }
      if (c.twist.options.length < 2) fail(`${where}: twist needs at least two options`)
      // the five-stage debate: a thesis, and a fair counter for each of the three stances
      const debate = challengeMod.debateFor(c.id)
      if (!debate) fail(`${where}: no debate (challenges/debates.ts)`)
      else {
        deepText(`${where}.debate`, debate)
        for (const stance of ['agree', 'disagree', 'unsure']) {
          const side = debate.stances[stance]
          const sw = `${where}.debate.${stance}`
          if (!side) {
            fail(`${sw}: missing`)
            continue
          }
          if (side.position && !positionIds.has(side.position)) fail(`${sw}: unknown position "${side.position}"`)
          if (!side.position && !side.counter) fail(`${sw}: needs a position or a counter`)
          else {
            const counter = challengeMod.counterFor(c, stance)
            for (const key of ['title', 'text', 'principle', 'pressure', 'source', 'thinker']) textOk(`${sw}.${key}`, counter[key])
          }
        }
      }
      for (const id of c.people) if (!findPhilosopher(id)) fail(`${where}: unknown person "${id}"`)
      for (const id of c.experiments) if (!problemIds.has(id)) fail(`${where}: unknown experiment "${id}"`)
      for (const id of c.godArgs ?? []) if (!argIds.has(id)) fail(`${where}: unknown God argument "${id}"`)
      for (const id of c.concepts) if (!glossaryIds.has(id)) fail(`${where}: unknown glossary concept "${id}"`)
      if (!c.reading.length) fail(`${where}: needs further reading`)
    }
    if (!before && !failed) {
      const positions = challengeMod.challenges.reduce((sum, c) => sum + c.positions.length, 0)
      console.log(`  ✓ ${challengeMod.challenges.length} challenges, ${positions} positions, ${replyCount} replies — every premise has a note, every reply a cost; every stance meets a counter-argument`)
    }
  }

  console.log('Reasoning lessons')
  {
    const before = failed
    const { lessons } = await server.ssrLoadModule('/src/reasoningData.ts')
    const lessonIds = new Set()
    const allItemIds = new Set()
    const kindCount = {}
    let items = 0
    for (const lesson of lessons) {
      if (lessonIds.has(lesson.id)) fail(`duplicate lesson "${lesson.id}"`)
      lessonIds.add(lesson.id)
      deepText(`lesson ${lesson.id}`, lesson)
      if (lesson.challenge && !challengeMod.findChallenge(lesson.challenge)) fail(`lesson ${lesson.id}: unknown challenge`)
      if (lesson.godArg && !argIds.has(lesson.godArg)) fail(`lesson ${lesson.id}: unknown God argument`)
      for (const id of lesson.concepts) if (!glossaryIds.has(id)) fail(`lesson ${lesson.id}: unknown glossary concept "${id}"`)
      const itemIds = new Set()
      if (lesson.items.length !== 7) fail(`lesson ${lesson.id}: has ${lesson.items.length} items, expected 7`)
      lesson.items.forEach((item, index) => {
        if (item.level !== index + 1) fail(`lesson ${lesson.id}/${item.id}: level ${item.level} at position ${index + 1} (levels must run 1–7 in order)`)
      })
      const kinds = new Set(lesson.items.map((item) => item.kind))
      if (kinds.size < 2) fail(`lesson ${lesson.id}: every item has the same format`)
      if (!lesson.skill || !lesson.objective) fail(`lesson ${lesson.id}: missing skill or objective`)
      for (const item of lesson.items) {
        items++
        kindCount[item.kind] = (kindCount[item.kind] ?? 0) + 1
        const where = `lesson ${lesson.id}/${item.id}`
        if (itemIds.has(item.id) || allItemIds.has(item.id)) fail(`${where}: duplicate item id`)
        itemIds.add(item.id)
        allItemIds.add(item.id)
        for (const key of ['question', 'explain', 'hint', 'principle']) if (!item[key]) fail(`${where}: missing ${key}`)
        // the hint must not give the answer away
        const hint = `${item.hint?.az ?? ''} ${item.hint?.en ?? ''}`.toLowerCase()
        const answerTexts =
          item.kind === 'single'
            ? item.options.filter((o) => o.id === item.answer)
            : item.kind === 'multi'
              ? item.options.filter((o) => item.answers.includes(o.id))
              : []
        for (const option of answerTexts) {
          for (const lang of ['az', 'en']) {
            const text = option.text[lang].toLowerCase().replace(/[“”"]/g, '').trim()
            if (text.length > 12 && hint.includes(text)) fail(`${where}: the hint contains the answer text (${lang})`)
          }
        }
        if (item.kind === 'single' || item.kind === 'multi') {
          const optionIds = item.options.map((option) => option.id)
          if (optionIds.length < 2) fail(`${where}: fewer than two options`)
          if (new Set(optionIds).size !== optionIds.length) fail(`${where}: duplicate option ids`)
          for (const option of item.options) if (!option.why) fail(`${where}/${option.id}: no explanation for this option`)
          if (item.kind === 'single' && !optionIds.includes(item.answer)) fail(`${where}: answer "${item.answer}" is not an option`)
          if (item.kind === 'multi') {
            if (!item.answers.length) fail(`${where}: no right options`)
            if (item.answers.length >= optionIds.length) fail(`${where}: every option is right (nothing to tell apart)`)
            for (const id of item.answers) if (!optionIds.includes(id)) fail(`${where}: answer "${id}" is not an option`)
          }
        } else if (item.kind === 'match') {
          const labelIds = item.labels.map((label) => label.id)
          if (labelIds.length < 2 || new Set(labelIds).size !== labelIds.length) fail(`${where}: labels missing or duplicated`)
          const rowIds = item.rows.map((row) => row.id)
          if (rowIds.length < 2 || new Set(rowIds).size !== rowIds.length) fail(`${where}: rows missing or duplicated`)
          for (const row of item.rows) {
            if (!labelIds.includes(row.answer)) fail(`${where}/${row.id}: answer "${row.answer}" is not a label`)
            if (!row.why) fail(`${where}/${row.id}: no explanation for this row`)
          }
          for (const id of labelIds) if (!item.rows.some((row) => row.answer === id)) fail(`${where}: label "${id}" is never the answer`)
        } else if (item.kind === 'build') {
          if (!item.checklist?.length || item.checklist.length < 2) fail(`${where}: a self-check list needs at least two lines`)
          if (!item.models?.length) fail(`${where}: no model answers`)
        } else fail(`${where}: unknown kind "${item.kind}"`)
      }
    }
    if (kindCount.single / items > 0.75) fail(`reasoning: ${kindCount.single} of ${items} items are single-choice (too uniform)`)

    // saved answers: the old single-choice format still counts where the item kept its id and options
    const { responsesOf } = await server.ssrLoadModule('/src/reasoningLogic.ts')
    const validity = lessons.find((lesson) => lesson.id === 'validity')
    const migrated = responsesOf(validity, { answers: { v1: 'invalid', v2: 'invalid', v3: 'valid', v4: 'nonsense' } })
    if (!migrated.v1 || migrated.v1.correct !== false) fail('migration: an old wrong answer (v1) was not carried over as wrong')
    if (!migrated.v2 || migrated.v2.correct !== true) fail('migration: an old right answer (v2) was not carried over as right')
    if (migrated.v3 || migrated.v4) fail('migration: an answer to a removed item or a missing option was carried over')
    const tampered = responsesOf(validity, {
      answers: {},
      responses: { v6: { value: 'invalid', correct: true, tries: 1 }, v9: { value: 'garbage', tries: 1 }, v1: 'x' },
    })
    if (!tampered.v6 || tampered.v6.correct !== false) fail('responses: a stored "correct" flag is trusted instead of rechecked')
    if (tampered.v9 || tampered.v1) fail('responses: malformed saved answers are not ignored')

    if (!before && !failed)
      console.log(
        `  ✓ ${lessons.length} lessons × 7 items (${Object.entries(kindCount).map(([k, n]) => `${n} ${k}`).join(', ')}), levels 1–7 in order, every option explained, hints never name the answer, old answers migrate safely`,
      )
  }

  console.log('Lesson study material')
  {
    const before = failed
    const { lessons } = await server.ssrLoadModule('/src/reasoningData.ts')
    const { studies } = await server.ssrLoadModule('/src/lessonContent/index.ts')
    let paragraphs = 0
    let checks = 0
    for (const lesson of lessons) {
      const study = studies[lesson.id]
      if (!study) {
        fail(`lesson ${lesson.id}: no study material`)
        continue
      }
      deepText(`study ${lesson.id}`, study)
      if (study.intro.length < 2) fail(`study ${lesson.id}: the introduction needs more than one paragraph`)
      if (study.concepts.length < 3) fail(`study ${lesson.id}: fewer than three key concepts`)
      if (study.mistakes.length < 4) fail(`study ${lesson.id}: fewer than four common mistakes`)
      if (study.summary.length < 4) fail(`study ${lesson.id}: the summary has fewer than four points`)
      paragraphs += study.intro.length + study.idea.length + study.concepts.reduce((n, c) => n + c.body.length, 0)
      if (study.check) {
        const labels = new Set(study.check.labels.map((l) => l.id))
        const ids = new Set()
        const used = new Set()
        for (const item of study.check.items) {
          if (ids.has(item.id)) fail(`study ${lesson.id}: duplicate check item "${item.id}"`)
          ids.add(item.id)
          if (!labels.has(item.answer)) fail(`study ${lesson.id}: check item "${item.id}" has an answer that is not a label`)
          used.add(item.answer)
          checks++
        }
        if (used.size < 2) fail(`study ${lesson.id}: every check item has the same answer`)
      }
      for (const part of [...(study.compare?.b.parts ?? []), ...(study.compare?.a.parts ?? []), ...(study.real?.parts ?? [])])
        if (!['conclusion', 'premise', 'hidden', 'objection', 'reply', 'other'].includes(part.role)) fail(`study ${lesson.id}: unknown part role "${part.role}"`)
    }
    for (const id of Object.keys(studies)) if (!lessons.some((l) => l.id === id)) fail(`study "${id}" has no lesson`)
    if (!before && !failed) console.log(`  ✓ ${lessons.length} lessons with study material: ${paragraphs} explanatory paragraphs, ${checks} think-and-check items, AZ and EN complete`)
  }

  console.log('Glossary entries')
  {
    const before = failed
    const { glossary } = await server.ssrLoadModule('/src/glossary.ts')
    const { glossEntries } = await server.ssrLoadModule('/src/glossaryEntries/index.ts')
    const { philosophers, libSchools } = await server.ssrLoadModule('/src/libraryData.ts')
    const { gl } = await server.ssrLoadModule('/src/copy.ts')
    const peopleIds = new Set(philosophers.map((p) => p.id))
    // the concepts the Glossary tab shows: not people, and case-sensitive stems only for dāna and Zen
    const shown = glossary.filter((e) => !(e.caseSensitive && !['dana', 'zen'].includes(e.id)) && !peopleIds.has(e.id))
    const shownIds = new Set(shown.map((e) => e.id))
    let sources = 0
    let interpretations = 0
    for (const entry of shown) {
      const full = glossEntries[entry.id]
      if (!full) {
        fail(`glossary ${entry.id}: no full entry`)
        continue
      }
      deepText(`glossary ${entry.id}`, full)
      if (!gl.category[full.category]) fail(`glossary ${entry.id}: unknown category "${full.category}"`)
      if (full.detail.length < 2) fail(`glossary ${entry.id}: the explanation needs at least two paragraphs`)
      if (full.history.length < 1) fail(`glossary ${entry.id}: no history`)
      if (full.distinctions.length < 1) fail(`glossary ${entry.id}: no distinctions`)
      if (full.related.length < 1) fail(`glossary ${entry.id}: no related concepts`)
      for (const id of full.related) {
        if (!shownIds.has(id)) fail(`glossary ${entry.id}: related "${id}" is not a shown concept`)
        if (id === entry.id) fail(`glossary ${entry.id}: lists itself as related`)
      }
      if (new Set(full.related).size !== full.related.length) fail(`glossary ${entry.id}: duplicate related concept`)
      for (const id of full.people) if (!peopleIds.has(id)) fail(`glossary ${entry.id}: unknown philosopher "${id}"`)
      if (new Set(full.people).size !== full.people.length) fail(`glossary ${entry.id}: duplicate philosopher`)
      for (const id of full.schools ?? []) if (!libSchools.some((school) => school.id === id)) fail(`glossary ${entry.id}: unknown school "${id}"`)
      if (full.interpretations && full.interpretations.length < 1) fail(`glossary ${entry.id}: empty interpretations`)
      if (full.interpretations) interpretations++
      const urls = new Set()
      for (const source of full.sources) {
        sources++
        const ok =
          (source.site === 'SEP' && /^https:\/\/plato\.stanford\.edu\/entries\/[a-z0-9-]+\/$/.test(source.url)) ||
          (source.site === 'IEP' && /^https:\/\/iep\.utm\.edu\/[a-z0-9-]+\/$/.test(source.url))
        if (!ok) fail(`glossary ${entry.id}: source "${source.url}" is not an SEP/IEP entry address`)
        if (!source.title.trim()) fail(`glossary ${entry.id}: a source has no title`)
        if (urls.has(source.url)) fail(`glossary ${entry.id}: duplicate source`)
        urls.add(source.url)
      }
    }
    for (const id of Object.keys(glossEntries)) if (!shownIds.has(id)) fail(`glossary entry "${id}" is not a shown concept`)
    if (!before && !failed) console.log(`  ✓ ${shown.length} concepts, each with a full entry (AZ and EN), ${sources} SEP/IEP links, ${interpretations} with differing interpretations, every related concept, philosopher and school exists`)
  }

  console.log('Thought-experiment notes')
  {
    const before = failed
    const { experimentNotes } = await server.ssrLoadModule('/src/experimentNotes.ts')
    const { problemMetas } = await server.ssrLoadModule('/src/problems.ts')
    const { glossary } = await server.ssrLoadModule('/src/glossary.ts')
    const { glossEntries } = await server.ssrLoadModule('/src/glossaryEntries/index.ts')
    const { philosophers } = await server.ssrLoadModule('/src/libraryData.ts')
    const peopleIds = new Set(philosophers.map((p) => p.id))
    let links = 0
    for (const meta of problemMetas) {
      const note = experimentNotes[meta.id]
      if (!note) {
        fail(`experiment ${meta.id}: no notes`)
        continue
      }
      deepText(`experiment ${meta.id}`, note)
      if (note.origin.length < 2) fail(`experiment ${meta.id}: origins need at least two paragraphs`)
      if (note.critique.length < 2) fail(`experiment ${meta.id}: fewer than two criticisms`)
      for (const id of note.people) if (!peopleIds.has(id)) fail(`experiment ${meta.id}: unknown philosopher "${id}"`)
      for (const id of note.concepts) if (!glossEntries[id] || !glossary.some((entry) => entry.id === id)) fail(`experiment ${meta.id}: "${id}" is not a glossary concept`)
      if (note.sources.length < 1) fail(`experiment ${meta.id}: no further reading`)
      for (const source of note.sources) {
        links++
        const ok =
          (source.site === 'SEP' && /^https:\/\/plato\.stanford\.edu\/entries\/[a-z0-9-]+\/$/.test(source.url)) ||
          (source.site === 'IEP' && /^https:\/\/iep\.utm\.edu\/[a-z0-9-]+\/$/.test(source.url))
        if (!ok) fail(`experiment ${meta.id}: source "${source.url}" is not an SEP/IEP entry address`)
      }
    }
    for (const id of Object.keys(experimentNotes)) if (!problemMetas.some((meta) => meta.id === id)) fail(`experiment notes for unknown experiment "${id}"`)
    if (before === failed) console.log(`  ✓ ${problemMetas.length} experiments, each with origins, criticisms and further reading (AZ and EN), ${links} SEP/IEP links, every philosopher and concept exists`)
  }

  console.log('Ending critiques')
  {
    const before = failed
    const { critiques } = await server.ssrLoadModule('/src/endingCritique.ts')
    const { endings: endingList } = await server.ssrLoadModule('/src/endings.ts')
    for (const ending of endingList) {
      const critique = critiques[ending.school]
      if (!critique) fail(`ending ${ending.id}: no critique for "${ending.school}"`)
      else {
        deepText(`critique ${ending.school}`, critique)
        if (critique.challenge && !challengeMod.findChallenge(critique.challenge)) fail(`critique ${ending.school}: unknown challenge`)
      }
    }
    if (!before && !failed) console.log(`  ✓ every ending (${endingList.length}) has an objection and a reply`)
  }

  // School articles (#/learn/schools/<id>): every school has one, both languages
  // are filled in, and every reference points at something real.
  console.log('School articles')
  {
    const before = failed
    const { libSchools, philosophers } = await server.ssrLoadModule('/src/libraryData.ts')
    const { glossary } = await server.ssrLoadModule('/src/glossary.ts')
    const { articleFor } = await server.ssrLoadModule('/src/articles/index.ts')
    const people = new Set(philosophers.map((p) => p.id))
    const terms = new Set(glossary.map((g) => g.id))
    let total = 0
    for (const school of libSchools) {
      const a = await articleFor(school.id)
      const where = `article "${school.id}"`
      if (a.id !== school.id) fail(`${where}: has id "${a.id}"`)
      if (a.sections.length < 5) fail(`${where}: only ${a.sections.length} sections`)
      const sources = new Set(a.sources.map((s) => s.id))
      const cited = new Set()
      const ids = new Set()
      const cite = (list, at) => (list ?? []).forEach((id) => (sources.has(id) ? cited.add(id) : fail(`${where}: ${at} cites unknown source "${id}"`)))
      const texts = (value, at) => {
        if (!value || typeof value !== 'object') return
        if (Array.isArray(value)) return value.forEach((v, i) => texts(v, `${at}[${i}]`))
        const keys = Object.keys(value)
        if (keys.length === 2 && keys.includes('az') && keys.includes('en')) {
          for (const lang of ['az', 'en']) {
            if (typeof value[lang] !== 'string' || !value[lang].trim()) fail(`${where}: ${at} has no ${lang} text`)
            for (const m of String(value[lang]).matchAll(/\[\[(p|g):([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g)) {
              if (m[1] === 'p' && !people.has(m[2])) fail(`${where}: ${at} links unknown philosopher "${m[2]}"`)
              if (m[1] === 'g' && !terms.has(m[2])) fail(`${where}: ${at} links unknown glossary entry "${m[2]}"`)
            }
          }
          return
        }
        for (const [k, v] of Object.entries(value)) texts(v, `${at}.${k}`)
      }
      texts(a.lead, 'lead')
      if (a.gaps) texts(a.gaps, 'gaps')
      for (const id of a.tags) if (!terms.has(id)) fail(`${where}: tag "${id}" is not in the glossary`)
      for (const section of a.sections) {
        if (ids.has(section.id)) fail(`${where}: duplicate id "${section.id}"`)
        ids.add(section.id)
        texts(section.title, `${section.id}.title`)
        section.blocks.forEach((block, i) => {
          const at = `${section.id}[${i}]`
          texts(block, at)
          if ('cite' in block) cite(block.cite, at)
          if (block.type === 'h3') {
            if (ids.has(block.id)) fail(`${where}: duplicate id "${block.id}"`)
            ids.add(block.id)
          }
          for (const item of block.items ?? []) {
            if (item && typeof item === 'object' && 'cite' in item) cite(item.cite, at)
            if (block.type === 'people' && !people.has(item.id)) fail(`${where}: ${at} unknown philosopher "${item.id}"`)
            if (block.type === 'concepts' && item.glossary && !terms.has(item.glossary)) fail(`${where}: ${at} unknown glossary entry "${item.glossary}"`)
          }
          if (block.type === 'quote') cite([block.source], at)
        })
      }
      for (const s of a.sources) {
        if (!/^https?:\/\//.test(s.url)) fail(`${where}: source "${s.id}" has no URL`)
        if (!/^\d{4}-\d{2}-\d{2}$/.test(s.accessed)) fail(`${where}: source "${s.id}" has no access date`)
        if (s.note) texts(s.note, `source ${s.id}`)
        if (!cited.has(s.id)) fail(`${where}: source "${s.id}" is listed but never cited`)
      }
      total += a.sources.length
    }
    if (!before && !failed) console.log(`  ✓ ${libSchools.length} articles, ${total} sources; every citation, philosopher and glossary link resolves; both languages filled in`)
  }

  // Philosopher profiles (#/learn/p/<id>): researched profiles are complete in
  // both languages, every reference resolves, and every listed source is used.
  // Every other philosopher gets a profile from app data, which must build too.
  console.log('Philosopher profiles')
  {
    const before = failed
    const { philosophers } = await server.ssrLoadModule('/src/libraryData.ts')
    const { glossary } = await server.ssrLoadModule('/src/glossary.ts')
    const { profileFor, researched } = await server.ssrLoadModule('/src/profiles/index.ts')
    const people = new Set(philosophers.map((p) => p.id))
    const terms = new Set(glossary.map((g) => g.id))
    let sourcesTotal = 0
    for (const person of philosophers) {
      const pr = await profileFor(person)
      const where = `profile "${person.id}"`
      if (pr.id !== person.id) fail(`${where}: has id "${pr.id}"`)
      if (!researched.includes(person.id)) continue
      const sources = new Set(pr.sources.map((s) => s.id))
      const cited = new Set()
      const cite = (list, at) => (list ?? []).forEach((id) => (sources.has(id) ? cited.add(id) : fail(`${where}: ${at} cites unknown source "${id}"`)))
      const texts = (value, at) => {
        if (!value || typeof value !== 'object') return
        if (Array.isArray(value)) return value.forEach((v, i) => texts(v, `${at}[${i}]`))
        const keys = Object.keys(value)
        if (keys.length === 2 && keys.includes('az') && keys.includes('en')) {
          for (const lang of ['az', 'en']) {
            if (typeof value[lang] !== 'string' || !value[lang].trim()) fail(`${where}: ${at} has no ${lang} text`)
            for (const m of String(value[lang]).matchAll(/\[\[(p|g):([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g)) {
              if (m[1] === 'p' && !people.has(m[2])) fail(`${where}: ${at} links unknown philosopher "${m[2]}"`)
              if (m[1] === 'g' && !terms.has(m[2])) fail(`${where}: ${at} links unknown glossary entry "${m[2]}"`)
            }
          }
          return
        }
        for (const [k, v] of Object.entries(value)) texts(v, `${at}.${k}`)
      }
      // a researched profile fills all seven categories
      for (const key of ['overview', 'biography', 'philosophy', 'ideas', 'works', 'relations', 'critiques', 'sources']) if (!pr[key]?.length) fail(`${where}: "${key}" is empty`)
      texts(pr.intro, 'intro')
      texts(pr.tradition, 'tradition')
      if (pr.gaps) texts(pr.gaps, 'gaps')
      if (pr.worksNote) texts(pr.worksNote, 'worksNote')
      for (const key of ['overview', 'biography', 'philosophy']) {
        pr[key].forEach((block, i) => {
          texts(block, `${key}[${i}]`)
          cite(block.cite, `${key}[${i}]`)
          for (const item of block.items ?? []) if (item && typeof item === 'object') cite(item.cite, `${key}[${i}]`)
        })
      }
      const ideaIds = new Set(pr.ideas.map((x) => x.id))
      if (ideaIds.size !== pr.ideas.length) fail(`${where}: duplicate idea ids`)
      pr.ideas.forEach((idea) => {
        const at = `idea ${idea.id}`
        for (const k of ['name', 'short', 'detail', 'context', 'example', 'role']) texts(idea[k], `${at}.${k}`)
        if (!idea.term) fail(`${where}: ${at} has no term`)
        if (!idea.cite.length) fail(`${where}: ${at} has no source`)
        cite(idea.cite, at)
        for (const r of idea.related ?? []) {
          if (r.startsWith('g:') ? !terms.has(r.slice(2)) : !ideaIds.has(r)) fail(`${where}: ${at} relates to unknown "${r}"`)
        }
      })
      pr.works.forEach((w, i) => {
        texts(w, `works[${i}]`)
        cite(w.cite, `works[${i}]`)
      })
      pr.relations.forEach((r, i) => {
        const at = `relations[${i}]`
        if (r.person && !people.has(r.person)) fail(`${where}: ${at} unknown philosopher "${r.person}"`)
        if (!r.person && !r.name) fail(`${where}: ${at} names nobody`)
        if (r.person === person.id) fail(`${where}: ${at} relates to itself`)
        texts(r, at)
        cite(r.cite, at)
        if (r.kind !== 'similar' && !r.cite?.length) fail(`${where}: ${at} is a direct historical link without a source`)
      })
      pr.critiques.forEach((c, i) => {
        texts(c, `critiques[${i}]`)
        if (!c.cite?.length) fail(`${where}: critiques[${i}] has no source`)
        cite(c.cite, `critiques[${i}]`)
      })
      for (const s of pr.sources) {
        if (s.url && !/^https?:\/\//.test(s.url)) fail(`${where}: source "${s.id}" has a bad URL`)
        if (s.url && !/^\d{4}-\d{2}-\d{2}$/.test(s.accessed ?? '')) fail(`${where}: online source "${s.id}" has no access date`)
        if (s.note) texts(s.note, `source ${s.id}`)
        if (s.locator) texts(s.locator, `source ${s.id}`)
        if (!cited.has(s.id)) fail(`${where}: source "${s.id}" is listed but never cited`)
      }
      sourcesTotal += pr.sources.length
    }
    if (!before && !failed) console.log(`  ✓ ${philosophers.length} profiles build (${researched.length} researched, ${sourcesTotal} sources); every citation, link and related idea resolves; both languages filled in`)
  }

  // Philosophical topics as research pages (#/learn/topics/<id>): a researched
  // topic is complete in both languages, every citation and link resolves, every
  // source the text rests on is cited, and arguments form a proper map. Topics
  // built from app data must build and must not pretend to have sources.
  console.log('Philosophical topics')
  {
    const before = failed
    const { philosophers } = await server.ssrLoadModule('/src/libraryData.ts')
    const { glossary } = await server.ssrLoadModule('/src/glossary.ts')
    const { questions } = await server.ssrLoadModule('/src/questionData.ts')
    const { inquiryFor, isResearchedTopic, sectionsOf } = await server.ssrLoadModule('/src/inquiry/index.ts')
    const people = new Set(philosophers.map((p) => p.id))
    const terms = new Set(glossary.map((g) => g.id))
    let researchedCount = 0
    let sourcesTotal = 0
    for (const q of questions) {
      const inq = await inquiryFor(q)
      const where = `topic "${q.id}"`
      if (inq.id !== q.id) fail(`${where}: has id "${inq.id}"`)
      if (!sectionsOf(inq).includes('overview')) fail(`${where}: has no overview`)
      if (!isResearchedTopic(q.id)) {
        if (inq.researched || inq.sources.length) fail(`${where}: built from app data but claims research or sources`)
        if (!inq.gaps) fail(`${where}: does not say what is not researched yet`)
        for (const ex of inq.experiments ?? []) if (!ex.options.length) fail(`${where}: experiment "${ex.id}" has no answers`)
        continue
      }
      researchedCount++
      const sources = new Set(inq.sources.map((s) => s.id))
      if (sources.size !== inq.sources.length) fail(`${where}: duplicate source ids`)
      const concepts = new Set((inq.concepts ?? []).map((c) => c.id))
      const cited = new Set()
      const walk = (value, at) => {
        if (!value || typeof value !== 'object') return
        if (Array.isArray(value)) return value.forEach((v, i) => walk(v, `${at}[${i}]`))
        const keys = Object.keys(value)
        if (keys.length === 2 && keys.includes('az') && keys.includes('en')) {
          for (const lang of ['az', 'en']) {
            if (typeof value[lang] !== 'string' || !value[lang].trim()) fail(`${where}: ${at} has no ${lang} text`)
            for (const m of String(value[lang]).matchAll(/\[\[(p|g|c):([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g)) {
              if (m[1] === 'p' && !people.has(m[2])) fail(`${where}: ${at} links unknown philosopher "${m[2]}"`)
              if (m[1] === 'g' && !terms.has(m[2])) fail(`${where}: ${at} links unknown glossary entry "${m[2]}"`)
              if (m[1] === 'c' && !concepts.has(m[2])) fail(`${where}: ${at} links unknown concept "${m[2]}"`)
            }
          }
          return
        }
        for (const [k, v] of Object.entries(value)) {
          if (k === 'cite') (v ?? []).forEach((id) => (sources.has(id) ? cited.add(id) : fail(`${where}: ${at} cites unknown source "${id}"`)))
          else if (k === 'person' || k === 'people') [v].flat().forEach((id) => id && !people.has(id) && fail(`${where}: ${at} names unknown philosopher "${id}"`))
          else if (k === 'glossary') !terms.has(v) && fail(`${where}: ${at} uses unknown glossary entry "${v}"`)
          else if (k !== 'sources') walk(v, `${at}.${k}`)
        }
      }
      walk({ ...inq, sources: undefined }, 'topic')
      // a researched topic fills the core sections and backs them with sources
      for (const key of ['overview', 'history', 'positions', 'arguments', 'objections', 'thinkers', 'experiments', 'debates', 'concepts', 'sources']) if (!inq[key]?.length) fail(`${where}: "${key}" is empty`)
      for (const [key, list] of Object.entries({ history: inq.history, positions: inq.positions, arguments: inq.arguments, objections: inq.objections, thinkers: inq.thinkers, debates: inq.debates, science: inq.science ?? [] })) {
        list.forEach((x, i) => {
          if (!x.cite?.length) fail(`${where}: ${key}[${i}] has no source`)
        })
        const ids = list.map((x) => x.id ?? x.person).filter(Boolean)
        if (new Set(ids).size !== ids.length) fail(`${where}: duplicate ids in ${key}`)
      }
      for (const arg of inq.arguments) {
        const ids = new Set(arg.nodes.map((n) => n.id))
        if (arg.nodes.filter((n) => n.role === 'conclusion').length !== 1) fail(`${where}: argument "${arg.id}" needs exactly one conclusion`)
        for (const n of arg.nodes) {
          if (n.role === 'premise' && n.from?.length) fail(`${where}: argument "${arg.id}" premise "${n.id}" follows from something`)
          if (n.role !== 'premise' && !n.from?.length) fail(`${where}: argument "${arg.id}" step "${n.id}" follows from nothing`)
          for (const f of n.from ?? []) if (!ids.has(f) || f === n.id) fail(`${where}: argument "${arg.id}" step "${n.id}" follows from unknown "${f}"`)
        }
      }
      for (const o of inq.objections) if (!o.chain.some((s) => s.role === 'objection') || !o.chain.some((s) => s.role === 'response')) fail(`${where}: objection "${o.id}" lacks an objection or a reply`)
      for (const ex of inq.experiments) if (ex.options.length < 2) fail(`${where}: experiment "${ex.id}" needs at least two answers`)
      for (const id of inq.reading ?? []) if (!sources.has(id)) fail(`${where}: reading lists unknown source "${id}"`)
      for (const s of inq.sources) {
        if (s.url && !/^https?:\/\//.test(s.url)) fail(`${where}: source "${s.id}" has a bad URL`)
        if (s.url && !/^\d{4}-\d{2}-\d{2}$/.test(s.accessed ?? '')) fail(`${where}: online source "${s.id}" has no access date`)
        walk(s.note, `source ${s.id}.note`)
        walk(s.locator, `source ${s.id}.locator`)
        if (!s.further && !cited.has(s.id)) fail(`${where}: source "${s.id}" is listed but never cited`)
        if (s.further && !s.note) fail(`${where}: further reading "${s.id}" does not say why it is useful`)
      }
      sourcesTotal += inq.sources.length
    }
    if (!before && !failed) console.log(`  ✓ ${questions.length} topics build (${researchedCount} researched, ${sourcesTotal} sources); every citation, link and argument step resolves; both languages filled in`)
  }
} finally {
  await server.close()
}

if (failed) {
  console.error('\nProblems found.')
  process.exit(1)
}
console.log('\nAll good.')
