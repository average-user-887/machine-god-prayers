# The Two Impressions
*Paper-playable slice · Hexi rail port · design baseline, not a Godot build*

In the lee of the print shop, Wen Shu uses a hanging coat to tell when the wind shifts. At the opposite end of the platform Amal waits with his patient and a bag of instruments he is not allowed to set on the ground. The market shift begins in five minutes. Two signed sheets grant different uses of the same narrow passage. Neither is fake.

**Time:** 12–18 minutes on paper. **Goal:** arrange the transfer, keep the market's public use legible, and leave the right authority with the right people afterward. No starting choice commits you to a route. Reading clues does not spend the fictional shift clock.

## Play area and entry points

| Place | Things a player can inspect | Human part |
|---|---|---|
| Print bench | Mask, index pins, a clean test strip, four possible impressions | Wen will show a test but will not tell you which permit wins. |
| Market aisle | Original market grant, pin holes on the notice plate, a windproof adjacent bay | Bari will consider moving, but only if given help before setup. |
| Clinic platform | Clinic grant, narrow passage, witness slate, unlit night signal | Amal knows the minimum continuous time needed to cross. |
| Watch kiosk | Hour dial, two stop paddles, paper issue rack, empty reply square | The watch can hold a manual route. It cannot grant an absent person's consent. |

All four are accessible before the first action. The best starting point depends on what the player notices. A local hand-crank test lamp and paper process mean arriving without a prior-region upgrade never softlocks the scene.

## Clue cards

1. **Market grant:** Bari has the passage from 17:00 to 18:00. The dated signature matches the public duplicate. It has not been revoked.
2. **Clinic grant:** Amal has permission to request one exclusive interval of **six consecutive minutes** between **17:10 and 17:30**. The second signature explicitly preserves the market grant. A market witness and the clinic witness must both acknowledge the *actual* transfer window before a common lock is used.
3. **Adjacent bay:** It keeps people out of the passage and meets the stall's weather limit. Moving a prepared stall requires Bari's agreement and one helper. Bari can cover **17:12–17:18** if the player gets Wen or the watch's spare porter to carry.
4. **Manual watch:** Both witnesses and two watch positions are available **17:20–17:26**. The stall stays put, but two people have to walk customers around it and physically keep the passage clear. This is a separate route, not a way to send an unapproved signal.
5. **Registration reference:** Viewed from the printable face, the triangular mark is at the upper left, the paired dots at the upper right, and the witness notch at the lower right. Four impressions:
    - A: correct marks, but the single center test line is pale and discontinuous.
    - B: correct relative spacing, but triangle upper right and witness notch lower left.
    - C: all three marks in their correct spots; center test line continuous.
    - D: correct triangle and dots, but witness notch at lower left.
6. **Exposure trial:** The board workshop has two witness strips. On the too-short exposure, all three marks are still aligned but the test line will not carry in the simulated readback. The other test print is a true mirror. Better alignment cannot correct insufficient exposure, and extra exposure cannot unmirror a mask.
7. **Return note:** The gate binds permission to the specific window and current issue revision. A fresh scoped paper signature can authorize a fallback. A historic scan cannot override a signed revocation. A mechanical release lets a transfer already in the passage finish clearing without accepting anyone new.

## Player actions and costs

- **Board route:** Pick an impression, test it on a scrap strip, obtain both fresh acknowledgments, confirm a helper, then pencil in **17:12–17:18**. The gate can accept the transfer in that window. Bari's stall physically moves; after the transfer the notice stays up until the stall comes back. She asks you to leave the relocation recorded on the ledger.
- **Manual route:** Ask both witnesses for **17:20–17:26**, confirm both watch positions, obtain a physical-clear check, and run the crossing without the board. The stall stays. Two people miss their other evening duties. The interlock correctly remains in its waiting state.
- **Change of mind:** A witness may revoke after agreeing but before admission. Do not repair around it. Offer the other route with genuinely fresh agreement, or report a blocked transfer and stage help with Amal. A safe pause is a truthful partial result, not a dead end.

No result authorizes tomorrow. A completed crossing has a separate received confirmation at the other side. The two valid original grants stay visible, even after the disagreement is resolved.

<details>
<summary>Facilitator key and failure conditions</summary>

**C** is the only passing impression. A is the exposure counterexample; B is mirrored; D has the wrong third reference. Never resolve permission by choosing the “better” print. A technically correct board with only one witness stays idle. The crossing takes the whole six minutes: a new 17:13 board request (or 17:21 manual request) no longer fits, even though its window is open. A request at 17:18 or 17:26 is expired, and an acknowledgment from a previous permission revision is no acknowledgment for this one. If already occupied, expiry or revocation blocks new entry but permits supervised clearing. The clock comes from the paper exercise, not a claim about a real rail or safety controller.

**Feedback instead of fail states:** “Marks agree; test line broken” for A; “Triangle on the wrong side” for B; “Third mark disagrees” for D; “Second reply not received” for missing assent; “Permission returned; finish clearing” for revocation in passage. A player can recover from any mistaken print by comparing it to the witness strip, with no lost currency or forced backtrack.

**Success checks:** both original grants preserved, six-minute uninterrupted interval, authorization scoped and returned, independent passage confirmation recorded, and a visible cost in the appropriate scene. No one has to visit any other region to complete either route.

</details>

## Build handoff

The [reference model](two-impressions.mjs) exercises eligibility, expiration, revocation, and occupied clearing. It is not a real access-control implementation. Do not conflate reading a valid imprint, receiving an acknowledgment, authorization, a machine command, or physical passage. The Godot interaction should surface these as five separate visible states. Art reuse: print bench, notice frame, thermos, spare lamp, weather switch, kiosk slate. No new travel system is needed to prototype this slice.
