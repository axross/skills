# Failure presentation

## Preserve failure

Require a failed read to propagate failure so it cannot masquerade as an empty success.

## One channel

Choose one channel per read to avoid duplication. Prefer inline failure with retry when possible and a boundary only when partial display makes no sense. Reserve global handling for reporting, never screen copy. Prefer filtering expected conditions such as session expiry that the screen already explains.

## Recovery

Give every error boundary a reset path that lets the read retry. With suspension make existing-data behavior explicit. A failed refresh can leave old data visible. Propagate explicitly when every failure must reach the boundary.

## Failed actions

Never hide a failed action behind success. Only tolerate and log a failure when the intended outcome still holds. For example, offline sign-out may survive failed remote teardown but must fail if local sign-out fails.

## Messages

Keep domain errors intact until the screen maps by type or kind to user-facing copy. Prefer sharing mappings for identical failures and deciding retryability there too. Omit futile retry controls by default since they promise impossible recovery.

## Reporting and identity

Keep result identifiers in the key. Reporting metadata cannot distinguish views.

## Retry

Never retry deterministic failures including authentication, authorization, validation and missing records. It only delays feedback. Prefer showing the current retry reason while the terminal error is unavailable.

Grade absent error channels, premature conversion to text and missing boundary resets Major. Double handling and futile controls are Minor. Hiding a defining write failure is Critical. Retrying authentication, authorization or validation is Minor, Major when sign-in errors are delayed by seconds.
