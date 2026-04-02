#!/usr/bin/env bash
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

# Install deps if node_modules missing
if [ ! -d "$ROOT/backend/node_modules" ]; then
  echo "[setup] Installing backend dependencies..."
  (cd "$ROOT/backend" && npm install)
fi

if [ ! -d "$ROOT/frontend/node_modules" ]; then
  echo "[setup] Installing frontend dependencies..."
  (cd "$ROOT/frontend" && npm install)
fi

# Cleanup on exit
cleanup() {
  echo ""
  echo "[stop] Shutting down..."
  kill "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null
  wait "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null
  echo "[stop] Done."
}
trap cleanup INT TERM

echo "[start] Backend  → http://localhost:5000"
echo "[start] Frontend → http://localhost:3000"
echo ""

(cd "$ROOT/backend"  && npm run dev) &
BACKEND_PID=$!

(cd "$ROOT/frontend" && npm run dev) &
FRONTEND_PID=$!

wait "$BACKEND_PID" "$FRONTEND_PID"
