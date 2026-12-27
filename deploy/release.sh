#!/usr/bin/env bash
set -euo pipefail

# Docker Hub configuration (override via environment variables)
DOCKERHUB_USER="${DOCKERHUB_USER:-putteror}"
IMAGE_NAME="${IMAGE_NAME:-centaccess-webpage}"
VERSION="${VERSION:-latest}"
PLATFORM="${PLATFORM:-linux/amd64}"

FULL_IMAGE="${DOCKERHUB_USER}/${IMAGE_NAME}"
GIT_SHA="$(git rev-parse --short HEAD 2>/dev/null || echo 'nogit')"

echo "==> Building & pushing Docker image: ${FULL_IMAGE}"
echo "    Version  : ${VERSION}"
echo "    Git SHA  : ${GIT_SHA}"
echo "    Platform : ${PLATFORM}"

# Check Docker login status hint
if ! docker info >/dev/null 2>&1; then
  echo "Error: Docker is not running. Please start Docker Desktop first." >&2
  exit 1
fi

TAGS=(-t "${FULL_IMAGE}:${VERSION}" -t "${FULL_IMAGE}:sha-${GIT_SHA}")
if [[ "${VERSION}" != "latest" ]]; then
  TAGS+=(-t "${FULL_IMAGE}:latest")
fi

# Build and push directly to Docker Hub
docker buildx build \
  --platform "${PLATFORM}" \
  -f Dockerfile \
  "${TAGS[@]}" \
  --push \
  .

echo "==> Release complete!"
echo "    Pushed: ${FULL_IMAGE}:${VERSION}"
echo "    Pushed: ${FULL_IMAGE}:sha-${GIT_SHA}"
if [[ "${VERSION}" != "latest" ]]; then
  echo "    Pushed: ${FULL_IMAGE}:latest"
fi
