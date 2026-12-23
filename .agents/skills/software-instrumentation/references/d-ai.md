# Model calls and agents

## Model operations

Prefer provider or framework instrumentation when its spans and attributes fit. Per-request model, input and output token counts, duration, failure and position in a chain explain cost and latency.

You may time approved local or self-hosted inference with custom spans limited to permitted dimensions.

Include permitted token counts whenever available to estimate cost.

Prefer operation names over prompts for aggregation.

## Agent steps

Preserve plans, retries and subagents in the span tree. Nest tools under the invoking step to explain delays.

Prefer step and tool names over argument values.

Consider streaming long runs when buffering hides completed work.

## Content

Check default capture when adding instrumentation. Operational dimensions may come with a person's words and derived responses.

Disable model inputs and outputs unless explicitly permitted for a stated, privacy-reviewed reason.

Prefer an approved prompt ID, template name or hash for diagnosis.

Never restore excluded text through attributes, logs or breadcrumbs.
