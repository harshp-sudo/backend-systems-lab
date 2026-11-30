# Repository state

This repository starts from clean branch snapshots with newly created Git history.
Commit authors and committers use `harshp-sudo` with its GitHub no-reply address.

- `main` retains the baseline dashboard and lesson state.
- `feature/document-style-improvements` retains the completed narrative and visual improvements.
- `feature/lesson-improvements` contains the constitution consistency review and lesson corrections.
- `deployment` is the GitHub Pages publishing branch; releases promote the verified feature state here.

Topic IDs, routes, recall keys and the browser learning-storage contract remain stable.
The application resolves its assets from the hosting base, including `/backend-systems-lab/`.
This repository is public. GitHub Pages publishes `deployment` from the repository root:
https://harshp-sudo.github.io/backend-systems-lab/.

The [current lesson review and verification handoff](topic-requests/constitutional-lesson-consistency-handoff.md)
records the 135-lesson review and identifies its local evidence artifacts separately from
the older historical reports.

Historical specifications and reports describe earlier content checkpoints. Their Git
provenance has been omitted; local verification caches and source-object stores are not
included. They do not certify this repository's current working tree. Use current
intrinsic validation and the scoped publishing workflow for subsequent edits, and do
not manufacture historical originals from current files.

Configure author identity per repository. No global author default is required.
