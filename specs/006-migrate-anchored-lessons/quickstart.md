# Quickstart: Rollout Acceptance

The completed site's deployment instructions are in [the deployment guide](../../docs/deployment.md),
with final package and handoff status in [release readiness](../../docs/release-readiness.md).
This page describes verification, not a requirement to repeat the migration before deployment.

This is the validation guide for the implemented [verification CLI](contracts/verification.md).
Commands exist; successful implementation does not imply a passed platform, batch or
rollout gate. Read [delivery.md](delivery.md) and `rollout.json` for current results.
Use [data-model.md](data-model.md) for record semantics and
[visual-map.md](visual-map.md) for B01–B19 membership.

## Prerequisites and initial preservation

From repository root, use Python 3.10+, Node 20 and the existing pinned Playwright/jsonschema environment plus Chromium and `pdftotext`. Reuse an existing suitable `.venv`; installation is a one-time prerequisite, not a per-batch step:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r tests/dashboard/requirements.txt
.venv/bin/python -m playwright install chromium
```

Before the first implementation edit, capture actual relevant bytes (including untracked prior work), manifest/recall identities and prior-work provenance outside the lesson publication tree. Preserve original source objects and accepted checkpoints in non-evictable `.specify/state/006-migrate-anchored-lessons/`, separately from disposable verification artifacts. The initial implementation task performs this task-local capture before the new CLI exists. Preserve its immutable result; do not replace it with a post-edit snapshot or regenerate frozen feature-003 inputs. No commit is required.

After the capture interface exists, its reproducible invocation is:

```sh
.venv/bin/python tools/check_topics.py --capture-baseline specs/006-migrate-anchored-lessons/preservation-baseline.json --report /tmp/rollout-capture.json
```

Use a new output name if that original already exists; capture must refuse overwrite. Captured does not mean validated. Subsequent commands below use the actual preserved snapshot path.

The current environment uses the standard persistent Playwright browser cache. Its sole
extra browser library was extracted locally; apply this override only while that directory
exists. Do not restore the expired `/tmp` browser overrides or reinstall per batch:

```sh
export LD_LIBRARY_PATH="$PWD/.cache/browser-libs/extracted/usr/lib/x86_64-linux-gnu${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
```

## Fast contracts and models

```sh
python3 -m unittest discover -s tests/content -q
node --experimental-default-type=module tests/dashboard/test_catalog.mjs
node --experimental-default-type=module tests/dashboard/test_learning_state.mjs
node --experimental-default-type=module tests/dashboard/test_visual_widgets.mjs
```

The implemented model test entry must cover all declared current model/variant vectors through the visual catalog, not only the old caching model. No broad browser suite is needed to prove pure transitions or cache selection. Passing these commands alone does not accept content.

## Actual preview diagnosis

Start the existing dashboard if needed, from the correct repository directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/#/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals?section=big-picture`. Use an already-running correct endpoint instead of starting another server; do not replace/kill an unrelated service. The plain server provides root hosting; the verification runner owns aliases for automated root/project checks.

```sh
.venv/bin/python tools/check_topics.py --profile widgets --paths topics/system-design/caching-architecture/caching-foundations-and-technologies/caching-fundamentals.html --baseline-state specs/006-migrate-anchored-lessons/preservation-baseline.json --preview-url http://127.0.0.1:8000/ --report /tmp/rollout-preview.json
```

Expected: distinguish unreachable/wrong/stale endpoint, missing assets, reduced motion and actual code failure. For a correct current preview, find the real graphic and use Request data → Play or Step; repeat the request and confirm a usable hit with no additional origin read. Report the actual verified URL/served-input match, not a fixture-only claim. Missing assets must preserve reading while normal enhancement remains failed/pending.

## Platform readiness and impact behavior

Implementation supplies the one shared `rollout.json` from this feature's inventory/visual map. Before bulk dependent acceptance, finish all twelve family shells with representative fixtures and stabilize shared assets/checking contracts.

