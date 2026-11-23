@echo off
title LeseTheorie Deutsch - Localhost Server
echo Starting LeseTheorie Deutsch on http://localhost:8000 ...
start http://localhost:8000
python server.py || python3 server.py
pause
