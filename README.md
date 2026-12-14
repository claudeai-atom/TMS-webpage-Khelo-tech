# Khelo Tech: TMS solution page

A standalone page for the Tournament Management System. It is built with Vite, React 19, TypeScript, Tailwind CSS 4, `motion` and `lucide-react` icons. It imports nothing from outside this folder.

## Motion story redesign — 10 December 2026

The default page is now a visual tournament story. The previous design is preserved at `#/original`; the earlier click-through format selector is preserved at `#/formats-reference`. Return to the new page with `#/story`.

## First section: the tournament journey — 11 December 2026

The first content section after the hero is a light-theme competition journey at `#journey`. It runs before the matchday arena (`#arena`), scheduling, courtside scoring and reporting. The `#formats` anchor also reaches the journey for compatibility with existing links.

`src/pages/tournament-story/TournamentJourney.tsx`, `journey.css` and `journeyData.ts` contain the new section. One fictional football championship runs from Round Robin setup and eight approved teams through two groups, published results, finalisation, an elimination draw with the four earned qualifiers, semi-finals, a final and bronze match, and top-four tournament placings. Public website visibility is presented separately from result publication.

The visual language follows the supplied TMS Draws screen and the Khelo design system: light surfaces, purple primary controls, Satoshi text, Geist Mono scores and small gold award accents. A simulated cursor stays within the demonstration; it does not replace the visitor's pointer. UI/UX Pro Max supplied the focused review, with AshUIthama handling the scene implementation.

Run `npm run verify:journey` for the independent tournament checks. They validate fixture completeness, computed standings, the featured score's table reorder, qualifier provenance, semi-final/final/bronze pairings and medal placings. All clubs, crests and results in this journey are fictional demonstration content.

The journey follows scrolling, with optional working product actions, previous/next controls and pause. Reduced-motion preferences and viewports 700px high or shorter show a readable, unpinned summary. The final production build and independent data checks passed. Desktop scenes were inspected before the final readability refinements; the computer locked during the last responsive visual pass, so the newest mobile refinements still need a screenshot check.

Review finding: the previous version repeatedly enclosed content in product windows, floating badges, KPI cards and bento tiles. Those containers competed with the tournament narrative. The redesign uses a connected product demonstration, open diagrams, ruled lists and broad changes of background to organise the story.

The new page follows the AshUIthama guidance and the existing purple, Sprint Gold, Satoshi and Geist Mono brand system. It lives in `src/pages/tournament-story/`:

- `TournamentStory.tsx`: tournament tree, athlete journey, eight selectable competition formats, schedule scenarios, interactive score propagation, season ranking and demo CSV download.
- `story.css`: editorial layouts, responsive breakpoints, graphic styling and reduced motion overrides.
- `LiveArena.tsx` and `arena.css`: the live matchday scene replacing the journey stepper. Four illustrated badminton courts have independent athlete, racket and shuttle choreography. A 25-minute Court 2 overrun triggers detection, local rescheduling, protected recovery and an updated player call. The two affected match times come from the existing auto and late schedule data. The sequence demonstrates once on entry, and can be triggered or replayed from the scene controls.
- Existing tournament schedules, KPI calculations, format descriptions and rankings continue to come from `src/data.ts` and `src/lib/schedule.ts`. New narrative copy lives in `TournamentStory.tsx`.

Motion runs through the existing `MotionPrefsProvider`. The pause button and OS reduced motion preference show finished looping diagrams; interactive schedule and score updates remain usable without animation. Loops only run while their graphic is in view. Mobile navigation supports Escape; all format choices are keyboard-operable buttons.

The arena also has a local pause that freezes its motion and sequence, plus visibility handling for offscreen courts and background tabs. Reduced motion keeps all content readable and the disruption control reveals the final result immediately. On phones the courts reflow to two columns; the updated call appears directly beside Court 2 as well as in the operations rail. Desktop, 375px mobile, replay, local pause/resume and Chrome's reduced-motion emulation were checked during the 11 December update.

