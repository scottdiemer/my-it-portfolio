#!/usr/bin/env bash

set -Eeuo pipefail
umask 022

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SERVER="portfolio-server"
REMOTE_ROOT="/home/scott/apps/portfolio-production"
SITE_URL="https://scottdiemer.com"

cd "$PROJECT_DIR"

trap 'echo "ERROR: Deployment failed at line $LINENO." >&2' ERR

# Prevent simultaneous local deployments.
exec 9>"$(git rev-parse --absolute-git-dir)/portfolio-deploy.lock"
flock -n 9 || {
    echo "Another deployment is already running."
    exit 1
}

echo "=== Checking Git repository ==="

if [[ "$(git branch --show-current)" != "main" ]]; then
    echo "Deployment must run from the main branch."
    exit 1
fi

if [[ -n "$(git status --porcelain)" ]]; then
    echo "Working tree is not clean. Commit your changes first."
    exit 1
fi

git fetch origin main

if [[ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]]; then
    echo "Local main is not synchronized with GitHub."
    exit 1
fi

COMMIT="$(git rev-parse --short HEAD)"
RELEASE="$(date -u +%Y%m%d-%H%M%S)-${COMMIT}"
REMOTE_RELEASE="${REMOTE_ROOT}/releases/${RELEASE}"

echo "Deploying commit: $COMMIT"
echo "Release name: $RELEASE"

echo "=== Installing dependencies ==="
npm ci

echo "=== Validating TypeScript ==="
npm run typecheck

echo "=== Building production website ==="
npm run build

test -s out/index.html
test -s out/404.html
test -s out/sitemap.xml
test -s out/robots.txt

if [[ -n "$(git status --porcelain)" ]]; then
    echo "Build unexpectedly modified the working tree."
    exit 1
fi

HOME_HASH="$(sha256sum out/index.html | cut -d ' ' -f 1)"

echo "=== Creating remote release directory ==="

ssh -o ForwardAgent=no "$SERVER" \
    "umask 022 && mkdir '$REMOTE_RELEASE'"

echo "=== Uploading production build ==="

rsync -az \
    --chmod=D755,F644 \
    --stats \
    -e "ssh -o ForwardAgent=no" \
    out/ "$SERVER:$REMOTE_RELEASE/"

echo "=== Verifying uploaded files ==="

DIFFERENCES="$(rsync -rcni \
    --delete \
    -e "ssh -o ForwardAgent=no" \
    out/ "$SERVER:$REMOTE_RELEASE/")"

if [[ -n "$DIFFERENCES" ]]; then
    echo "Release verification failed:"
    echo "$DIFFERENCES"
    exit 1
fi

echo "Upload verification passed."

echo "=== Activating production release ==="

ssh -o ForwardAgent=no "$SERVER" \
    bash -s -- "$REMOTE_ROOT" "$RELEASE" "$SITE_URL" "$HOME_HASH" <<'REMOTE_SCRIPT'

set -Eeuo pipefail
umask 022

ROOT="$1"
RELEASE="$2"
SITE_URL="$3"
EXPECTED_HASH="$4"

cd "$ROOT"

# Prevent simultaneous production activations.
exec 9>".deployment.lock"
flock -n 9 || {
    echo "Another production activation is running."
    exit 1
}

PREVIOUS="$(readlink current)"
NEW="releases/$RELEASE"
TEMP_LINK=".current-${RELEASE}"
ACTIVATED=0

test -d "$PREVIOUS"
test -s "$NEW/index.html"

switch_release() {
    ln -s "$1" "$TEMP_LINK" &&
        mv -Tf "$TEMP_LINK" current
}

cleanup() {
    local status=$?
    trap - EXIT

    rm -f "$TEMP_LINK"

    if [[ "$status" -ne 0 && "$ACTIVATED" -eq 1 ]]; then
        echo "Deployment failed. Restoring $PREVIOUS"

        if switch_release "$PREVIOUS"; then
            echo "Previous release restored."
        else
            echo "CRITICAL: Automatic rollback failed." >&2
            exit 1
        fi
    fi

    exit "$status"
}

trap cleanup EXIT

echo "Previous release: $PREVIOUS"

echo "=== Preserving previous static assets ==="

if [[ -d "$PREVIOUS/_next/static" ]]; then
    mkdir -p "$NEW/_next/static"

    rsync -a --ignore-existing \
        --chmod=D755,F644 \
        "$PREVIOUS/_next/static/" \
        "$NEW/_next/static/"
fi

echo "=== Switching active release ==="

ACTIVATED=1
switch_release "$NEW"

echo "=== Running production health checks ==="

ACTUAL_HASH="$(
    curl --fail --silent --show-error \
        --connect-timeout 10 \
        --max-time 30 \
        "$SITE_URL/" | sha256sum | cut -d ' ' -f 1
)"

if [[ "$ACTUAL_HASH" != "$EXPECTED_HASH" ]]; then
    echo "Production homepage checksum mismatch."
    exit 1
fi

echo "Homepage checksum verified."

for PAGE in \
    /about/ \
    /experience/ \
    /insights/ \
    /contact/ \
    /technology/ \
    /journal/ \
    /sitemap.xml \
    /robots.txt \
    /Scott_Diemer_Resume.pdf
do
    STATUS="$(curl --silent --show-error \
        --connect-timeout 10 \
        --max-time 30 \
        --output /dev/null \
        --write-out '%{http_code}' \
        "$SITE_URL$PAGE")"

    if [[ "$STATUS" != "200" ]]; then
        echo "Health check failed: $PAGE returned $STATUS"
        exit 1
    fi

    echo "PASS: $PAGE ($STATUS)"
done

STATUS="$(curl --silent --show-error \
    --connect-timeout 10 \
    --max-time 30 \
    --output /dev/null \
    --write-out '%{http_code}' \
    "$SITE_URL/deployment-health-check-not-found/")"

if [[ "$STATUS" != "404" ]]; then
    echo "Custom 404 health check failed."
    exit 1
fi

echo "PASS: Custom 404 response"

ACTIVATED=0

echo "=== Production deployment successful ==="
echo "Active release: $(readlink current)"
echo "Rollback release: $PREVIOUS"

REMOTE_SCRIPT

echo
echo "Deployment completed successfully."
echo "Website: $SITE_URL"
echo "Release: $RELEASE"
