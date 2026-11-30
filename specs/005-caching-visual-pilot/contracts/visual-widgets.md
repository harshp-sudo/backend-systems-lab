# Contract: Reusable Visual Widgets

## Registration and loading

- Lesson root: `data-visual-widget="cache-flow"`. Names follow strict kebab-case and match an own property of `window.LabVisuals`.
- Definition: `setup(root, context)` and `cleanup(root)`. Setup may complete synchronously or asynchronously; cleanup is idempotent and must be safe after partial setup. The production pilot uses synchronous setup after its definition module loads.
- `app.js` catches manager import failure independently of Mermaid/highlighting. A fixed loader map in the manager resolves `cache-flow` to the trusted local definition and registers it before setup. Unknown names retain fallback content; never concatenate a declaration into a module URL.
- `index.html` uses a relative module preload for the manager as a nonessential optimization. Relative imports are resolved from module URLs so `/` and `/backend-lab/` deployments work. No new third-party visual dependency.
- A rejected optional load cannot block dashboard boot or hide the fallback. Cache successful load promises; clear manager-owned rejected promises for a deliberate retry, without assuming browser module-fetch failure caches are reset. A reload remains a valid recovery path.

## Setup context

| Member | Contract |
| --- | --- |
| `signal` | Instance AbortSignal, aborted before removal or failed setup disposal. |
| `isCurrent()` | True only while this instance owns its connected root and article session. |
| `onDispose(fn)` | Registers a disposer; runs immediately if already disposed. Every disposer runs independently; failures are reported without stopping the rest. |
| `subscribe(fn)` | Sends an initial and subsequent lifecycle snapshot: theme, reducedMotion, visible, printing. Returns an unsubscribe function and is itself disposed with the instance. |

A widget checks ownership before asynchronous DOM changes. Cancellation does not stop arbitrary promises; trusted definitions must cooperate with these guards. Registration/definition lookup is controlled by host assets, not lesson data. No widget may write learning state or install unmanaged global behavior.

## Mount/update/dispose boundaries

1. Create an article session only after valid content insertion; initialize its widgets independently from optional diagram/code enhancement success.
2. Mount per root once. A second mount request while loading/ready reuses the instance rather than calling setup again.
3. Preserve sessions during same-lesson section navigation, theme updates, and enhancement retries when roots survive. Theme changes flow through CSS variables and context; actual root replacement requires cleanup/remount.
4. Dispose before every article replacement: loading screen, destination lesson/hub/home, error display, or boot retry. Invalidate ownership before abort/disposal so late loads cannot mount into a destination page.
5. Cleanup calls the definition and the host disposer bag with exception isolation. A definition cleanup failure must not prevent abort/disposal or other instances' cleanup.
6. Check ownership after any awaited manager/definition/setup work. Failed or obsolete setups clean partial resources and cannot mark the new page as ready/error.

## Visibility and print

The manager combines IntersectionObserver, document visibility, and ancestor disclosure/hidden state, plus live motion preference. If visibility APIs are unavailable, prefer a conservative paused/manual visual. Dispose observers and global subscriptions when their final owning session leaves. The widget retains play intent separately; effective animation is paused whenever any gate forbids it.

Coordinate before/after-print with the content renderer's existing disclosure snapshot. Printing shows the authored static explanation even when setup failed; it never depends on an arbitrary animation frame. Restore reading choices once after printing, respecting current visibility/motion rules.

## Markup, safety and access

Author markup contains semantic text, a fallback state table, native controls, an output/status region, and a graphic mount point. Controls begin disabled/hidden until setup succeeds. The definition generates SVG through trusted element creation; theme colors use host CSS variables. There is no blanket relaxation for arbitrary SVG scripts, external references, foreignObject, inline events, or executable configuration. Preserve and align runtime and validator rejection of scripts/styles/links/inline handlers; a widget hook is not permission to execute partial content.

Use unique instance IDs for label/title/description relationships, native buttons/selects outside the graphic, visible focus and at least 44-pixel touch targets. Announce completed decisions in a polite status output, not every frame. Fallback tables and prose remain visible in print; enhancement-only controls and counters are excluded from print-text completeness expectations only through narrowly scoped markup.

## Required failure probes

Unknown name; malformed declaration; manager/definition import failure; setup throw before/after resource acquisition; delayed setup after route exit; cleanup throw; two roots with one failing; repeated mount/retry; theme/section navigation; hidden/off-screen/closed-disclosure pause; reduced-motion changes; print before setup completes. Every probe must preserve reading, remaining widgets, and existing learning controls.

## Acceptance runner interface

The planned `tests/dashboard/check_visual_widgets.py` accepts `--report`,
`--dashboard-report`, and `--dashboard-pdf-dir`. It owns an ephemeral-port HTTP server
with both `/` and `/backend-lab/` bases, readiness, browser contexts and cleanup. Run
widget fixtures/journeys and the existing full `check_dashboard.py` acceptance against
those same live bases before stopping the server. Record both reports, return nonzero
on either failure, and propagate pending/unexecuted results without claiming success.
Catalog-wide render/PDF checking remains a separate `tools/check_topics.py --all` gate.
