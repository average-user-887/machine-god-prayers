# Development plan queue

1. [02 — Quiet Latitude](02-quiet-latitude.md): finish the independently playable second chapter.
2. [03 — The Traveling Nave](03-traveling-nave.md): next slice, after the previous runnable checkpoint.

The loop is **write the next scoped plan → commit and verify it → continue from the previous committed plan → test → hand off**. Keep one ready plan ahead of the active one. GitHub plans describe work and acceptance checks; they do not prove a feature was built or tested. Retain the last runnable build under a separate version.