# W848 / W849 — Actual own context observation and denied controls

W825 independently accepted W824's strict primitive guard and valid typed continuation. It found another narrow ordering issue: an independently supplied well-typed actual context change attached to a rejected pause or redundant resume can be ignored, allowing old evidence to reappear later. This is purely symbolic; the story and runtime remain unchanged.

## W848 author
Preserve W824 and W825 adverse. Make the API distinction explicit: independently observed actual current own context is processed before eligibility of a pause/resume action; a rejected hypothetical request that supplies no authenticated observation is not treated as actual. For an exact own token with a well-typed actual withdrawal/owner-epoch change, retire the stale encounter even if the associated action is denied or a no-op, without advancing time or granting anything. Matching-context denied actions remain inert; foreign/stale/malformed data must not mutate another owner. Preserve genuine pause/offline and valid after-window continuation with current willingness. Replay prior cases and both action types/withdrawal and epoch combinations; add mixed fresh/foreign/reappearance/recovery. No countdown, core path, runtime, save or public canon change.

## W849 independent
Reproduce four old variants and all typed/malformed regressions, test actual observed change vs denied hypothetical proposal, repeated no-op action with old/current tokens, valid recovery and independent staged compare. No story change or actual implementation claim.
