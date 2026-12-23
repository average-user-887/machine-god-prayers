# Adversarial review and measured growth — W144–W145

This is an additional gate within the Common Work and Second Dawn sprint, not a replacement for W138–143.

## W144: independent challenge pass
- Review the frozen Riverward baseline and each new isolated donor by someone other than its author. Reconcile sprite/model/material licenses, exact archived bytes, scene ownership, native input tests and proof-state semantics. Geometry: inspect stairs, ramps, rail ends, doorway lips, collider extents, player capsule, low ceilings, camera occlusion and model animation extremes. Examine both directions and low/wide camera views; verify alternate routes stay usable.
- Art: verify exposed seams, unintended mesh intersections, z-fighting, terrain contact and character clothing/hair/gesture at rest and extrema. Render representative views where available. Do not equate headless assertions or a static model render with actual in-game clipping coverage.
- Audio: listen to decoded renders; verify loop boundaries, peak/clipping, speech intelligibility, independent voice identity, exact rights and source. No forced playback or asset that masks puzzle clues.
- Every defect gets a reproducible case, severity, owner, minimal fix, and held-out verification after fix. A test failure means hold integration; absence of evidence means unverified, not pass.

## W145: gradual expansion
- Freeze the corrected first join before extending. Add one optional civic destination and one observable crew effect; both must be reversible and preserve earlier routes and saves.
- Recheck W129 controls, notebook migration, return paths, legibility, collision and accessibility on every merge. The late curve accelerates by sharing verified methods, not by jumping over milestones.
- Next plan is based on actual player evidence and unresolved defects; no indefinite unchecked feature accumulation. Keep stable prior source and packages, private code, and public design provenance.

A reviewer may pass static scope and still hold graphical/platform claims. Fix all defects found; do not claim every possible clipping problem has been eliminated without observing the relevant view and route.