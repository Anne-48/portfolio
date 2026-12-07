#!/usr/bin/env bash
set -euo pipefail

# paths relative to project root
SVG_DIR="public/tags"
DB="data/portfolio.db"

if [ ! -f "$DB" ]; then
  echo "missing $DB, run pnpm seed first"
  exit 1
fi

# node:sqlite avoids depending on the sqlite3 cli
db_tags=$(node --no-warnings -e '
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(process.argv[1]);
for (const row of db.prepare("SELECT name FROM tags").all()) console.log(row.name);
db.close();
' "$DB" | sort)

# db tags without svg
missing=$(comm -13 \
  <(ls "$SVG_DIR" | sed 's/\.svg$//' | sort) \
  <(printf '%s\n' "$db_tags"))

if [ -n "$missing" ]; then
  echo "tag without svg:"
  echo "$missing"
  exit 1
fi

echo "ok"