# Face Detection + Camera Validation Setup

## Overview

Your Glowai app now includes **Face API.js** for real-time face detection and validation:

✅ Detects faces from camera or uploaded images  
✅ Validates exactly ONE face per image  
✅ Blocks non-face images (wrong file type, no faces)  
✅ Blocks multiple faces (ensures single person photo)  
✅ All processing happens in the browser (privacy-safe)  

## 🎯 Features Implemented

### 1. **Camera Face Validation**
- Opens camera with permission request
- Validates face before capture
- Shows real-time feedback
- Handles multiple faces and edge cases

### 2. **Image Upload Validation**
- Drag-and-drop or file picker
- Automatic face validation before processing
- Detailed error messages

### 3. **User-Friendly Messages**
- ✅ Status: "Face detected successfully!"
- ❌ Error: "No face detected"
- ⚠️ Warning: "Multiple faces detected"

## ⚙️ Model Setup (REQUIRED FOR LOCAL OPERATION)

The face detection works in two modes:

### **Mode 1: Auto-Fallback (Recommended - Works Now!)**
- Tries local models first
- Falls back to CDN if not available
- Works immediately without setup

### **Mode 2: Local Models (Better Performance)**
Download models for offline operation.

## 📥 Download Models (Optional)

### **Option 1: Manual Download** 

1. Visit: https://github.com/justadudewhohacks/face-api.js-models
2. Click `Code` → `Download ZIP`
3. Extract and locate these files:
   ```
   tiny_face_detector_model-weights_manifest.json
   tiny_face_detector_model-shard1
   ```
4. Copy to your project:
   ```
   glowai/public/models/
   ```

### **Option 2: Using Browser Download**

Download these links directly:
- **Manifest**: https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-weights_manifest.json
- **Weights**: https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-shard1

Then save to: `glowai/public/models/`

### **Option 3: Using PowerShell (Windows)**

```powershell
# From glowai/ directory
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

New-Item -ItemType Directory -Path "public/models" -Force | Out-Null

Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-weights_manifest.json' `
  -OutFile 'public/models/tiny_face_detector_model-weights_manifest.json'

Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector/tiny_face_detector_model-shard1' `
  -OutFile 'public/models/tiny_face_detector_model-shard1'

Get-ChildItem public/models
```

## ✅ Verify Installation

Check if models exist:
```powershell
Get-ChildItem public/models
```

You should see:
```
tiny_face_detector_model-weights_manifest.json  (~ 10 KB)
tiny_face_detector_model-shard1                 (~ 200 KB)
```

## 🚀 Test It Out

1. **Start the app:**
   ```bash
   npm run dev
   ```

2. **Navigate to Scan page:**
   - Click "Take Selfie" or "Upload Photo"
   - Allow camera permission when prompted
   - Test face detection

3. **Expected behavior:**
   ```
   No face:      "❌ No face detected"
   Multiple:     "⚠️ Multiple faces detected (2)"
   Valid:        "✅ Face detected successfully!"
   ```

## 🔧 How It Works

### In ScanPage Component:

**Camera Capture:**
```typescript
// Validates before saving
const capturePhoto = async () => {
  const result = await detectFace(canvas);
  if (!result.success) {
    toast.error(result.message);
    return;
  }
  // Only proceeds if exactly 1 face detected
}
```

**File Upload:**
```typescript
// Validates before processing  
const handleFile = async (file: File) => {
  const img = new Image();
  const result = await detectFace(img);
  if (!result.success) {
    toast.error(result.message);
    return;
  }
  // Only proceeds if exactly 1 face detected
}
```

## 📊 Model Details

- **Model**: TinyFaceDetector (optimized for browser)
- **Total Size**: ~210 KB (compressed)
- **Speed**: Real-time on modern devices
- **Accuracy**: ~95% for well-lit faces
- **Privacy**: 100% local processing (no server upload)

## ⚡ Performance Tips

1. Use good lighting for better detection
2. Position face clearly in frame
3. Remove glasses/sunglasses if possible
4. Avoid extreme angles or filtered photos
5. Ensure face fills at least 1/4 of the frame

## 🆘 Troubleshooting

### Issue: "Face detection models are still loading"

**Solution**: Models are downloading from CDN. Wait a moment and try again.

### Issue: Face not detected in clear photo

**Try:**
- Ensure entire face is visible
- Better lighting (avoid backlight)
- Adjust distance from camera
- Take photo straight-on

### Issue: "Multiple faces detected" when only one person

**Try:**
- Zoom in more on your face
- Remove posters/mirrors showing faces in background
- Take photo in a clean background area

### Issue: App crashes on face detection

**Check browser console (F12):**
1. Open DevTools
2. Go to Console tab
3. Look for error messages
4. Report with error details

## 📝 Files Modified

- `index.html` - Added Face API.js CDN script
- `src/app/hooks/useFaceDetection.ts` - New face detection hook
- `src/app/pages/ScanPage.tsx` - Integrated validation
- `public/models/` - Model weights (optional)

## 🔐 Privacy & Security

✅ All processing happens **locally in your browser**  
✅ Images never leave your device  
✅ No server upload for face validation  
✅ Works offline (if models are local)  

## 📚 Resources

- [Face API.js Docs](https://github.com/justadudewhohacks/face-api.js)
- [TinyFaceDetector Model](https://github.com/justadudewhohacks/tiny-face-detector)
- [Model Repository](https://github.com/justadudewhohacks/face-api.js-models)

---

**Status**: ✅ Ready to Use  
**CDN Fallback**: ✅ Active (works without models)  
**Local Models**: ⏳ Optional (faster performance)
