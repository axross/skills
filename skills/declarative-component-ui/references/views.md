# Data-backed views

Choose the branch independently of its visual treatment.

## One shared surface

Render empty, error and placeholder states through one component to keep spacing and hierarchy consistent. Pass content such as icon, title and subtitle as inputs. Accept a caller action as an element or description so each feature can supply its own control. Forward an optional test identifier to the root to distinguish states. Prefer a feature wrapper for several variations so their tone, icon and copy defaults stay together.

## Loading skeletons

Match internal structure and spacing so the same parent size reserves identical space. Accept and forward the same styling and test inputs to allow substitution without changing the parent. Prefer keeping both versions together and updating both when either changes rows, columns or spacing to prevent layout shifts.

## Failure messages

Map failures to the designed copy, tone and retryability in a testable helper. Render its result without branching on status codes or error classes. Show retry for retryable failures only, since a terminal failure cannot recover that way. Prefer one helper per feature with subject nouns as parameters to keep messages consistent.

## Branch selection

Handle pending, failure, empty and populated states wherever possible in the data lifecycle, even if design calls for no visible pending cue. Test successful data explicitly for emptiness so zero jobs cannot silently produce a blank list. With a shared root and test identifier, prefer selecting one content value over early returns to preserve the root. Give each branch and retry control its own identifier within it so a test can verify that a terminal error offers no retry.

When no usable data exists, distinguish pending from failure. A background failure with usable data needs its own feedback so it cannot erase the current view.
