# Runtime Image

Read the effective settings on the shipped image. A stage based on a builder inherits its filesystem and configuration. A stage that copies a binary from the builder into a fresh base receives the copied files and the fresh base's defaults. [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)

## Resolve the First Process

An exec-form `ENTRYPOINT` receives the arguments from an exec-form `CMD`. Arguments supplied by the caller replace that default `CMD`. Shell-form startup also depends on a shell and its argument processing, which a minimal runtime image may lack.

**Guidelines:**

- MUST resolve the executable and argument list from the effective `ENTRYPOINT`, `CMD` and supported caller overrides. Account for the working directory, search path and shell where applicable.
- MUST locate the executable and its dependencies in the target filesystem. For a script, include its interpreter. For a dynamically linked binary, include its loader and required libraries for the selected platform.
- MUST check access under the effective runtime identity. On Linux, account for capabilities that can bypass file permissions. Check directory traversal, executable mode, readable inputs and writable state paths against file ownership and modes. Include runtime mounts that replace any affected paths.
- SHOULD exercise the shipped target with the configured user and entry point. Match the check to the change, such as observing a startup response, passing a supported argument, or writing to a required directory.

## Walkthrough for a Multi-Stage Copy

A Linux service builds a static binary at `/out/worker` in the `build` stage. Its published image uses `FROM scratch` and used to copy that binary to `/worker`. Its version check drops all Linux capabilities and starts the image with the argument `--version` and expects a version string and exit status zero.

The proposed destination change leaves these final-stage instructions:

```dockerfile
FROM scratch
COPY --from=build --chown=0:0 --chmod=0700 /out/worker /worker-bin
USER 10001:10001
ENTRYPOINT ["/worker"]
```

Reject the change. The configured process is `/worker --version`, but the only binary in the image is `/worker-bin`. Updating the entry point alone still fails because UID 10001 has no capability to bypass permissions and mode `0700` grants execute access only to its owner, UID 0.

```dockerfile
FROM scratch
COPY --from=build --chown=0:0 --chmod=0555 /out/worker /worker-bin
USER 10001:10001
ENTRYPOINT ["/worker-bin"]
```

Accept the corrected layout on inspection. The destination matches the entry point, and UID 10001 can execute the root-owned file without gaining write access. To confirm startup, build the selected target and pass `--version` through its normal entry point. The reviewer checks the image's configured user and entry point, then the version output and exit status from that same image.
