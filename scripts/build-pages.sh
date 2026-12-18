#!/usr/bin/env bash
# Builds the static site into ./dist for Cloudflare Pages.
# Only public web files are copied (no supabase/, .github/, Android or build files).
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
cp index.html home.html app.js sw.js style.css professional-web.css profile-welcome.css profile-welcome.js hiiclub-ui.css \
   manifest.webmanifest brand-logo.svg brand-logo.jpg supabase-config.js \
   terms-and-conditions.html terms-of-use.html privacy-policy.html community-guidelines.html \
   child-safety-standards.html data-deletion.html delete-account.html notice.html _headers dist/
# Native-app bundles are optional for the web build
[ -f play-billing.bundle.js ] && cp play-billing.bundle.js dist/ || true
[ -f push-notifications.js ] && cp push-notifications.js dist/ || true
# Check every local file referenced by index.html exists in dist
missing=0
for f in $(grep -oE '(src|href)="[^"#?]+' dist/index.html | sed -E 's/^(src|href)="//' | grep -vE '^(https?:|mailto:|//)' | sed 's#^\./##'); do
  [ -e "dist/$f" ] || { echo "MISSING in dist: $f"; missing=1; }
done
[ "$missing" = 0 ] && echo "dist ready: $(find dist -type f | wc -l) files"
exit $missing
