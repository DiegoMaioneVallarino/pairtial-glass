# Semantic Version Recovery — v0.40.40 (experimental)

Historical Git recovery is an explicit human operation, separate from regular ZIP builds. It does not run `reset`, `checkout`, `restore`, `push` or change the index. A new commit must be created manually after reviewing the recovered files. The original history and verification evidence remain historical.

## Workflow

1. In Git Workspace select an observed commit; for a module select a recorded delivery hash. Expand **Recuperar versión histórica**.
2. Compare the selected ancestor to current HEAD. The agent requires a clean repository (including other modules), a normal local branch, no pending Git operation, an authorized backup directory and exact native scope topology. A complete comparison lists tracked changes within the authorized scope only. Protected paths and descendant scopes are excluded; other modules are counted separately. No files are written.
3. Select all eligible changes or individual files. The panel prepares a new proposal bound to the target, current HEAD, index hash, exact file list and SHA-256 before/after content. The client checks its existing inventory and configured exclusions. Hold to confirm.
4. The client captures the complete admitted reference and saves a browser snapshot. The agent recalculates the proposal, uses the existing repository-wide application lock, creates its own durable journal/backups, and applies only the selected changes via the existing safe-apply engine (including explicit removals). It checks HEAD/branch/index again after applying.
5. The client verifies the complete admitted inventory, saves a result snapshot, and records the recovery and new reference without certifying old tests. The previous snapshot and native journal remain available. An uncertain result leaves `referenceNeedsReview` enabled; do not blindly retry.

## Precursor

Soul and Last Update files are ordinary tracked files with their own classification in the preview. Selecting all eligible changes restores these alongside source code, if they existed in the chosen commit. Partial restoration can leave them semantically inconsistent; a warning is displayed. Missing historical metadata is not fabricated. No verification.json; previous evidence remains historical. Soul parsing and feature/roadmap reconciliation are deferred to v0.40.41 and v0.40.42. The history receipt is local, bounded to 100 entries, and is not signed. Existing snapshot history remains intact.

## Constraints

- Only ancestor commits with full SHA, regular tracked blobs, valid portable paths, and unchanged file modes for replacements. No symlinks, gitlinks, new executable files, mode-only changes, case-only renames, file/directory conflicts or automatic normalization; use manual Git for unsupported cases. Renames are treated as explicit removal/addition when safe.
- Existing Git command output cap limits each blob to 2 MiB; total incoming data 32 MiB, up to 2500 changes. The client additionally enforces existing inventory limits. Tracked worktree bytes must equal raw HEAD blobs; CRLF conversion or smudge filters can block recovery. Ignored/untracked files are not recreated from history; nonignored untracked files block the clean-repository gate. Protected files never become selectable.
- Root UI with registered modules remains read-only; module recovery is exposed with explicit scope write permission. Parent scope filtering is tested natively. No OS sandbox or protection from arbitrary external simultaneous writes. Stop other tools and processes before restoration.
- New native routes: POST `/v1/history/preview`, `/v1/history/execute`. Require the authorized root/module ID, exact scope catalog, target commit hash and optional selected paths; execute requires Git write authorization, explicit confirmation and fresh proposal fingerprint. Electron bridge allowlisting and Windows integration remain unverified because desktop/ and scripts/ were not supplied.
- No automatic commit or push. In particular, module restorations with deletions require manual Git review/commit; the existing automatic build-commit mechanism is not reused. Legacy ZIP/snapshot workflows remain unchanged. Browser UI and portable profile behavior of the new receipt have not been tested.
