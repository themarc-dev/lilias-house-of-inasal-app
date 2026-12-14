@echo off
echo ====================================================
echo   Lilia's - House of Inasal - Android APK Builder
echo ====================================================
echo.
echo [1/4] Installing NPM dependencies...
call npm install
if %errorlevel% neq 0 exit /b %errorlevel%

echo.
echo [2/4] Building production web bundle...
call npm run build
if %errorlevel% neq 0 exit /b %errorlevel%

echo.
echo [3/4] Adding and syncing Capacitor Android platform...
if not exist "android" (
    call npx cap add android
)
call npx cap sync android

echo.
echo [4/4] Building Debug APK via Gradle...
cd android
call gradlew assembleDebug
if %errorlevel% neq 0 (
    echo.
    echo Gradle build failed. Make sure Android Studio / JDK 17 is installed!
    pause
    exit /b %errorlevel%
)

echo.
echo ====================================================
echo   SUCCESS! Your APK is ready at:
echo   android\app\build\outputs\apk\debug\app-debug.apk
echo ====================================================
pause
