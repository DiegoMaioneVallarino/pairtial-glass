# Precursor — metadata slice (v0.40.36)

This release implements the first optional part of the proposed 14-file Precursor format. It does not implement Soul ingestion, domain policy, feature updates, or verification. Verification belongs to Glass and not to the package.

## `lucid-build/last-update/commit.json`

```json
{
  "schemaVersion": 1,
  "projectId": "example",
  "version": "0.1.2",
  "previousVersion": "0.1.1",
  "buildType": "partial",
  "roadmapBuildId": "B012",
  "commit": { "message": "feat: add example capability" }
}
```

Required: schemaVersion (1), version, buildType (`full` or `partial`), and commit.message. projectId, previousVersion and roadmapBuildId are optional declarations. Numeric version has 2–5 components, optional v prefix; message length <= 1000, JSON <= 32 KiB, UTF-8. Unknown fields are ignored. Metadata is advisory, not authorization. It is not a verification receipt. Root discovery uses the same linked-root wrapper rule as the chain archive; the exact mapped path is used, never a nested module's descriptor. A manual wrapper edit invalidates metadata inspection; the user may read the descriptor again. Project identity and previous version are displayed as declarations, not validated against a live repo at this stage. Soul presence is only detected in the ZIP.

## Workflow

Open Varias builds (also accepts a single ZIP) or a module Build Playground. New batches are appended and only the new batch sorted by the effective version. The editor suggests the version, type and commit message from the descriptor; all are editable. Missing or invalid metadata permits manual editing. Version/name and type discrepancies are advisory. Existing draft rows can read commit.json explicitly. Replacement ZIPs are re-inspected and do not inherit the old ZIP's message. Metadata edits are persisted by ZIP identity with the draft and the final message is archived by snapshot ID. The archive reconciliation checks that message too. In the runner, Metadatos del ZIP is the default; missing messages fall back to version. Explicit version, detailed and imported-sheet modes remain available; manual runner edits win. No mode grants new file permissions. Existing archive safety, no implicit deletes, Git guards and user confirmation remain in force. The older individual delivery surface (Una build) is unchanged; use the composer for this metadata workflow.

## Planned roadmap

- 0.40.37 Build Pipeline, Change Manifest & Motion
- 0.40.38 Domain Integrity, Override & Process Recovery (Free / Assisted / Controlled; explicit human override of semantic restrictions, not filesystem safety)
- 0.40.39 Git Workspace & Semantic History (including CI status separately from publication)
- 0.40.40 Git History & Semantic Version Recovery
- 0.40.41 Precursor Foundation & Soul Engine
- 0.40.42 Precursor Build Package & Development Mission
- 0.40.43 Stabilization & Development Intelligence Gate

Complete Precursor target: soul/identity.json, n-features.md, n-features.csv, specs.md, style-alignments.md, architecture-alignments.md, build-roadmap.csv, progress.json; last-update/commit.json, change-domain.json, change-manifest.json, n-features.csv, build-roadmap.csv, summary.md. Adoption is independent of policy mode. Verification remains external. No verification.json in the project format.
