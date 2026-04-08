# Download Face API.js Models - Quick Setup Script
# Run this script from the glowai/ directory

Write-Host "Downloading Face API.js models..." -ForegroundColor Cyan
Write-Host ""

# Create models folder
Write-Host "Creating models directory..." -ForegroundColor Yellow
New-Item -ItemType Directory -Path "public/models" -Force | Out-Null

# Download files from jsdelivr CDN
Write-Host "Downloading model manifest..." -ForegroundColor Yellow
try {
    Invoke-WebRequest -Uri "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-weights_manifest.json" `
        -OutFile "public/models/tiny_face_detector_model-weights_manifest.json" `
        -ErrorAction Stop
    Write-Host "   Manifest downloaded" -ForegroundColor Green
} catch {
    Write-Host "   Failed to download manifest from CDN" -ForegroundColor Red
    Write-Host "   Trying GitHub mirror..." -ForegroundColor Yellow
    try {
        Invoke-WebRequest -Uri "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-weights_manifest.json" `
            -OutFile "public/models/tiny_face_detector_model-weights_manifest.json" `
            -ErrorAction Stop
        Write-Host "   Manifest downloaded from GitHub" -ForegroundColor Green
    } catch {
        Write-Host "   Failed to download from both sources" -ForegroundColor Red
        exit 1
    }
}

Write-Host "Downloading model weights shard..." -ForegroundColor Yellow
try {
    Invoke-WebRequest -Uri "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-shard1" `
        -OutFile "public/models/tiny_face_detector_model-shard1" `
        -ErrorAction Stop
    Write-Host "   Weights downloaded" -ForegroundColor Green
} catch {
    Write-Host "   Failed to download weights from CDN" -ForegroundColor Red
    Write-Host "   Trying GitHub mirror..." -ForegroundColor Yellow
    try {
        Invoke-WebRequest -Uri "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-shard1" `
            -OutFile "public/models/tiny_face_detector_model-shard1" `
            -ErrorAction Stop
        Write-Host "   Weights downloaded from GitHub" -ForegroundColor Green
    } catch {
        Write-Host "   Failed to download from both sources" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "Downloaded files:" -ForegroundColor Cyan
Get-ChildItem -Path "public/models" | ForEach-Object {
    $size = [math]::Round($_.Length / 1KB, 2)
    Write-Host "   $($_.Name) ($size KB)" -ForegroundColor Green
}

Write-Host ""
Write-Host "Face Detection Models Setup Complete!" -ForegroundColor Green
Write-Host "You can now run: npm run dev" -ForegroundColor Cyan