Verification: production build passed; the desktop, 375px and 360px mobile layouts were inspected in Chrome. Mobile navigation, format selection and the pause control were exercised. The manual, auto and late schedule scenarios were exercised (2/0/0 court clashes; 17:00/13:00/13:30 finish). Saving the demo score was checked through all three result destinations. All visuals and data remain illustrative, and demo/proposal links open an email draft. No backend integration or deployment is included.

The section inventory below describes the **preserved original** design.

## Run it

```bash
npm install      # first time only
npm run dev      # opens http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the built dist/
```

## Where to change things

| To change... | Edit |
|---|---|
| **Any text, numbers, names or demo data** | `src/data.ts`. All copy lives here, grouped by section |
| Brand colours, fonts, shadows, type scale | `src/index.css` (`@theme` block). This is the only place tokens are defined |
| Section order, or adding/removing a section | `src/App.tsx` |
| Fonts loaded from CDN, page title, meta | `index.html` |
| Logo | `src/assets/khelo-tech-logo.png` |

## One file per section

| # | Section | File |
|---|---|---|
| 0 | Sticky nav, 7-step journey rail, Pause animations button | `src/sections/Nav.tsx` |
| 1 | Hero, live bracket, the 4 metrics | `src/sections/Hero.tsx` |
| 2 | What breaks when tournaments scale (**pinned scroll scene**) | `src/sections/Problems.tsx` + fragments in `src/components/ProblemFragments.tsx` |
| 3 | One athlete, one record (card travels along a track as you scroll) | `src/sections/AthleteRecord.tsx` |
| 4 | Seven-step journey overview | `src/sections/Journey.tsx` |
| 5 | Formats bento with live diagrams | `src/sections/Formats.tsx` + diagrams in `src/components/FormatDiagrams.tsx` |
| 6 | Auto-scheduling board, KPIs, phone notification | `src/sections/Scheduling.tsx` (KPI maths in `src/lib/schedule.ts`) |
| 7 | Scoring story, 5 frames (**pinned scroll scene**) | `src/sections/Scoring.tsx` |
| 8 | Rankings and reports bento | `src/sections/Reports.tsx` |
| 9 | Final CTA and footer | `src/sections/FinalCta.tsx` |

Shared pieces live in `src/components/ui.tsx` (container, section header, reveal, product frame, tags, sparkline, buttons). Motion helpers live in `src/lib/motion.tsx`.

## How the motion works

- **Pinned scenes** (Problems, Scoring) only run at 1024px and wider. They use CSS `position: sticky` and motion's `useScroll`. Scene length is the `h-[340vh]` / `h-[380vh]` class. Timing constants (`appearAt`, `FLY`, `SWAP`) are at the top of `Problems.tsx`.
- **Below 1024px, or with "reduce motion" switched on in the OS**, the same sections render as a normal stacked layout with readable final states.
- **The Pause animations button** in the nav stops every loop (format diagrams, scheduling autoplay, rotating units) and shows each one's final state.
- **Scheduling KPIs are computed, not typed.** They come from `manualPlan`, `autoPlan` and `latePlan` in `data.ts`:

  | Plan | Clashes | Players without rest | Utilisation | Day ends |
  |---|---|---|---|---|
  | Manual | 2 | 3 | 44% | 17:00 |
  | Auto | 0 | 0 | 100% | 13:00 |
  | Late | 0 | 0 | 91% | 13:30 |

  If you change a plan, the numbers update. Re-check that `autoPlan` still shows 0 clashes and 0 rest issues.

## React Bits components used

They were copied into `src/components/reactbits/`: `SpotlightCard` (format tiles), `RotatingText` (scoring units) and `CountUp` (hero metrics). React Bits is MIT + Commons Clause. You can use these components inside the product, but do not redistribute them as a component library.

## Placeholders to replace before launch

- All athletes, officials, scores, schedules, standings, rankings and report figures are **fictional demo data**. The district names are real places in Uttarakhand, used only as demo labels.
- The 4 headline metrics are agreed copy (60-80%, Zero, 3x, 100%). Confirm their source before launch.
- The UI mocks are illustrations, not screenshots of the live product.
