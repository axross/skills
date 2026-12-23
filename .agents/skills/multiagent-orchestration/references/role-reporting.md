# Reporting Delegated Roles

## Model and Effort Certainty

Capability and actual model use are separate questions. The host may reveal only part of what ran. Classify each value so a human can distinguish a measured result from a setting.

- `verified` — a runtime, transcript, or telemetry reading confirms the actual value
- `declared` — configuration or a spawn argument states the value, but what ran could not be independently confirmed
- `unknown` — the session exposes too little to say

**Guidelines:**

- Classify model and effort independently for every delegated role using these three labels. Never upgrade a declaration to verification.
- A spawn-time model override discards the definition's pin. Never report that pin as used or even declared for the run. Record the override and why it applied.
- Require no runtime verification before delegation. Only project or host policy may impose that stronger condition.
- Include each role's classifications in the completion report so the reader need not reconstruct them from a separate activity log.
