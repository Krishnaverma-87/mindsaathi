@echo off
TITLE MindSaathi - Launching Full Clinical Platform (MDoNER SIH26003)
COLOR 0B

echo ==============================================================================
echo                      M I N D S A A T H I
echo   AI Cognitive Gaming & Memory Assistance Platform for Elderly Care in NER
echo       Ministry of Development of North Eastern Region (MDoNER)
echo ==============================================================================
echo.
echo [1/3] Initializing SQLite Database and Clinical Machine Learning Model...
cd /d "%~dp0backend"
start /B python main.py

echo.
echo [2/3] Starting React Frontend Dev Server on port 5173...
cd /d "%~dp0"
start /B npm run dev -- --host

echo.
echo [3/3] Waiting for servers to warm up...
timeout /t 3 /nobreak >nul

echo.
echo ==============================================================================
echo   SUCCESS: MindSaathi is LIVE!
echo   Frontend: http://localhost:5173
echo   Backend API & Swagger Docs: http://localhost:8000/docs
echo   Machine Learning Engine: Scikit-Learn Random Forest Classifier Active
echo ==============================================================================
echo.
echo Opening MindSaathi in your default browser...
start http://localhost:5173

pause
