#!/usr/bin/env bash
# Installs the Supabase CLI (latest stable release) into /usr/local/bin.
set -euo pipefail

case "$(uname -m)" in
  x86_64 | amd64) ARCH=amd64 ;;
  aarch64 | arm64) ARCH=arm64 ;;
  *) echo "Unsupported processor: $(uname -m)" >&2; exit 1 ;;
esac

URL="https://github.com/supabase/cli/releases/latest/download/supabase_linux_${ARCH}.tar.gz"
TMP="$(mktemp -d)"
curl -fsSL "$URL" | tar -xz -C "$TMP" supabase
sudo install -m 0755 "$TMP/supabase" /usr/local/bin/supabase
rm -rf "$TMP"
supabase --version
