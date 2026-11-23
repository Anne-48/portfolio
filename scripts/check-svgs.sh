#!/usr/bin/env bash
set -euo pipefail

# paths relative to the project root
SVG_DIR="public/tags"

# a raster logo embedded in an svg gets big, this keeps the tags light
MAX_KB=100

errors=0

fail() {
  echo "$1: $2"
  errors=$((errors + 1))
}

for file in "$SVG_DIR"/*.svg; do
  name=$(basename "$file")

  # file name is the tag id: lowercase letters and digits only
  [[ "$name" =~ ^[a-z0-9]+\.svg$ ]] || fail "$name" "invalid file name"

  # xmlns is required for the svg to render inside <img>
  grep -Eq "xmlns=[\"']http://www.w3.org/2000/svg[\"']" "$file" || fail "$name" "missing xmlns"
  grep -q "viewBox=" "$file" || fail "$name" "missing viewBox"

  # xlink:href without its namespace breaks the image
  if grep -q "xlink:href" "$file" && ! grep -q "xmlns:xlink=" "$file"; then
    fail "$name" "xlink:href without xmlns:xlink"
  fi

  # svgs must not carry scripts
  if grep -qi "<script" "$file"; then
    fail "$name" "contains <script>"
  fi

  # size in kb, rounded up
  size_kb=$((($(wc -c < "$file") + 1023) / 1024))
  if [ "$size_kb" -gt "$MAX_KB" ]; then
    fail "$name" "${size_kb}kb, the limit is ${MAX_KB}kb"
  fi
done

[ "$errors" -eq 0 ] || exit 1
echo "ok"