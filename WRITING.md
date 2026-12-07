# Writing Style

Extracted 2026-12-06 from the twelve non-empty files in `articles/` (the Poteto
file is a title-only stub). This describes how the essays are actually written,
not how they are supposed to sound. It is an internal reference and is excluded
from publishing in `quartz.config.yaml`.

Figures describe the corpus as extracted. The T-shaped piece was rewritten to
this guide afterwards, so its row is marked pre-rewrite and the current file's
metrics are noted below the table.

**Fingerprint:** question-led, cost-priced reasoning in plain declaratives:
`we` for the shared argument, `I` for the mistake, concrete code before
abstraction, no em dashes, few contractions, and no summary at the end.

## Macro shape

- **Length:** 289–2,447 prose words; median 597. Long pieces earn their length
  with worked examples, not scaffolding.
- **Opening:** a claim or observation in the first sentence. No context-setting,
  no roadmap, no "in this article".
  - `I have seen strong obsession with terminologies when it comes to testing`
    (*On Testing*)
  - `State management solutions are usually tied to some change propagation
    mechanism.` (*You might not want Rxjs*)
  - `I have seen quite some inexperienced teams writing a lot of E2E tests`
    (*End-to-End Tests Considered Harmful*)
- **Thesis often enters as polite dissent:** `I am, however, not convinced that
  Rxjs should be used for state management solutions.`
- **Body:** one H2 per question or concept. Definitions come before arguments
  (`What is the quality of software?`, `what are boundaries?`). Headings are
  short noun phrases or questions; recent posts use sentence case.
- **Examples are evidence, not decoration.** Show the bad version, then the fix.
  The Medusa post is a chronological failure log: run, screenshot the error,
  diagnose, patch, repeat.
- **Ending:** no recap. A bounded judgement (`Only write a handful of E2E tests
  covering the critical paths of your application and stop there.`), an open
  invitation (`I am open to ideas for how we can deal with this issue
  properly.`), or simply the last point. Several essays stop mid-argument rather
  than wrap up.

## The engine: question → objection → answer

This is the most distinctive habit.

- **94 question marks in 9,964 prose words.** Early essays run roughly one
  question per 60–100 words; 2024 essays drop to near zero except the debugging
  narrative.
- **Question chains** carry the reasoning:
  > Let's take a step back. Take a deep breath and ask ourselves the question:
  > What do we actually want to achieve?
- **Answers are flat and short:** `The answer is yes.` / `The answer is grouping
  by When.` / `No.` The contrast between the run-up and the answer is the
  rhythm.
- **The reader's objection is voiced, then granted:**
  > "This is not the reactive way" you might say, in which case you are
  > absolutely correct. The reactive way, however, does not solve our real world
  > requirements.
- **Hypotheticals do the proof work:** `Let's say we have...`, `Imagine the
  following case:`, `Assume the following code:`, `What problem do you see
  here?`
- **Cost calculus is the recurring ethical frame:** setup, runtime,
  maintenance; `Not all costs are equal, though.`; `Whichever one is smaller is
  the one you want to go with.`
- **Concede, then bound:** `Ideally speaking, there should never be any mocks
  anywhere. Of course, reality is different.`
- **Own error is evidence:** `There was a blind spot in my knowledge I did not
  realize before.` / `I have no idea why, but after changing the medusa setup
  code and test code to the following, it worked.`
- **Repetition as reset:** restating the goal at each turn (`Remember the first
  sentence of this article?`) is deliberate, not redundant.

## Sentence level

- **Average 13–18 words** in the essay register; declarative, subject-verb-object.
  Short punch sentences land the turns: `The answer is yes.` `Why?` `No.`
- **Paragraphs are 2–5 sentences, one move each.** Lists are rare; when they
  appear they are inventories (`Quick wins for individuals:`), not the argument
  itself.
- **Pronouns:** `we` = author and reader reasoning together; `I` = experience,
  doubt, admission; `you` = the objection or the engineer being addressed. Not a
  second-person how-to.
- **Connectives:** `Nonetheless`, `Of course`, `Thus`, `However`, `With that
  said`, `In case of`, `then so be it`. These carry the turns instead of
  headings.
