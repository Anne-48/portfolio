#!/usr/bin/env bash
set -euo pipefail

# paths relative to project root
SVG_DIR="public/tags"
DB="data/portfolio.db"

# db tags without svg
missing=$(comm -13 \
  <(ls "$SVG_DIR" | sed 's/\.svg$//' | sort) \
  <(sqlite3 "$DB" "SELECT name FROM tags" | sort))

if [ -n "$missing" ]; then
  echo "tag without svg:"
  echo "$missing"
  exit 1
fi

echo "ok"