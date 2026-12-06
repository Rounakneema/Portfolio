---
title: "Distroless vs Alpine vs Scratch for Go Containers"
date: "2025-02-04"
tags: ["Go", "Docker", "Architecture", "Security"]
excerpt: "How to pick a runtime image for Go: compare static services, CGO workloads, TLS trust, image size, and production debugging trade-offs."
cover:
  path: "/blog/images/go-container-base-images.webp"
  alt: "Conceptual illustration of three container base images with decreasing layers: Alpine, Distroless, and scratch."
  width: 1440
  height: 810
---

For a static Go HTTP service that calls other services over HTTPS, I would try Distroless Static first. It gives you the system CA bundle without shipping a shell. If the service needs a native library, start by identifying that dependency: a smaller image is not useful if it cannot start, resolve names, or connect over TLS.

## Choose by workload, not by language

- **Static Go service with outbound HTTPS:** Distroless Static is a useful starting point. It includes CA certificates and timezone data, but not a shell or package manager. For an internal CA, make sure the runtime actually trusts it; the default public trust store is not enough.
- **Static Go service with tightly controlled runtime inputs:** Try `scratch` when the binary can run without an OS userland and you know which files it needs. It ships no CA bundle or timezone database. You can copy those in explicitly or embed timezone data in the application, and use a numeric user ID to avoid needing a username lookup. Test anything that expects to write to a filesystem path.
- **CGO or native-library workload:** Match the runtime to the binary and its shared libraries. Alpine uses musl, so a binary dynamically linked against glibc will not run on stock Alpine. A matching Debian runtime or a Distroless base with the required libraries can be a better fit. If you disable CGO, verify that packages still build and that DNS, identity lookup, and any native-backed features behave as expected.
- **Service with a temporary need for a shell or package-installed tools:** A compatible Alpine runtime can simplify that setup. Check whether the shell is a runtime dependency or only a debugging convenience. Those are different requirements.

## An example for a static service

This multi-stage build keeps the Go toolchain out of the final image. The example assumes an application module at the build context root that builds successfully with CGO disabled. Use a supported Go version that matches the project, and pin approved base-image digests in deployment builds.

```dockerfile
FROM golang:1.25 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -o /service .

FROM gcr.io/distroless/static-debian13:nonroot
COPY --from=build /service /service
ENTRYPOINT ["/service"]
```

The array form of `ENTRYPOINT` matters: Distroless has no shell to interpret a command string. For a `scratch` variant, keep the builder and swap the runtime stage only after checking what the service reads at startup and at runtime.

## What a smaller runtime does and doesn't buy you

Removing the compiler, shell, and unused packages reduces what is shipped. It does not fix vulnerabilities in the Go standard library, application dependencies, or copied runtime files. An image scanner finding zero known issues is not proof of safety. Scan application dependencies and the image, rebuild regularly, and combine the image choice with least privilege and a restricted runtime configuration.

For a fair size comparison, build the same application revision for the same platform, then compare the final images using the same metric. Compressed transfer size and unpacked local size answer different questions. A build that moves the compiler into a separate stage and changes the runtime base at the same time cannot attribute the whole size difference to Distroless.

## Debug and validate before switching

Test startup as the final user, HTTP health checks, DNS, public and private TLS trust, timezones, filesystem writes, and graceful shutdown. Prefer structured logs, metrics, and tracing for everyday troubleshooting. If you need a shell, use a Distroless debug variant in a controlled environment or a Kubernetes ephemeral debug container where your access policy permits it, rather than shipping a shell in every release.

[Docker's multi-stage build guide](https://docs.docker.com/build/building/multi-stage/) and the [Distroless image documentation](https://github.com/GoogleContainerTools/distroless) are useful references. For a separate engineering example of container build checks and Kubernetes rollout design, see [PipelineForge](/projects/pipelineforge).