- **Punctuation:**
  - **Zero em dashes** in all 13 files. One en dash, in the Feedback Cycle
    title.
  - Parentheses for asides and jokes: `(no operation)`, `(semi)
    non-deterministic`, `<flips table>`.
  - Colons introduce the point; semicolons appear but sparingly in prose.
  - Curly double quotes for scare quotes: "callback hell", "the reactive way".
  - **Contractions are rare**: roughly 29 in 10k words; `do not`, `does not`,
    `cannot`, `I am` dominate. `Let's` is the exception.
  - Exclamation marks are near-absent except inside quoted frustration. 😉
    appears twice in *On Testing*.
- **Spelling is mixed, not house-standardised:** `behavior` 13× vs `behaviour`
  6×, `catalyse`, `modeling`, `recognize`, `fulfill`. Product casing is equally
  loose (`Rxjs`/`RxJS`, `Typescript`), which is a defect to fix, not a style to
  copy.

## Diction and humour

- **Core vocabulary:** abstraction, boundary, contract, complexity, side effect,
  single source of truth, feedback loop, cost, tradeoff, convention, essence,
  purpose, goal.
- **Intensifiers and softeners:** `quite` (`quite some`, `quite confusing`,
  `quite the roller coaster`), `of course`, `probably`, `might`.
- **Slightly non-native phrasing is part of the texture:** `a bliss`, `a so
  called`, `have shown to be more proactive`. Do not sand it into generic fluent
  prose.
- **Humour is deadpan and concentrated at points of frustration**, not sprinkled
  per paragraph: `I have a very bad idea.`; `<flips table>`; `Yes, it does...
  fuck.`; meme captions with typos (`Mootations`, `Convenstions`). Profanity
  belongs only to the debugging narrative.

## Registers

| Register | Files | Prose words | Avg sentence | ? per 100 words |
|---|---|---:|---:|---:|
| 2022 cross-posted essays | On Testing; Defining Boundaries; Handling Mutations; Cutting the Folder Structure; Why is Rxjs unreadable? | 453–2,447 | 13.7–16.5 | 0.66–1.65 |
| 2023–24 essays | You might not want Rxjs; On Mocks; E2E Tests; Feedback Cycle | 310–833 | 16.1–17.7 | 0–0.90 |
| Debugging narrative | Writing Integration Tests with MedusaJs | 864 | 13.3 | 0.93 |
| Book notes | Takeaways: The Async-First Playbook | 289 | 18.1 | 0.35 |
| Pre-rewrite outlier | T-Shaped Skills Model is Oversimplification | 449 | 22.4 | 0.22 |

The 2022 pieces think aloud in long question chains. The 2023–24 pieces are
tighter, more declarative, and more first-person. The Medusa piece is a
different mode: live debugging, code, screenshots, emotional asides. The book
notes are notes, not an essay: bullets, a `---`, then links. The current
T-shaped file is 488 words with 14.4-word sentences and 0.61 questions per 100
words; it opens with a claim and puts the software engineer example in the
second paragraph.

## What is *not* the style

- **Do not copy the errors.** Missing words, `lye` for `lie`, `places spread
  out`, `are build`, `a so called`. The prose is visibly unedited; that is
  texture, not technique.
- **The pre-rewrite *T-Shaped Skills Model* was the counter-example.** It had
  no first person, no code, and no concrete example until paragraph four. Its
  22.4-word sentences carried the generic register: `In the realm of
  professional development...`, `Firstly`, `Furthermore`, `It is important to
  recognize...`. It read like generic thought-leadership, the opposite of the
  blog's positioning. The current file was rewritten to this guide; keep the
  old version only as a before/after reference.
- **The `Don't:` / `Do:` block format in *On Mocks* is a one-off**, not the
  house pattern. The blog's stance is judgement, not instruction; that piece is
  the most instructional exception.

## Checklist for new writing

1. First sentence makes a claim, not a scene.
2. Put one question at each major turn; answer it in the next sentence.
3. Give the strongest counterargument a voice, concede what is true, then bound
   it.
4. Price every recommendation in explicit costs: setup, runtime, maintenance, or
   another named tradeoff.
5. Show a concrete code or data example before the abstraction gets a second
   paragraph.
6. Keep sentences around 14–17 words; break the rhythm at the hinge.
7. Use `we` for the reasoning, `I` for experience and error, `you` only for
   objections.
8. No em dashes. Commas, colons, parentheses.
9. Keep contractions rare; let `of course`, `nonetheless`, `quite` do their work.
10. End on a judgement or an open question, never a summary.
