# W826 / W827 — Actual active camera ownership

W803 independently confirmed the W802 full-depth correction: 124/124 source and packed, original depth counterexample reproduced. A new meaningful counterexample changes the actual viewport current camera while the old study camera remains valid. An observation can still be accepted from the stale study view even when the real current camera cannot see the marker.

## W826 author
Separate correction, preserve exact prior source, pack and adverse. Require the actual viewport's current camera identity and correct viewport ownership, not merely a retained Camera3D object. Observation start/end context must bind the active camera and its existing depth/projection, transform and geometry checks. A camera switch, deletion, focus loss or stale snapshot must invalidate pending/proof; returning to the valid camera requires a fresh observation. Maintain ordinary correct visual and input behavior, compact and cold paths, and no global changes. Use realistic external actual test fixtures, not arbitrary geometry tampering. Freeze source and driver; actual source/pack replay only during exclusive native slot.

## W827 independent
Replay W803's original depth and active-camera adverse and all accepted W802 controls, then challenge an independent real view-ownership condition with normal recovery. Actual geometric/camera gate only; native GPU/actual aesthetic visibility/current world remain separate. No release adoption.
