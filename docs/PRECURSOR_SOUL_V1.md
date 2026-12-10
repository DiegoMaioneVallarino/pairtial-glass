# Precursor — Soul v1 (experimental, Glass v0.40.41)

Soul belongs to the selected project root, not to Glass's verification store. Eight optional documents live under `lucid-build/soul/`. Neither a declared feature status nor `progress.json` is evidence of test success. There is no `verification.json`.

## Contracts

- `identity.json`: `{ "schemaVersion": 1, "projectId": "example", "name": "Example", "purpose": "Describe its purpose" }`. Use a persistent project identifier, distinct from the optional display name. A change to an existing identity triggers a semantic issue.
- `n-features.md`: human-readable descriptions organized by stable feature ID. Markdown is rendered as text by the editor; it is not interpreted as a permission or a proof.
- `n-features.csv`: exact header `id,name,domain,status,buildIds`. Status: `planned`, `partial`, `implemented`, `verified` (declaration only), `deprecated`. Use semicolon-separated IDs within relationship cells. Rename a feature by changing its name, not its ID. Deprecate IDs rather than removing them.
- `specs.md`: functional specifications and acceptance conditions in prose.
- `style-alignments.md`: visual and interaction constraints in prose.
- `architecture-alignments.md`: architectural constraints in prose; optional machine-readable block below. Do not infer permissions from prose.
- `build-roadmap.csv`: exact header `id,version,title,domain,status,featureIds,dependsOn`. Status: `planned`, `partial`, `implemented`, `completed`, `deprecated`. Versions accept numeric dotted identifiers with optional `v` prefix; build IDs and versions unique. `dependsOn` references existing build IDs; cycles are rejected. Both CSVs support BOM, CRLF and standard double-quoted cells; relationship IDs are separated by semicolons. Identifiers are case-sensitive, ASCII alphanumeric plus `_.:-`, up to 150 characters. Cross-references are checked when both catalogs are present. Both directions of links can be supplied, but reciprocity is not enforced in this increment.
- `progress.json`: schemaVersion 1; cached projection only. The engine ignores supplied counts and recalculates separate feature and roadmap ratios, excluding deprecated items; zero denominator produces null. `implemented` + declared `verified` count toward declared implementation; `completed` counts toward declared roadmap completion. `declaredVerified` is NOT Glass evidence. The projection is generated on export. No automatic repository rewrite occurs.

Each document is limited to 512 KiB; CSVs to 10,000 data rows. Unknown optional JSON properties are not used to grant authority. Missing files are normal for partial adoption. Malformed or unavailable files are identified separately. The editor shows up to 200 features/builds while keeping the complete text.

## Domain mapping example

A literal or recursive path rule is relative to the selected workspace. Protected paths have priority. If a file maps to more than one domain, all mapped domains must be listed in the Change Domain. `alignment` is optional and explicitly maps to the existing operation flags (`architecture`, `branding`, `navigation`, `dependencies`, or `functional`).

```lucid-domain-map
{
  "schemaVersion": 1,
  "domains": [
    {"id":"graph","paths":["src/graph/**","tests/graph/**"],"alignment":"functional"},
    {"id":"visual-style","paths":["src/styles/**"],"alignment":"branding"}
  ],
  "protectedPaths": ["src/graph/kernel.ts", "modules/eye/src/critical/**"]
}
```

In Assisted/Controlled chains, the pre-delivery Soul adds semantic issues for unknown identities/builds/features/domains, roadmap version/target mismatches, protected and unmapped paths, alignment permissions, and ID removals/identity changes in the proposed merged Soul. Newly declared feature additions may be introduced, subject to the existing domain approval. The incoming Soul cannot widen the pre-delivery map for the current operation. Parent `protectedPaths` are evaluated on descendant paths translated relative to each ancestor; parent domain classifications are not inherited as module classifications. Ancestors with unavailable/review-required references emit an issue. The policy uses saved, project-scoped inventories and verified reference bytes (cache or hash-checked read of the bound handle). It is not a live scan of every ancestor: external changes to ancestor references may remain unknown until refreshed. Fingerprints include the observed Soul context so old file/build exceptions may require renewal. Existing explicit semantic overrides and the independent native filesystem boundary remain unchanged. Traditional root projects with no Soul and no incoming Soul retain the original path. Free ignores semantic issues. No language model is invoked; arbitrary code semantics are not inferred.

## Workflow

Open the existing project or module dashboard, expand Precursor · Soul, then load its bound reference. The panel reads only the eight exact root files, never another module's Soul. Prepare missing documents from templates without overwriting known/unreadable documents. Edit the local draft; the progress projection is generated rather than editable. Hold-confirm export produces a ZIP with changed Soul files only, without modifying the repository. Import it as a partial build using the Composer (one ZIP is supported); controlled mode may require a manifest/domain approval or an explicit exception. Edits are local to this panel until exported; not durable drafts. The panel detects stale registered references, but does not live-monitor the filesystem. A project with a read-only/unavailable reference may require rescanning or reconnecting the agent to obtain original bytes. New projects are not automatically migrated and no Soul files are automatically created in Glass's own repository in this increment.

No automatic accumulation of Last Update CSV deltas, mission generation, signed evidence, or automatic commit of Soul edits here; those are next-phase concerns. Legacy individual importer remains outside semantic policy. No new npm dependencies or native permission changes. Full build and browser/Electron/Windows validation remain open. Desktop and scripts sources are missing.
