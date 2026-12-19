# What can you safely release?

## Verify ownership again

For merge or closure start a separate cleanup decision only on human
notice or fresh entry. Confirm the actual outcome in either case.
A stale subscription event cannot trigger cleanup.

At completion or that later decision, release or restore authorized local
resources only while they match the run record and no other work depends
on them. Recheck each time to protect replacements.

Keep shared or replaced resources. Preserve unmerged work and uncertain
or external resources and ask the human about them. Report what you
released or kept and why, including anything inaccessible.

## Processes and installations

Verify temporary processes and forwards by their recorded identities,
even on unmerged closure. Remove eligible temporary tool installations
and restore previous settings. Keep device installs unless device policy
and known holders permit removal.

## Branches and working copies

Keep the remote branch. Leave host-owned workspaces and their branches
to the host. Remove a local branch only after confirmed merge and only
if its tip is the recorded final pull request head or an ancestor of it.
A squash merge can leave those commits off the default branch.

Remove the run's clean working copy only with its eligible branch, before
deleting that branch. Preserve uncommitted changes, untracked files and
unsaved edits. Never discard work to make removal succeed.
