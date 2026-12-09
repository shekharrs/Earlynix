#!/bin/bash
# Copies data/startups.db to cloud storage. Run after main.py, e.g. from cron.
set -e

cd "$(dirname "$0")/.."

DEST="${BACKUP_DEST:-}"
if [ -z "$DEST" ]; then
  echo "Set BACKUP_DEST to a cloud destination (e.g. s3://bucket/path or rclone remote:path)"
  exit 1
fi

TIMESTAMP=$(date +%Y-%m-%d)
cp data/startups.db "data/startups_${TIMESTAMP}.db.bak"

if command -v aws >/dev/null 2>&1; then
  aws s3 cp "data/startups_${TIMESTAMP}.db.bak" "$DEST/startups_${TIMESTAMP}.db.bak"
elif command -v rclone >/dev/null 2>&1; then
  rclone copy "data/startups_${TIMESTAMP}.db.bak" "$DEST"
else
  echo "No aws or rclone found; backup kept locally at data/startups_${TIMESTAMP}.db.bak"
fi
