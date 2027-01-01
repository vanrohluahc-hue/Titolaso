#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:?OPENCODE_WEB_DIR must point to the worker metadata directory}"
export PORT

run_timed() {
  local label="$1" start_ms end_ms status
  shift
  start_ms="$(date +%s%3N)"
  if "$@"; then
    status=0
  else
    status=$?
  fi
  end_ms="$(date +%s%3N)"
  printf '[timing] %s: %s ms (exit %s)\n' "$label" "$((end_ms - start_ms))" "$status" >&2
  return "$status"
}

run_timed 'npm ci' npm ci --no-audit --no-fund
run_timed 'npm run build' npm run build

DIST_DIR="$PROJECT_DIR/dist"
[[ -f "$DIST_DIR/index.html" ]] || { echo "Build output missing: $DIST_DIR/index.html" >&2; exit 1; }
mkdir -p "$OPENCODE_WEB_DIR"
run_timed 'write deployment metadata' node -e '
  const fs = require("node:fs");
  const path = require("node:path");
  const project = path.resolve(process.argv[1]);
  const directory = path.resolve(process.argv[2]);
  fs.writeFileSync(process.argv[3], JSON.stringify({ project, directory }));
' "$PROJECT_DIR" "$DIST_DIR" "$OPENCODE_WEB_DIR/deployment-output.json"

printf 'Serving %s on port %s\n' "$DIST_DIR" "$PORT"
run_timed 'vite preview server' npm run preview -- --host 0.0.0.0 --port "$PORT" --strictPort
