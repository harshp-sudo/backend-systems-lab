# Quickstart: Implemented Pilot Acceptance

The widget assets and acceptance runners are implemented. Use these commands to verify the pilot; actual executed outcomes and any pending gates are recorded in [delivery.md](delivery.md). See [widget contract](contracts/visual-widgets.md), [pilot contract](contracts/pilot-lesson.md) and [data model](data-model.md).

## Prerequisites and baseline

From the repository root, use Python 3, Node and the pinned packages in `tests/dashboard/requirements.txt`. Browser/PDF checks need the corresponding Playwright Chromium installation and `pdftotext`. Use an existing suitable environment or create one; install dependencies only when needed:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r tests/dashboard/requirements.txt
.venv/bin/python -m playwright install chromium
```

Before implementation changes, preserve the manifest and the pilot's IDs/recall inventory outside the publication tree. Record unrelated work separately:

```sh
cp -n manifest.json /tmp/backend-lab-caching-pilot-manifest-before.json
git status --short
```

The plan's research explains the authoritative content and stable identities. Do not overwrite an earlier implementation baseline during a rerun.

## Cheap checks

Run the content, identity, state and deterministic model checks:

```sh
python3 -m unittest discover -s tests/content -q
node --experimental-default-type=module tests/dashboard/test_catalog.mjs
node --experimental-default-type=module tests/dashboard/test_learning_state.mjs
node --experimental-default-type=module tests/dashboard/test_visual_widgets.mjs
.venv/bin/python tools/check_topics.py --baseline /tmp/backend-lab-caching-pilot-manifest-before.json --paths index.html app.js --static-only --report /tmp/caching-pilot-static.json
```

Expected: whole catalog intrinsic validity, only the pilot mapped to v3, matching v3 research, exact preserved identities, and model transitions below. The static runner intentionally leaves browser/print pending; it is not final acceptance.

## This session's browser environment

The verification environment uses the pinned `.venv` packages and an extracted browser
library without changing system packages. For reruns in this same session:

```sh
export PLAYWRIGHT_BROWSERS_PATH=/tmp/backend-lab-browsers
export LD_LIBRARY_PATH=/tmp/backend-lab-browser-libs/extracted/usr/lib/x86_64-linux-gnu
```

A normal Playwright installation with its OS dependencies does not need these overrides.
Browser checks open local sockets and use the existing Mermaid/highlight CDN assets.
If a runner is interrupted, its incomplete gates remain pending; the catalog can reuse
only successful matching checkpoints with intact PDF hashes.

## Four-state walkthrough

Open `#/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals`. With default manual mode, Request queues work and Step completes it. Reset before each sequence:

| Case | Actions from reset | Expected result |
| --- | --- | --- |
| Cold miss | Request, Step | One request, one origin read, fresh scoped entry, explained miss/fill path. |
| Usable hit | Request, Step, Request, Step | Two requests, one origin read, explained hit. |
| Expiry | Request, Step, Advance time, Request, Step | Simulated time passes 30 seconds; refreshed entry, two requests/two origin reads. |
| Cache unavailable | Set unavailable, Request, Step | Explicit cache failure and bounded origin path; one origin read, no populated entry. |

Each case meets the five-action bound. Pause/Play/Step use the same model; completing or stepping a path twice must not increment counters twice. Scope mismatch and an exact expiry boundary are model/fixture tests. The accompanying lesson explains that a sequential demo does not model fleet concurrency.

## Browser, fallback and learning-state journeys

The content runner owns its server for catalog checks. The widget runner also owns an alias-capable server, readiness and cleanup; while that server remains live it runs the widget journeys and the existing full dashboard regression against both served bases:

```sh
.venv/bin/python tests/dashboard/check_visual_widgets.py --report /tmp/caching-pilot-widgets.json --dashboard-report /tmp/caching-pilot-dashboard.json --dashboard-pdf-dir .cache/caching-pilot/dashboard-pdfs
```

The runner's three output arguments are defined in the [widget contract](contracts/visual-widgets.md). It passes its live root/project URLs to the existing dashboard check and propagates any failure. No manual alias, environment variable or long-running external server is required. For manual reading only, `python3 -m http.server 8000 --bind 127.0.0.1` serves the root URL but does not independently supply the project-prefix alias.

Required outcomes:

- Keyboard/touch use at 360 pixels and desktop in both themes; labels and controls remain legible, no page overflow, meaningful completed-result announcements.
- Reduced-motion changes, off-screen/page-hidden/closed-disclosure pausing, and user pause choice remain respected; no autoplay restart after a conflicting preference change.
- At least 20 open/leave cycles, rapid navigation, same-lesson section jumps, theme updates and retries: one response per action, no stale destination updates, owned resource registrations return to baseline. Instrument owned resources rather than equating global browser memory fluctuations with a leak.
- Unknown names, unavailable manager/definition assets, malformed declarations, partial setup failure, delayed completion after leaving, and failing cleanup remain local; a second valid instance continues working.
- Seed existing mastery/confidence/review state and an unknown imported record, interact/navigate/reload/export/import, and verify preservation. No widget action masters a lesson or completes a review.

## Full rendering and print gate

```sh
.venv/bin/python tools/check_topics.py --all --baseline /tmp/backend-lab-caching-pilot-manifest-before.json --report /tmp/caching-pilot-catalog.json --pdf-dir .cache/caching-pilot/catalog-pdfs
```

Expected: every current topic and hub passes rendering, mobile/theme and actual full-answer PDF comparisons. Shared-runtime changes still require the dashboard and widget results above; a pending overall report cannot be called delivery. Inventory derives from the current manifest, not a historical fixed count.

Print the pilot before setup, during paused playback, and after each state. Verify authored state explanations and all deep-dive/interview answers, with controls hidden and reading/disclosure/playback choices restored afterward. Inspect light/dark layouts, not only extracted text. Missing widget assets must still leave a meaningful printable lesson.

## Editorial and delivery review

Read the lesson with deep dives closed; check the 90-word opening, section signposts, warm voice, coherent concept-first story, anchor naming and objective alternatives. Open every answer: four foundational cards and six complete domain scenarios, with all three answer parts and valid named sources. Confirm typed error caching is distinguished from false “not found” and durable operation records from disposable copies.

Record actual source verification, queries/dates, editorial findings and executed acceptance results. Do not add generic public provenance paragraphs, modify frozen evidence or certify unchanged lessons as v3. No acceptance result in this guide is pre-approved by the planning artifacts.
