#!/usr/bin/env bash
set -euo pipefail

# paths relative to the project root
EXAMPLE=".env.example"
ENV_FILE=".env.local"

[ -f "$EXAMPLE" ] || { echo "$EXAMPLE not found"; exit 1; }
[ -f "$ENV_FILE" ] || { echo "$ENV_FILE not found"; exit 1; }

missing=0

# every key listed in the example must be set (non-empty) in the env file
while IFS='=' read -r key _; do
  # skip blank lines and comments
  if [[ -z "$key" || "$key" == \#* ]]; then
    continue
  fi

  value=$(grep -E "^${key}=" "$ENV_FILE" | head -n 1 | cut -d= -f2- || true)
  value=${value//\"/}
  value=${value//\'/}

  if [ -z "$value" ]; then
    echo "missing or empty: $key"
    missing=1
  fi
done < "$EXAMPLE"

[ "$missing" -eq 0 ] || exit 1
echo "ok"