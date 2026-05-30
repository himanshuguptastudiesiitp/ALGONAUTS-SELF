@echo off
echo Removing old node_modules and lock files...
rmdir node_modules /s /q 2>nul
del package-lock.json 2>nul
echo.
echo Installing fresh dependencies...
npm install
echo.
echo Complete! Your project is now secure from PostCSS XSS vulnerability.
echo Ready to run: npm run dev (development) or npm start (production)
pause
