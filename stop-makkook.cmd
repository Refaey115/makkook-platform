@echo off
rem Stops the Makkook platform: the app on port 3000 and its database on 6434.
title Makkook Platform - stop
echo Stopping the Makkook platform (app :3000, database :6434)...
powershell -NoProfile -Command "foreach ($p in 3000,6434) { Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue } }"
echo Done. You can close any leftover "makkook-db" / "makkook-app" windows.
pause
