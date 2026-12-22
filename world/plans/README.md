# Development plan queue

- [02 — Quiet Latitude](02-quiet-latitude.md): runnable second chapter, independent of the rail port.
- [03 — The Traveling Nave](03-traveling-nave.md): in release verification.
- [04 — The Thirst Ledger](04-thirst-ledger.md): next to build after Slice 03 passes handoff checks.
- [05 — The Choir of Shelves](05-choir-of-shelves.md): the next ready plan, committed before Slice 04 begins.

The loop is **write the next scoped plan → commit and verify it → continue from the previous committed plan → test → hand off**. Keep one ready plan ahead of the active one. GitHub plans describe work and acceptance checks; they do not prove a feature was built or tested. Retain the last runnable build under a separate version.