```sh
.venv/bin/python tools/check_topics.py --profile release --release-target platform --all --baseline-state specs/006-migrate-anchored-lessons/preservation-baseline.json --rollout specs/006-migrate-anchored-lessons/rollout.json --report /tmp/rollout-platform.json
```

Expected: whole-catalog intrinsic/render/mobile/theme/print and required shared application/compatibility/family coverage, with each PDF generated once and reused by consumers. The result validates platform readiness only; it cannot certify 134 unauthored lessons. A successful run records an immutable accepted checkpoint in the rollout record.

On controlled fixtures/work copies, verify impact without browser launch:

```sh
.venv/bin/python tools/check_topics.py --profile content --batch B01 --rollout specs/006-migrate-anchored-lessons/rollout.json --impact-only --report /tmp/rollout-impact.json
```

Expected: one lesson's content/research/adoption change has no unrelated expensive jobs; isolated model changes select every consumer; shared renderer/style/library changes require the broad gate; unknown imports broaden and cannot reuse incomplete keys. Membership changes rerun progress-denominator coverage without invalidating unrelated PDFs. Impact-only reports pending execution, never acceptance.

## Batch authoring and acceptance

For each B01–B19, complete every member's one authoring item: exact-concept research, full six-act narrative and answers, mapped semantic visual/configuration/case assertions, reviewed Sources and both accessibility/print explanations. The shared rollout record carries findings and identity-preservation evidence; a targeted standard entry is not a passed gate.

```sh
.venv/bin/python tools/check_topics.py --profile release --batch B01 --rollout specs/006-migrate-anchored-lessons/rollout.json --report /tmp/rollout-B01-release.json
```

The release command already includes the required content checks. Use `--profile content` separately only for focused feedback before a batch is ready; do not routinely run it immediately before release. Ready batches consume matching evidence from the shared wave.

Expected: cheap catalog checks rerun; changed members receive real scene/action/result, keyboard/disclosure/control integration, desktop/mobile themes and complete light/dark PDFs; unchanged valid family/application/compatibility evidence is reused. Source/editorial findings must be current and substantive. Batch release advances only its checked overlay; completion remains pending for other batches. Repeat these commands for the actual next batch ID, not just B01.

## Reuse, duplicate work and interruption probes

- Repeat an unchanged accepted batch: intrinsic work executes, zero still-valid expensive jobs repeat, and report provenance distinguishes execution from reuse.
- Request one print job through two consumers: one generation, two valid consumers. Corrupt its dark PDF: only invalid dependent evidence reruns; independent light/unrelated outputs remain usable.
- Change another lesson's standard/research entry: the first lesson's key remains valid. Change a required shared input/checker/browser version: affected results become stale. Edit an input mid-run: pre-edit-key success must not be committed.
- Cancel during setup, printing and cleanup. Verify completed evidence survives, partial work stays pending, ports and owned driver/detached-browser groups are released within 30 seconds, and an unrelated sentinel server remains running. Resume remaining work only. Test hard-stop recovery separately; it cannot claim cleanup ran during an uncatchable host/supervisor kill.
- Verify the old explicit historical `MIGRATION` audit still enforces its frozen bodies when requested. It is expected to reject intentionally reauthored historical bodies and is not a rollout-release prerequisite.

## Final release

```sh
.venv/bin/python tools/check_topics.py --profile release --all --rollout specs/006-migrate-anchored-lessons/rollout.json --report /tmp/rollout-final.json
```

Expected: derive current membership; reconcile every original 134 migration ID, the preserved accepted pilot and all 46 compatible hubs, with explicit handling of any recorded catalog drift. All required current job/review evidence must pass or be validly reused; no entire-catalog PDF regeneration merely because the final aggregator runs. The shared readable rollout report links each lesson's working preview, action/result evidence, sources/editorial findings and full-answer outputs. No remaining required failure/pending/stale gate means completion; no commit/push follows automatically.
