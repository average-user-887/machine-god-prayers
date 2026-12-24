# W802 / W803 — Actual marker depth-frustum gate

W793 independent source/pack replay confirmed 103 checks each and old 8/9 adverse. New camera far-plane case exposes an ordinary interaction false positive with a marker on-screen but outside the camera frustum.

## W802 author execution
Preserve exact W793 and independent adverse. Separate source-only correction: require actual frustum inclusion of every required transformed marker corner (not merely projection inside the viewport), and include camera projection/depth parameters in the observation context. Invalidate stale evidence on any changed camera depth/projection. No arbitrary threshold relaxations or cosmetic masking. Keep focus/cold/compact/occlusion/recovery controls and original runtime behavior elsewhere untouched. Freeze source plus external driver; actual engine only after explicit exclusive slot. Reproduce old adverse first, then execute source and packed positive/negative, including near/far clipping, edge boundary and restored legitimate view.

## W803 nonauthor
Reproduce exact old adverse and all new tests; independently select a physically meaningful visibility or stale-observation condition. Stop on genuine adverse, release shared engine immediately. Distinguish geometric admission from actual rendered visibility, native GPU and product acceptance. No current-world integration or promotion.