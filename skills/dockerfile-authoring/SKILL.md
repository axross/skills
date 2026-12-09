---
name: dockerfile-authoring
description: Writing or reviewing a Dockerfile to trace build inputs into the image a consumer runs. Use when a multi-stage build succeeds but its entry point is missing, a change to USER denies filesystem access, or moving a COPY changes which files ship. Project policy owns build commands, linter versions and runner trust boundaries. Covers build contexts, stage inheritance, final image configuration, startup arguments and evidence for the affected target.
user-invocable: false
---

# Dockerfile Authoring

When you write or review a Dockerfile, start with the target the project ships and the way its consumer uses it. Follow each changed input to the file, image setting or process behavior that consumer observes.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Trace the Shipped Target

A build can select a named target before the last stage. Within that target, a new base can change the filesystem, user and startup command even when the application source stays the same. [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/)

**Guidelines:**

- MUST identify the consumer's build context, selected stage and platform. State the expected output and the behavior the change should preserve.
- MUST trace each affected input from its origin to its use. For a context file, check the applicable ignore rules. For a generated file, identify the stage and path that produce it. Follow inheritance and copies through to the shipped target.
- MUST follow the project’s software development verification guidance when available. Otherwise choose a check that can distinguish the expected output from the specific failure the change could cause. Use the project's documented commands, linter versions and runner trust boundaries.
- MUST compare the observed result with the expected behavior. Give the reviewer the target, invocation and evidence for that comparison, and identify any behavior assessed only by inspection.

For changes involving credentials, base image provenance or privilege boundaries, consult the project's application security practices when available. For duplicated stages or names that obscure an artifact's source, consult its code maintainability practices when available. Without a specialist, identify the inputs and privileges involved or name the stage responsible for the artifact, then continue the trace.

## Verify Container Startup

See [runtime-image.md](./references/runtime-image.md) for:

- Changing a runtime base, artifact destination, executable mode, working directory or user
- Checking how the final entry point and default arguments combine, including a caller's supported overrides
- Reviewing a multi-stage change where the build succeeds and the configured user cannot start the program
