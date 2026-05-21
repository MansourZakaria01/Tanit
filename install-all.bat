@echo off
echo Installing TanitTalent Dependencies...
echo.
echo Installing Backend Dependencies...
cd backend
call npm install
echo.
echo Installing Frontend Dependencies...
cd ../frontend
call npm install
echo.
echo Installation Complete!
echo.
echo To start the application:
echo 1. Run start-backend.bat in one terminal
echo 2. Run start-frontend.bat in another terminal
echo.
pause
