# Chapter 16: Docker

Days 71–77 · 60 minutes a day. Required exercises can be completed locally or as documented design exercises. Optional cloud deployment is the learner's choice.

## 16.1 Day 71: Containers vs virtual machines

### Learning objectives

Explain container isolation, image layers and virtual machines.

### Concepts

VMs virtualize hardware and run guest operating systems. Containers use operating-system isolation and package an application with dependencies; they normally share a kernel. An image is an immutable template; a container is a running or stopped instance with its own writable layer.

### Real-world example

A Python web service plus dependencies can be packaged once and run consistently in compatible environments.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Draw two VMs with their guest OS and two containers sharing an engine. 2. List app files, dependencies, ports, data and config separately. 3. Inspect your local Python script from Day 28; identify what must go into its image.

### Expected result

A diagram and packaging worksheet. No Docker installation needed today.

### Troubleshooting and cleanup

Containers are not automatically secure. Avoid privileged mode, unnecessary mounts and exposing engine sockets.

### Free resource

[Official or free reference](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)

### Revision

What does a container typically share with its host?

What is an image?

Take the interactive daily quiz and explicitly save your own study record.

## 16.2 Day 72: Docker Engine installation and first container

### Learning objectives

Verify Docker Engine and explain client, daemon and registry.

### Concepts

The Docker CLI sends requests to a running engine. Images can be downloaded from a registry, built locally and run as containers. Docker Desktop and Engine setup vary by platform and licensing. Use the official Ubuntu/WSL guidance and review access requirements rather than changing system configuration automatically.

### Real-world example

hello-world is a small example to check whether the engine can pull and execute an image.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Check docker --version and docker info if installed. 2. If absent, read official Ubuntu installation guide; choose your own approved installation. 3. If engine is working and internet is permitted, pull/run hello-world using --rm, then inspect local images. Remove the demo image only if desired and not used elsewhere.

```text
docker --version
docker info
docker run --rm hello-world
docker image ls
```

### Expected result

Hello from Docker message, or documented setup blocker. No AWS resources.

### Troubleshooting and cleanup

If the daemon is unavailable, check whether it is running and your approved access setup. Docker socket access is powerful; avoid making it world-writable.

### Free resource

