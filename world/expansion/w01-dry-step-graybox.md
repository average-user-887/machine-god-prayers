# W01 · Dry Step Ward: prove the neighborhood before dressing it

**Deliverable:** a private, independently launchable Godot 3D graybox of the proposed Dry Step Ward. R30b stays sealed. A walkable new branch is the goal, not a second full game export or an alteration of canonical geography.

## Inputs and priorities

- [Construction grammar](construction-grammar.md) controls support, salvage, route and water limits. [Dry Step Ward](dry-step-ward.md) controls topology. Block out the proposed district as an independent preview; no real-world engineering or construction claims.
- First walk: U–A–E–F–D–A. Second walk: L–B–C–D–A–B. Keep the two retained flights apparent: the **lower local L–B–C segment** is step-free, not the entire lower loop. Bright/dry is not a permission rule. Foot access from A and the known edge at C do not depend on solving anything.
- One clean cart demonstration line, U–A–E–F at the same retained height, with visual turn pockets and a parked cart-shaped datum; no cart simulation or route extension. Separate clean handoff, dirty caretaker path and sealed supplies; H is view-only and Q is a true no-build boundary. No implicit collision across the wet skirt or through the cart.
- Start with a top-down tilted playable camera and an ordinary eye-height reference frame. Use a restrained chalk/oat palette and geometric evidence that survives desaturation. Add three contrasting stationary markers for hand activity, not full animation, advanced assets, audio, dialogue, timers, reward/state systems or per-frame AI.

## Dispatch and integration

1. **World builder:** Write only the separate geometry/map script and exposed landmarks. Place stable ground, supporting legs, two elevation bands and paths. Publish a machine-readable edge list plus positions, including unwalkable boundaries.
2. **Player/shell builder:** Independently write only project setup, launcher/README, player locomotion/camera and world hookup. By default run on desktop keyboard. The main scene is the simple entry, not a mod to R30b. Agree to `scripts/ward_geometry.gd` as a non-auto-loading world node and `scripts/player.gd` as its separate player. Geometry exports paired arrival/landmark coordinates. If integration details differ, the two owners exchange a short contract before writing; no overlapping file ownership.
3. **Independent acceptance:** Do not touch runtime files. Validate the edge graph and forbidden routes, record fixed view receipts and test actual Godot input from both arrivals, all allowed edges, turning pockets with the datum, and failed movement into H/Q. Distinguish deterministic tests from human usability. No browser or versioned export until the integrated source passes cold import.
4. Integration reviews file scope, exact source and screenshot receipts. Keep minimum dependencies and no new plugins. Retain the playable build only if real traversal passed. If stairs or cart readability fail, keep an explicit missing gate; do not make a decorative screenshot pass.

**Stop line:** stable Graybox with a read-only gate and quiet handoff. W02 may be planned in parallel, not implemented until W01 succeeds or is formally held with a named fallback.
