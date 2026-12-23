# Optimistic display

## Scope

Prefer previewing pending input locally because only shared changes require rollback.

## Local preview

Render pending input alongside fetched rows. Return refresh work on settlement so the preview lasts until replacement. Prefer visually marking unconfirmed rows and retaining failed input with retry so users neither mistake it for saved data nor lose their work.

## Shared preview

Before taking a snapshot cancel and await competing refreshes for every affected key. Otherwise late data can overwrite the preview. Snapshot first, then replace immutably to keep the original intact. Verify which argument carries the rollback handle for the installed implementation and use it to restore that snapshot on failure. Invalidate on settlement regardless of outcome so authoritative data follows.

## Other components

Identify observable submissions by action key. Render every concurrent pending input so none disappear. Prefer submission timestamps to shifting array positions for identity.

## Risk

Prefer shared updates only when local rendering cannot serve multiple surfaces. Skip optimism by default when ordinary pending feedback suffices for a short wait. Never preview success where failure must be noticed, including payments and destructive actions. Show actual pending state.

Grade skipped or unawaited cancellation, missing snapshot or rollback and optimistic financial or destructive actions Major. In-place edits or the wrong rollback handle are Critical. Shared writes for a single local preview are Minor.
