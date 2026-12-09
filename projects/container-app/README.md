# Project 2 - Python, Docker and GitHub Actions

Local client -> loopback HTTP port -> Python handler. Git -> automated tests -> Docker build -> running health check -> disposable container cleanup. The workflow does not deploy to AWS or publish to a registry.

## Local
```bash
python3 -m unittest -v
python3 app.py
```
In another terminal, curl http://127.0.0.1:8080/health (expect {"status": "ok"}), / (200), and /missing (404). Stop with Ctrl+C. Use an alternate port via PORT if needed.

## Docker (optional if available)
```bash
docker build -t course-app:local .
docker run --rm --name course-app -p 127.0.0.1:8113:8080 course-app:local
```
Call /health on port 8113 in a second terminal. Stop only this named container. The image uses a non-root numeric user and a small build context. Review base image updates before use.

Compose alternative: docker compose config; docker compose up --build -d; docker compose ps; curl http://127.0.0.1:8114/health; docker compose down. If a port/name is occupied choose another. Do not prune unrelated resources.

## GitHub CI
Initialize a standalone repository using only these files, then review git status. The provided .github/workflows/ci.yml runs unit tests, builds an image and performs a smoke check. Review your GitHub plan, Actions included usage and repository visibility before publishing. No cloud account is needed. For a production workflow, review and pin action commit SHAs. Optional deployment requires distinct permissions, a reviewed destination, cost/approval gate, short-lived OIDC credentials and rollback; no live deployment configured.

## Evidence
Record local unit output, health result, Docker build/test if executed, remote workflow result if executed, runtime identity, troubleshooting, and named-resource cleanup. Label anything only reviewed. No secrets or fabricated results.
