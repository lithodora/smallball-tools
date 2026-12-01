@echo off
rem Kokoro CPU test: starts the local server (python serve.py) and opens the page.
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (py -3 serve.py %*) else (python serve.py %*)
pause