[Official or free reference](https://docs.docker.com/engine/install/ubuntu/)

### Revision

What does docker info inspect?

Why use --rm for a disposable container?

Take the interactive daily quiz and explicitly save your own study record.

## 16.3 Day 73: Docker images and container commands

### Learning objectives

Manage image tags, container lifecycle and logs.

### Concepts

Pull fetches an image, run creates/starts a container, ps lists containers, logs retrieves output, and stop ends a running container. Tags are human-friendly but mutable; digests identify exact image content. Prefer trusted images, pinned releases and least privilege.

### Real-world example

A local web container maps host port 8112 to server port 80 only on loopback.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. With Docker ready, run a named disposable nginx container bound to 127.0.0.1. 2. Request it from another terminal and inspect logs. 3. Stop that named container and confirm it is gone. If Docker unavailable, use Day 18 loopback server and describe equivalent lifecycle.

```text
docker run --rm -d --name course-web73 -p 127.0.0.1:8112:80 nginx:alpine
curl -I http://127.0.0.1:8112/
docker logs course-web73
docker stop course-web73
docker ps -a --filter name=course-web73
```

### Expected result

HTTP 200, request log, no matching container after stop.

### Troubleshooting and cleanup

If the name or port is already in use, choose another unique lab name/port. Do not run docker system prune on shared systems. Image cache may remain.

### Free resource

[Official or free reference](https://docs.docker.com/reference/cli/docker/container/run/)

### Revision

What does a digest identify?

Why bind 127.0.0.1 on host?

Take the interactive daily quiz and explicitly save your own study record.

## 16.4 Day 74: Writing a Dockerfile

### Learning objectives

Build a Dockerfile and understand its instructions.

### Concepts

FROM selects the base image, WORKDIR selects working directory, COPY includes files, RUN executes build steps, USER sets runtime identity, and CMD supplies default execution. Keep build context small, exclude secrets with .dockerignore, and use a non-root user where practical.

### Real-world example

The provided container app uses Python standard library; no dependency install step is needed inside its image.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/container-app. 2. Inspect Dockerfile and .dockerignore. 3. If Docker is ready, build and run it on a loopback port. 4. Check /health and stop container. Otherwise run python app.py locally and review image instructions.

```text
docker build -t course-app:local .
docker run --rm --name course-app74 -p 127.0.0.1:8113:8080 course-app:local
# terminal B: curl http://127.0.0.1:8113/health
```

### Expected result

Health response contains status ok. Stop with Ctrl+C in terminal A; image can be retained for later days.

### Troubleshooting and cleanup

If COPY fails check build context and .dockerignore. A relative Dockerfile path requires running from correct directory. Review current base image security updates.

### Free resource

[Official or free reference](https://docs.docker.com/reference/dockerfile/)

### Revision

Which instruction copies project files?

Why use a non-root runtime user?

Take the interactive daily quiz and explicitly save your own study record.

## 16.5 Day 75: Docker volumes and networking

### Learning objectives

Distinguish named volumes, bind mounts and Docker networks.

### Concepts

A container writable layer is disposable. A named volume persists across container removal and can hold application data; a bind mount maps a host path. User-defined bridge networks let containers communicate by name. Review mounts and permissions before exposing host files.

### Real-world example

A disposable container writes a local marker to a volume; a second container confirms the marker persisted.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Create a uniquely named lab volume. 2. Use small Alpine containers to write and read a marker. 3. Remove only that lab volume after verifying content. 4. Draw service-to-service connectivity using an isolated bridge. If Docker unavailable, simulate using a shared directory.

```text
docker volume create course-vol75
docker run --rm -v course-vol75:/data alpine sh -c 'echo hello > /data/marker'
docker run --rm -v course-vol75:/data:ro alpine cat /data/marker
docker volume rm course-vol75
```

### Expected result

hello prints after the first container has exited.

### Troubleshooting and cleanup

Ensure volume name is new and owned by this lab. Never remove a volume containing real data; read-only mounts help limit writes.

### Free resource

[Official or free reference](https://docs.docker.com/engine/storage/volumes/)

### Revision

What persists after removing a container?

What does :ro indicate on a mount?

Take the interactive daily quiz and explicitly save your own study record.

## 16.6 Day 76: Docker Compose

### Learning objectives

Use Compose to define and inspect a local service stack.

### Concepts

Compose describes services, networks and volumes declaratively in YAML. It can build images, start services together and report logs, status or health. Explicit port mapping controls accessibility. Compose down removes the stack's containers and default network; named volumes need separate deliberate removal.

### Real-world example

A one-service application with a health check can be reproducibly started from its compose.yaml.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. Open projects/container-app. 2. Review compose.yaml, validate with docker compose config. 3. Start with docker compose up --build -d. 4. Check ps, logs and local /health. 5. Run docker compose down from that same folder. If Docker unavailable, run app locally and interpret YAML.

```text
docker compose config
docker compose up --build -d
docker compose ps
curl http://127.0.0.1:8114/health
docker compose logs --tail 10
docker compose down
```

### Expected result

Healthy app and status ok; stack stopped.

### Troubleshooting and cleanup

Compose plugin may be missing or port occupied. Review config before starting. Do not use down -v on a stack with valuable volumes.

### Free resource

[Official or free reference](https://docs.docker.com/compose/gettingstarted/)

### Revision

What does compose config do?

Why avoid indiscriminate down -v?

Take the interactive daily quiz and explicitly save your own study record.

## 16.7 Day 77: Docker review and Project 2 start

### Learning objectives

Prepare the containerized portfolio application and test it.

### Concepts

A portfolio container should be reproducible, secure by default and testable. A health endpoint lets a checker determine service availability. A local unit test should exercise response logic without a network. Build tests and runtime smoke tests cover different risks.

### Real-world example

The provided app returns health and a simple portfolio message without credentials or external services.

### One-hour study plan

15 min concepts · 20 min official reading · 20 min practice · 5 min review and study record.

### Practical exercise

1. In projects/container-app run python3 -m unittest -v. 2. Run app locally, verify /health, then stop; optional Docker run/Compose from Days 74–76. 3. Record image/version, test output and cleanup. 4. Review the Week 11 assessment. Week 13 adds GitHub Actions.

```text
python3 -m unittest -v
python3 app.py
# terminal B: curl http://127.0.0.1:8080/health
```

### Expected result

Unit tests pass; health JSON status ok. Stop local process after checking.

### Troubleshooting and cleanup

If the port is busy set PORT to another local port. Do not commit runtime credentials or generated files.

### Free resource

[Official or free reference](https://docs.docker.com/get-started/)

### Revision

What does a health endpoint support?

Why run both unit and smoke tests?

Take the interactive daily quiz and explicitly save your own study record.
