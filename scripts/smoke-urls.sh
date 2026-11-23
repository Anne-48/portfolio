#!/usr/bin/env bash
set -euo pipefail

# base url is the first argument, default is the local server
BASE_URL="${1:-http://localhost:3000}"

PROJECT_SLUG="d48"
SIDE_QUEST_SLUG="compose-collection"

errors=0

# usage: check <expected status> <path>
check() {
  local expected="$1"
  local path="$2"
  local status

  # refused connection == 000, normal failure
  status=$(curl -s -o /dev/null --max-time 10 -w "%{http_code}" "$BASE_URL$path" || true)

  if [ "$status" != "$expected" ]; then
    echo "$path: expected $expected, got $status"
    errors=$((errors + 1))
  fi
}

# usage: check_redirect <path> <expected target>
# the target is path and query only, the host depends on where the site runs
check_redirect() {
  local path="$1"
  local target="$2"
  local result status location

  # curl does not follow the redirect, so the status and the target are the answer
  result=$(curl -s -o /dev/null --max-time 10 -w "%{http_code} %{redirect_url}" "$BASE_URL$path" || true)
  status="${result%% *}"
  # removes scheme and host, what is left starts after the first slash
  location="/${result#*://*/}"

  if [ "$status" != "307" ] || [ "$location" != "$target" ]; then
    echo "$path: expected 307 to $target, got $status $location"
    errors=$((errors + 1))
  fi
}

# the home of each locale, pt has no prefix
check 200 /
check 200 /en

# pt has no prefix, en has /en
for prefix in "" /en; do
  # pages that must exist
  check 200 "$prefix/about"
  check 200 "$prefix/contact"
  check 200 "$prefix/credits"
  check 200 "$prefix/explore"
  check 200 "$prefix/projects"
  check 200 "$prefix/side-quests"

  # detail pages with a real slug
  check 200 "$prefix/projects/$PROJECT_SLUG"
  check 200 "$prefix/side-quests/$SIDE_QUEST_SLUG"

  # unknown routes must return 404
  check 404 "$prefix/xyz"
  check 404 "$prefix/projects/nonexistent-slug"
  check 404 "$prefix/side-quests/nonexistent-slug"
done

# the pt prefix is not used, it goes to the address without it
check_redirect /pt /
check_redirect /pt/about /about
check_redirect /pt/projects/$PROJECT_SLUG /projects/$PROJECT_SLUG
check_redirect "/pt/explore?tags=go" "/explore?tags=go"

# short links of the profiles, each one counts a visit source
check_redirect /c "/?ref=curriculo"
check_redirect /g "/?ref=github"
check_redirect /i "/?ref=instagram"
check_redirect /l "/?ref=linkedin"
check_redirect /rm "/?ref=readme"

# static files must not go through the locale redirect
check 200 /tags/go.svg
check 200 /apple-icon.png
check 200 /favicon.ico
check 200 /icon.svg
check 200 /opengraph-image.png
check 200 /robots.txt
check 200 /sitemap.xml


[ "$errors" -eq 0 ] || exit 1
echo "ok"