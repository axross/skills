# Session recording

## Surfaces

Check installed platform capture controls separately. Document trees and mobile views can expose different data.

Never enable replay on inherently sensitive screens. Masking still records activity.

## Masking

Keep default masking for text, inputs, media, images and vectors. Any relaxation requires a stated reason and privacy review because recordings can disclose literal values.

Limit exceptions to the narrowest selector or component.

Never unmask potential credentials, regulated data or another user's data.

Prefer watching a real recording after changes because masking is visual.

## Rates

Check buffering permission before error replay. General sampling records sessions from the start. Error sampling retains a rolling buffer on failure. Zero general sampling can still retain preceding activity. Disable recording entirely when excluded. Choose both rates within consent and quota.

Prefer low or zero general sampling absent a specific normal-use question. Error sampling can preserve failure history separately.

Budget before broad enablement because recordings dwarf errors.

Document each rate's reason by default to preserve intent.

## Network detail

Allow only specific URLs, never wildcards. Headers and bodies are content.

Never capture request or response bodies on endpoints carrying credentials or user content.

Prefer testing actual request mechanisms because coverage can differ.

## Device behavior

Test both mobile platforms on real devices before shipping. Look for late masks, whole-component limitations and traversal crashes.

Prefer excluding an implicated view class immediately to preserve unaffected coverage.

Restrict experimental capture to a limited audience behind a flag with remote shutdown to contain failures.
