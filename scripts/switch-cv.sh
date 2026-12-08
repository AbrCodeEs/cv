#!/bin/bash
# Usage: ./scripts/switch-cv.sh cv-versions/fullstack/cv_fullstack_saas.json
# Copies the target CV version to cv.json (the file Astro reads via @cv alias)

set -e

TARGET="${1}"

if [ -z "$TARGET" ]; then
  echo "Usage: $0 <path-to-cv-version>"
  echo ""
  echo "Available versions:"
  find cv-versions -name "*.json" | sort
  exit 1
fi

if [ ! -f "$TARGET" ]; then
  echo "Error: file not found: $TARGET"
  exit 1
fi

cp "$TARGET" cv.json
echo "Active CV: $TARGET"
echo "Run 'pnpm dev' or 'pnpm build' to apply."
