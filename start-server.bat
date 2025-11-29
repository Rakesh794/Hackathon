@echo off
echo Starting JSON Server for KL University ERP...
echo.
echo Make sure you have json-server installed globally:
echo npm install -g json-server
echo.
echo Starting server on port 3001...
json-server --watch db.json --port 3001 --host localhost
pause