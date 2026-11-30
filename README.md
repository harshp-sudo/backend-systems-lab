# Backend Lab

A static learning dashboard for backend engineering and system design: 135 lessons,
46 roadmap hubs, concept-specific interactive visuals, interview practice and saved
learning progress. Lessons follow the conversational six-act teaching standard and
use a shared, standardized product domain.

## Run locally

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the dashboard](http://127.0.0.1:8000/). Use an existing server if that port already
serves this checkout. Serve the files over HTTP; opening `index.html` with `file://`
does not provide the supported module/fetch environment.

To see a visual immediately, open [Load Balancing — Big Picture](http://127.0.0.1:8000/#/system-design/distributed-systems-scalability/scaling-and-traffic-distribution/load-balancing?section=big-picture)
and compare **Route trace by round-robin** with **Route trace by least outstanding work**.
Manual actions work with reduced motion; playback is a learner choice.

Progress stays in this browser's local storage. Use **Export** before changing your
site address or browser, then **Import** at the destination. Import replaces saved
progress after confirmation.

## Deployment and handoff

- [Deployment guide](docs/deployment.md): package the public files, preview the archive,
  configure a static host, verify the deployed URL and roll back.
- [Release readiness](docs/release-readiness.md): accepted scope, measured verification,
  package checksums and the remaining publication step.
- [Lesson rollout](specs/006-migrate-anchored-lessons/rollout.md): per-lesson previews,
  interaction instructions and local review/graphic/PDF evidence.
- [Implementation delivery](specs/006-migrate-anchored-lessons/delivery.md): requirement
  traceability, preserved history and detailed verification results.

The site needs no application server, database, dependency installation or compilation.
The deployment archive contains the public runtime only. Raw reference documentation,
research, development tools, local evidence and local settings stay outside it.

## Maintain lessons

Read [the publishing workflow](docs/topic-publishing.md),
[constitution](.specify/memory/constitution.md) and
[standardized anchor](.specify/memory/anchor-system.md) before authoring.
Routine content updates use focused verification and reuse matching evidence;
shared runtime changes retain the required broader regression.
