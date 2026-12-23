# Coordinated production queue — W258–W269

The current playable checkpoint is W251: the Court, Banks and Reeds connected walk. The goal of this wave is one coherent field expedition, not six unrelated demos. The player notices a physical clue, tests it, repairs a bounded machine, hears/sees the result, and learns what changed in the surrounding community. The world clock offers optional opportunities, not a global countdown. Later collective progress accelerates without forcing players to hurry.

## Ownership and shared contracts
- Story/world: scene and event IDs, character motivations, regional voice/culture briefs; no implementation ownership.
- 2D/visual: painted clue cards, diagrams, journal/UI and icon assets; original artwork or recorded provenance. Later motifs are inspiration, not copied sacred material. No overwrite of gameplay files.
- Mechanics: isolated candidate branch based on the exact playable checkpoint, one scene/interaction owner; stable IDs; save migration and explicit state changes. No production merge.
- Consistency/QA: separate from author, validates narrative, physical plausibility, route/collision, focus/carry, save/load, accessibility and event consequences. Freeze evidence and report PASS/HOLD, never silently patch the author’s artifact.
- Integration/release: sole production writer and pack/export owner. Pin inputs, reconcile interfaces, run cold and packed regressions, and reject unsafe/unadmitted candidates.
- Audio: resource-aware generation, original or licensed source provenance, role-based voice direction, stems and loop metadata. HPServer acceleration when actually reachable; otherwise bounded cloud sample/CPU work. Never contend with an active GPU job or disrupt a service; queue local music, speech and SFX separately.

## Two queued slices per lane
| Lane | Next | Following |
|---|---|---|
| Story/world | W260: scene-ID and clue crosswalk for the Court/Banks/Reeds expedition, optional witnesses and event windows; player-facing text only. | W261: regional extension atlas, staged Slavic/Nordic/Germanic inspirations and climate-specific repair evidence; connect to later sites via geography, not a new portal. |
| 2D/visual | W262: coherent field notebook, clue/repair diagrams and accessible icon kit keyed to W260; pastel painterly, readable at game scale. | W263: location and character reference cards, region-specific materials and salvage silhouettes; reusable UI-safe crops, source and license ledger. |
| Mechanics | W258: clue notebook/observation-to-action persistence in the existing connected walk; evidence IDs and save/load, no repeated rewards. | W259: bounded repair and helper feedback on that same walk; optional time-aligned event outcomes, no global failure clock; explicit player choice. |
| Consistency/QA | W264: independent exact-source audit of corrected civic/crew candidates, old holds, save and input edges; produce admission receipt. | W265: end-to-end narrative/physical/audio/visual consistency audit of the connected expedition, including accessibility/clock and provenance. |
| Audio | W266: package original environmental ambience, machinery diagnostics and character variants for the same scene/event IDs; level-match and inspect decoded outputs. | W267: develop local generation and mixing tooling, separate source/stems, low-VRAM model gates and serial GPU admission; produce matching music/voice/SFX only when source licensing and execution are verified. |
| Integration/release | W268: pin W251, map admitted donor inputs, route/signal/event ID contract and regression matrix; only promote cleared assets. | W269: one connected playable release from W268, with exact Windows/Web matching package, rollback point, human-readable changelog and independent packaged regression. |

## Wave gate
W260 and W258 define stable IDs before the visual/audio production maps are finalized. W264 can run immediately on existing frozen corrective donors. W268 can preflight immediately but may only join donors after independent admission. W265 reviews the composed candidate before W269 export. Keep two ready plans per lane; when one finishes, refill it before dispatching its next slice. Reprioritize the shared expedition first, not unrelated novelty. No bypass of independent HOLD, no claim of native GUI validation without an actual run, and no private story material in public artifacts.
