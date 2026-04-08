@echo off
REM Download Face API.js Models for skin detection
echo Downloading Face API.js models...
echo.

REM Create models directory
echo Creating models folder...
if not exist "public\models" mkdir "public\models"

REM Download using PowerShell with better error handling
powershell -Command ^
  "$ProgressPreference = 'SilentlyContinue'; " ^
  "$ErrorActionPreference = 'Stop'; " ^
  "try { ^
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; ^
    Write-Host 'Downloading manifest...'; ^
    Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-weights_manifest.json' ^
      -OutFile 'public/models/tiny_face_detector_model-weights_manifest.json'; ^
    Write-Host 'Downloading weights shard...'; ^
    Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-shard1' ^
      -OutFile 'public/models/tiny_face_detector_model-shard1'; ^
    Write-Host 'Download complete!' -ForegroundColor Green ^
  } catch { ^
    Write-Host 'Download failed:' $_.Exception.Message -ForegroundColor Red; ^
    exit 1; ^
  }"

if %ERRORLEVEL% EQU 0 (
  echo.
  echo Downloaded files:
  dir /B public\models\
  echo.
  echo Setup complete! Run: npm run dev
) else (
  echo.
  echo MANUAL DOWNLOAD REQUIRED:
  echo.
  echo 1. Download from: https://github.com/justadudewhohacks/face-api.js-models/tree/master/tiny_face_detector
  echo.
  echo 2. Download these two files:
  echo    - tiny_face_detector_model-weights_manifest.json
  echo    - tiny_face_detector_model-shard1
  echo.
  echo 3. Place them in: public/models/
  echo.
  echo 4. Then run: npm run dev
)
