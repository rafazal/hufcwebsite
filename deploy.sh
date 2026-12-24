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

# Everything else (index.html etc.) should always be rechecked
aws s3 sync dist/ "s3://$BUCKET" --delete --exclude "assets/*" \
  --cache-control "no-cache"

aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*"
