#!/bin/sh
cd "$(dirname "$0")"
echo "Starting Lesan on http://localhost:8000 ..."
( sleep 1; (open http://localhost:8000 || xdg-open http://localhost:8000) >/dev/null 2>&1 ) &
python3 server.py
