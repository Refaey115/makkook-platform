@echo off
rem ============================================================
rem  Makkook Hiring Assessment Platform - one-click local start
rem  Double-click this file. It opens two windows that keep the
rem  app alive: "makkook-db" (database) and "makkook-app" (site).
rem  Nothing else (no terminal, no assistant session) is needed.
rem ============================================================
title Makkook Platform launcher
cd /d "%~dp0"

if not exist ".env" (
  copy ".env.example" ".env" >nul
  echo Created .env from .env.example
)

if not exist "node_modules" (
  echo First run: installing dependencies...
  call npm install
)

if not exist ".next\BUILD_ID" (
  echo First run: building the app - this takes a minute...
  call npm run build
)

echo Starting the database window "makkook-db"...
start "makkook-db" cmd /k npx tsx scripts/dev-db.ts start

echo Waiting for the database to come up...
timeout /t 8 /nobreak >nul

echo Applying database migrations and seed data (safe to re-run)...
call npx prisma migrate deploy
call npx tsx prisma/seed.ts

echo Starting the app window "makkook-app"...
start "makkook-app" cmd /k "set PORT=3000&& npx next start"

echo.
echo  ============================================
echo   Landing page:  http://localhost:3000
echo   Candidates:    http://localhost:3000/candidate/role
echo   Recruiters:    http://localhost:3000/recruiter/login
echo  ============================================
echo.
echo  Keep the "makkook-db" and "makkook-app" windows open.
echo  To stop everything: run stop-makkook.cmd (or close both windows).
echo.
pause
