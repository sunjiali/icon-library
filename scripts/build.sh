#!/bin/sh
# Build ESM + types (dist/*.js, dist/*.d.ts) and CJS (dist/*.cjs).
set -e
cd "$(dirname "$0")/.."
rm -rf dist dist-cjs-tmp
npx tsc -p tsconfig.json
npx tsc -p tsconfig.cjs.json
for f in dist-cjs-tmp/*.js; do
  base=$(basename "$f" .js)
  sed 's/require("\.\/\([A-Za-z]*\)")/require(".\/\1.cjs")/g' "$f" > "dist/$base.cjs"
done
rm -rf dist-cjs-tmp
echo "build done: $(ls dist | wc -l) files in dist/"
