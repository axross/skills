# Starting screen reads

## Prerequisites

Gate reads on real inputs. Dummy values create meaningless display identities. Prefer declarative gates over permanent manual control to retain automatic updates. Keep a runnable operation if manual refresh is needed.

## Dependencies

Justify dependencies because waits add up. Prefer using an available identifier and starting independent parts immediately.

## Variable sets

Use a group that tolerates changing length so subscription order survives rerenders. Prefer reusable definitions and one stable derived aggregate to avoid repeated work.

## Hidden waits

Before adding a read below a waiting parent, check the entire chain. Check existing children when adding a parent read too. Lazy code can delay data. Prefer starting reads above and passing results down, then warming above when passing is impractical, then combining sources. Prefer periodic timing inspection to catch hidden waits.

## Warming

Prefer route loaders when available to start before component loading. Use a nonblocking warmup before a suspending sibling. Match the page sequence shape for scrolling views. When data or failure matters require a result-bearing read because speculative warming may return neither. Prefer explicit freshness for interaction-driven warming since fresh entries can skip work.

Grade dummy inputs and expecting data from resultless warming Major. Avoidable dependencies are Minor, Major on first paint. A new child read waiting for its parent on first paint is Major. Variable loops breaking subscription order are Critical. Missing interaction freshness is Minor.
