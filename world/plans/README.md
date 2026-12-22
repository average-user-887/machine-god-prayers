# Development plan queue

- [02 — Quiet Latitude](02-quiet-latitude.md): implementation and release verification; no other slice depends on its ending.
- [03 — The Traveling Nave](03-traveling-nave.md): next to build after Slice 02 passes its runnable handoff checks.
- [04 — The Thirst Ledger](04-thirst-ledger.md): the next ready plan, committed before Slice 03 begins.

The loop is **write the next scoped plan → commit and verify it → continue from the previous committed plan → test → hand off**. Keep one ready plan ahead of the active one. GitHub plans describe work and acceptance checks; they do not prove a feature was built or tested. Retain the last runnable build under a separate version.
