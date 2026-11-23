@echo off
title Lesan
cd /d "%~dp0"
echo Starting Lesan on http://localhost:8000 ...
start "" http://localhost:8000
python server.py || py server.py || python3 server.py
pause
