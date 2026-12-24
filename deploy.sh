#!/usr/bin/env bash
set -euo pipefail

BUCKET=heroesunitedfc.org
DIST_ID=E26328CHEGWEVB

cd "$(dirname "$0")"

npm ci
npm run build

# Hashed assets can be cached for a year
aws s3 sync dist/assets "s3://$BUCKET/assets" \
  --cache-control "public,max-age=31536000,immutable"

# Everything else (index.html etc.) should always be rechecked.
# media/ is excluded: photos are uploaded separately and must never be touched.
aws s3 sync dist/ "s3://$BUCKET" --delete --exclude "assets/*" --exclude "media/*" \
  --cache-control "no-cache"

aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*"
