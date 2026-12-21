# Instrumentation audit

## Definitions and use

A rename can empty a cohort without an error. Before changing an event,
prefer to check its live definition, arriving properties, charts, cohorts
and actual queries. Check for an existing delivery before adding another.
Keep customer records out of repositories, issues, commits and pull requests,
even in debugging notes. Prefer aggregate findings if a record is necessary.

## Generated instrumentation

Review generated code for consent and identity mistakes. Never ship it with
unexamined automatic capture. A generated listener can duplicate events
already emitted by the application.
