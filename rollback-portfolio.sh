#!/usr/bin/env bash

set -Eeuo pipefail

SERVER="portfolio-server"
REMOTE_ROOT="/home/scott/apps/portfolio-production"
SITE_URL="https://scottdiemer.com"

REMOTE_CODE=$(cat <<'REMOTE_SCRIPT'

set -Eeuo pipefail
umask 022

ROOT="$1"
SITE_URL="$2"

cd "$ROOT"

# Use the same lock as the deployment script.
exec 9>".deployment.lock"

flock -n 9 || {
    echo "Another deployment or rollback is running."
    exit 1
}

PREVIOUS="$(readlink current)"
TEMP_LINK=".rollback-$$"
ACTIVATED=0

echo "=== Portfolio rollback ==="
echo
echo "Current release: $PREVIOUS"
echo
echo "Available releases:"
echo

RELEASES=()

for DIR in releases/*; do
    [[ -d "$DIR" && -s "$DIR/index.html" ]] || continue
    [[ "$DIR" != "$PREVIOUS" ]] || continue
    RELEASES+=("$DIR")
done

if [[ "${#RELEASES[@]}" -eq 0 ]]; then
    echo "No alternative releases available."
    exit 1
fi

for i in "${!RELEASES[@]}"; do
    printf "%d) %s\n" "$((i + 1))" "${RELEASES[$i]}"
done

echo
echo "0) Cancel"
echo

read -r -p "Select a release: " CHOICE < /dev/tty

if [[ "$CHOICE" == "0" ]]; then
    echo "Rollback cancelled."
    exit 0
fi

if [[ ! "$CHOICE" =~ ^[1-9][0-9]*$ ]] ||
   [[ "${#CHOICE}" -gt 6 ]] ||
   (( CHOICE > ${#RELEASES[@]} )); then
    echo "Invalid release selection."
    exit 1
fi

TARGET="${RELEASES[$((CHOICE - 1))]}"

echo
echo "Current release: $PREVIOUS"
echo "Selected release: $TARGET"
echo

read -r -p "Confirm rollback? [y/N]: " CONFIRM < /dev/tty

if [[ "$CONFIRM" != "y" && "$CONFIRM" != "Y" ]]; then
    echo "Rollback cancelled."
    exit 0
fi

switch_release() {
    ln -s "$1" "$TEMP_LINK" &&
        mv -Tf "$TEMP_LINK" current
}

cleanup() {
    local status=$?
    trap - EXIT

    rm -f "$TEMP_LINK"

    if [[ "$status" -ne 0 && "$ACTIVATED" -eq 1 ]]; then
        echo "Rollback verification failed."
        echo "Restoring $PREVIOUS"

        if switch_release "$PREVIOUS"; then
            echo "Original release restored."
        else
            echo "CRITICAL: Release restoration failed." >&2
            exit 1
        fi
    fi

    exit "$status"
}

trap cleanup EXIT

EXPECTED_HASH="$(
    sha256sum "$TARGET/index.html" | cut -d ' ' -f 1
)"

echo "=== Activating selected release ==="

ACTIVATED=1
switch_release "$TARGET"

echo "=== Verifying website ==="

ACTUAL_HASH="$(
    curl --fail --silent --show-error \
        --connect-timeout 10 \
        --max-time 30 \
        "$SITE_URL/" | sha256sum | cut -d ' ' -f 1
)"

if [[ "$ACTUAL_HASH" != "$EXPECTED_HASH" ]]; then
    echo "Homepage checksum mismatch."
    exit 1
fi

ACTIVATED=0

echo
echo "Rollback completed successfully."
echo "Active release: $(readlink current)"
echo "Previous release: $PREVIOUS"
echo "Website: $SITE_URL"

REMOTE_SCRIPT
)

printf -v REMOTE_COMMAND 'bash -c %q -- %q %q' \
    "$REMOTE_CODE" "$REMOTE_ROOT" "$SITE_URL"

ssh -t -o ForwardAgent=no "$SERVER" "$REMOTE_COMMAND"
