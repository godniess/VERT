# VERT V10 validation
Base: godniess/VERT main commit 7b80734af5b675e4257035aa7b97b4a64bc1db33. The repository connector returned index blob 6480e26eb08ad2c84f611946297ca3e8116af541; direct downloaded bytes and the cached Git object matched. Other preserved source blobs matched the GitHub directory tree. No remote writes.

## Headless Chrome: 57 passed, 0 failed
Actual app DOM and synthetic fixtures, isolated local file URLs (not user's live account). Tests ran after final edits.
- PASS V9 fixture validates with unknown ID
- PASS migration leaves logs byte-identical
- PASS V10 validates
- PASS migration idempotent
- PASS old day remains V9
- PASS unknown archived ID present
- PASS last session includes draft
- PASS same-day excluded
- PASS save succeeds
- PASS key unchanged
- PASS concurrent change guarded
- PASS existing conflicts retained
- PASS absent set and day merged
- PASS merge validates
- PASS different start rejected
- PASS Monday requested exercises
- PASS Wednesday correct
- PASS Thursday correct
- PASS Tuesday and Sunday rest
- PASS Friday optional zero required
- PASS Saturday less work
- PASS iso gated
- PASS iso approved when supervised
- PASS Saturday practice replaces lifts
- PASS mobility 15 minutes
- PASS squat inputs rendered
- PASS set recorded via click
- PASS check stays session
- PASS skip keeps recorded set
- PASS restore exercise
- PASS history opens
- PASS history returns exact exercise
- PASS guide opens
- PASS guide returns workout
- PASS rest timer visible
- PASS rest timer pauses
- PASS paused timer extends
- PASS rest timer resumes
- PASS rest timer extends
- PASS rest timer closes
- PASS mobility view renders
- PASS settings render
- PASS archived history rendered
- PASS archive shown on day
- PASS negative rejected
- PASS prototype key rejected
- PASS real initialize accepts V9 and unknown IDs
- PASS exact pre-V10 snapshot
- PASS primary migration persisted
- PASS loaded logs unchanged
- PASS recovery preview does not replace data
- PASS applyImport merges
- PASS pre-import snapshot available
- PASS round-trip merged backup
- PASS explicit replace import
- PASS replacement preserves preceding snapshot
- PASS corrupt saved value protected
## Cache-worker mocked event harness: 8 passed
- Missing core prevents activation
- Complete core installs
- Activation removes prior VERT cache but preserves unrelated caches
- Network navigation succeeds
- Mismatched HTML rejected; coherent V10 shell fallback
- Offline navigation fallback
- Offline guide fallback
- Unrelated request not intercepted

## Additional checks
- Node syntax checks for app JS, guide JS, and service worker.
- Visually inspected 360px iframe of Monday session and set-entry card in Chromium. Buttons, input cells and fixed navigation visible without horizontal clipping in the inspected views.
- Archived unknown exercise IDs stay visible and exportable; no inferred units.
- 100 sports and 50 website references selected from search results, not 150 full-text critical appraisals.

## Not validated
- Real GitHub Pages deployment and same-origin upgrade from a live installed V9 PWA; service-worker network behavior checked by mocked event harness, not actual offline installation.
- Actual user backups, Safari/iOS, Android, multi-device sync, external MediaPipe model and external videos; no physical training or technique outcomes tested.
- Visual review sampled workout and set-entry view, not every screen/device. Browser scroll/focus changes were tested through navigation actions, not all screen-reader flows.
- Storage is browser/origin specific. A backup can be merged within one calendar block; there is no cloud sync or automatic date rebasing.
