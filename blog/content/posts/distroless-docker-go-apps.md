---
title: "Distroless vs Alpine for Go: Why We Switched"
date: "2025-02-04"
tags: ["Go", "Docker", "Architecture", "Security"]
excerpt: "Comparing Distroless, Alpine, and FROM scratch for Go microservices: how gcr.io/distroless/static-debian12 cut image size by 99% and eliminated OS CVEs."
---

When building Docker images for Go applications, developers historically defaulted to Alpine Linux. Alpine is small, fast, and familiar. However, bundling a full Linux distribution (even a lightweight one) inside a container designed to run a statically compiled binary introduces unnecessary risks and bloat.

We migrated the [MetroMind](https://metromind.rounakneema.in/) microservice architecture from Alpine-based images to Google's Distroless (`gcr.io/distroless/static-debian12`) and `FROM scratch` containers. This single architectural decision shrank our image sizes from ~300MB to under 10MB and eliminated entire classes of OS-level vulnerabilities.

## Distroless vs Alpine vs Scratch for Go

If you are deciding between `alpine:latest`, `gcr.io/distroless/static-debian12`, and `FROM scratch` for Go services, here is how they compare in production:

| Feature | `alpine:latest` | `gcr.io/distroless/static-debian12` | `FROM scratch` |
| :--- | :--- | :--- | :--- |
| **Base Image Size** | ~7.8 MB + Go binary | ~2.4 MB + Go binary | 0 MB + Go binary |
| **Shell (`/bin/sh`)** | Yes | No | No |
| **Package Manager (`apk`)** | Yes | No | No |
| **CA Certificates** | Included | Included | Must copy manually |
| **Timezone (`tzdata`)** | Optional package | Included | Must copy manually |
| **Non-root User** | Manual setup | Built-in (`:nonroot`) | Manual `USER` + `/etc/passwd` |
| **OS-level CVE Surface** | musl + BusyBox + apk | Minimal (CA certs + tzdata) | Zero |

## The Alpine Tax

A standard Go Dockerfile usually looks like this:

```dockerfile
FROM golang:1.22 AS builder
WORKDIR /src
COPY . .
RUN go build -o myapp main.go

FROM alpine:latest
WORKDIR /app
COPY --from=builder /src/myapp .
CMD ["./myapp"]
```

While `alpine:latest` adds under 8MB, it ships with a package manager (`apk`), a shell (`/bin/sh`), and standard BusyBox utilities. If an attacker achieves remote code execution (RCE) in your application, they land in an environment equipped with the tools necessary to download payloads, map the network, and pivot.

Furthermore, container scanners regularly flag Alpine base images for CVEs in `musl` or `libcrypto` libraries. Triaging OS-level vulnerabilities wastes engineering time when a static Go binary does not require an OS userland.

## Moving to `gcr.io/distroless/static-debian12`

Go binaries compile statically. They contain their own runtime and do not require external dependencies like `libc` unless you specifically link C libraries using CGO.

By disabling CGO during the build phase, you generate a standalone binary that runs directly on the Linux kernel without an OS abstraction layer:

```dockerfile
FROM golang:1.22 AS builder
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
# Disable CGO for a fully static binary
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -ldflags="-w -s" -o myapp main.go

# Use a non-root distroless base
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /src/myapp /myapp
USER nonroot:nonroot
ENTRYPOINT ["/myapp"]
```

The `gcr.io/distroless/static-debian12:nonroot` image contains only the minimum required to run a static binary: CA certificates for outbound HTTPS requests, timezone data, and a non-root user (`65532`). It lacks a shell and a package manager. If an attacker exploits the application, they cannot spawn `/bin/sh` or install tools.

## The `FROM scratch` Alternative

For internal Go microservices that do not make outbound TLS calls (which require CA certificates) or need `tzdata`, you can build directly `FROM scratch`:

```dockerfile
FROM scratch
COPY --from=builder /src/myapp /myapp
ENTRYPOINT ["/myapp"]
```

`FROM scratch` is an empty container. The final image size matches the exact byte size of your stripped Go binary.

## How to Debug Distroless Containers

The most common objection to dropping Alpine is losing `docker exec -it <container> /bin/sh` or `kubectl exec`. In practice, removing interactive shells improved our observability discipline:

1. **Use Kubernetes Ephemeral Debug Containers:** Run `kubectl debug -it <pod> --image=busybox:1.36 --target=<container>` to attach a temporary troubleshooting shell to the same process namespace without shipping a shell in production.
2. **Use the `:debug` tag in staging:** `gcr.io/distroless/static-debian12:debug-nonroot` includes a BusyBox shell for staging environments while keeping the exact same runtime layout.
3. **Emit structured logs and metrics:** Rely on JSON logs, Prometheus `/metrics`, and OpenTelemetry traces instead of exec'ing into live pods.

For a deeper look at how we structured our Go services and telemetry around these containers, see the [MetroMind Architecture](https://metromind.rounakneema.in/architecture) breakdown.
