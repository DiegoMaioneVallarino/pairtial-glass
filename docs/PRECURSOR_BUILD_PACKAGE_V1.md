# Precursor v1 — Development Mission & Build Package

The complete optional format has eight Soul documents and six Last Update documents. See PRECURSOR_SOUL_V1.md, PRECURSOR_METADATA_V1.md, PRECURSOR_CHANGE_MANIFEST_V1.md and PRECURSOR_CHANGE_DOMAIN_V1.md. Verification, audit, approvals, test logs and publication receipts remain in Glass; no verification.json is part of the standard.

## Last Update CSV deltas

The optional delta documents are exact root-relative `lucid-build/last-update/n-features.csv` and `lucid-build/last-update/build-roadmap.csv`. They are not full inventories. Exact headers:

```csv
operation,previousStatus,id,name,domain,status,buildIds
update,planned,F042,Proof dependencies,graph,implemented,B104
add,,F043,Graph comparison,graph,planned,B104
```

```csv
operation,previousStatus,id,version,title,domain,status,featureIds,dependsOn
update,planned,B104,0.104,Dependency visualization,graph,completed,F042;F043,B103
```

These are illustrative, not Glass's own feature IDs. `add` requires an unused ID and empty previousStatus. `update` requires the existing ID and exact previous status; it replaces the full row. Deprecate using update; deletion is not supported. Duplicate operations are rejected. Agents cannot promote a feature to verified. Both inventories are projected together, validating references and cycles using Soul v1. The two CSVs may be omitted independently; a build with neither is handled conventionally. `summary.md` is optional human-readable prose and is not a certification.

For a delta package, commit.json must carry projectId, version and roadmapBuildId; these must match change-manifest.json and change-domain.json if supplied, and the current Soul identity if present. A missing Soul inventory may be initialized by add operations. The complete format remains optional.

## Prepare a package before archiving

Open the existing Soul panel and load a reviewed reference. Expand Development Mission & packages, select an incoming ZIP and hold-confirm preparation. Glass reads its actual ZIP bytes using the existing importer, rejects excluded paths, the older pairtial-delivery protocol, verification.json, or overlapping generated documents, and creates a **derived ZIP** preserving admitted payload bytes. It generates the relevant cumulative Soul CSVs and progress.json, declares generated changes in change-manifest.json, and inserts materializedBaseDigest (SHA-256 of the registered inventory) into commit.json. It does not modify or expand change-domain.json. It does not write to the repository or alter any archived snapshot. The original ZIP is retained by the user. The generated ZIP has a 32 MiB limit and root wrapper detection uses the registered root name. Arbitrary wrappers must be removed first.

Import the derived ZIP through Varias builds and use existing inspection, approval, safe apply, tests and Git mechanisms. All cumulative documents are written by the same existing safe-apply transaction as the code. Before execution the inspector projects deltas again against the current reference and compares the supplied cumulative document bytes and materializedBaseDigest. Raw deltas, changed projections and stale references produce semantic issues in Assisted or Controlled mode. Free does not require materialization; raw deltas in that mode are stored as ordinary files, not accumulated. Explicit overrides remain available; the filesystem protections are not bypassable. No automatic materialization of an already archived chain; prepare each delta against its immediate base. Preparation is not proof of semantic correctness or a verification receipt. Legacy individual import remains outside this policy.

## Development Mission v1 (initial Hexagon contract)

The mission ZIP is context, not a build. It contains:
- mission.json: format `lucid-development-mission`, schemaVersion 1, projectId, buildId, targetVersion, baseDigest, domainStatus `proposed`, selected source inventory (path, SHA-256, size), and context label.
- change-domain.json: proposed contract generated from a roadmap build, target features, domain map and protected paths. Known incomplete prerequisites block generation; no automatic permission expansion. Generated cumulative Soul paths are listed; architecture/branding/navigation/dependencies/delete/rename permissions default false.
- MISSION.md: developer instructions and delta protocol.
- context/soul/: exact existing Soul documents from the registered reference.
- source/: optional explicitly selected files matching the target domain; bytes hash checked against the reference. Obvious credential filenames are excluded, not a guarantee against secrets in other files. Review before sharing. No network calls or agent execution.

User may hold-confirm authorization separately, using the existing Glass domain approval registry and exact reference digest. Export does not automatically approve. The agent can use the provided contract as the last-update/change-domain.json in its returned build. Subprojects use their own reference; inherited protections are evaluated later by Glass. No agent connector or transport is implemented yet; Hexagon can consume the format as an ordinary ZIP.

## Boundaries and validation

No new dependencies, no native permission changes. A derived ZIP is not automatically approved; arbitrary semantic effects and consistency of feature descriptions with code remain unverified. The delta protocol validates IDs and states but does not prove that the implementation matches claimed features. Mission source selection is explicit; all readable Soul context is included. No automatic relevance slicing of Markdown or inclusion of historical Last Update in missions yet. Full build, Chromium/IndexedDB, Electron and Windows remain unverified; desktop/ and scripts/ were not supplied. The parent/module write restrictions of the earlier builds remain. Stabilization must test the entire path on the native application.
