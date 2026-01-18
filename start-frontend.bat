@echo off
echo ========================================
echo   BIBLIOUNIV - Lancement du Frontend
echo ========================================
echo.
echo Ouverture de la page de connexion...
echo.

start http://127.0.0.1:5501/frontend/src/login.html

echo.
echo Frontend lance dans votre navigateur par defaut.
echo URL: http://127.0.0.1:5501/frontend/src/login.html
echo.
echo Assurez-vous que :
echo  - XAMPP/WAMP est en cours d'execution
echo  - Apache est demarre
echo  - Les bases de donnees UGB et UAD sont configurees
echo.
pause
