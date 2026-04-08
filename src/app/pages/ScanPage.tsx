import { useState, useRef, useEffect } from "react";
import api from "../../api";
import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Upload, Camera, Loader2, Sparkles, X, Video, ArrowLeft, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useFaceDetection, detectFaceFromFile } from "../hooks/useFaceDetection";

const dataURLtoBlob = (dataurl: string) => {
  const arr = dataurl.split(",");
  const mimeMatch = arr[0].match(/:(.*?);/);
  if (!mimeMatch) return null;
  const mime = mimeMatch[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
};

export function ScanPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isRequestingCamera, setIsRequestingCamera] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isValidatingFace, setIsValidatingFace] = useState(false);
  const [faceValidationMessage, setFaceValidationMessage] = useState<string>("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  const { isReady: faceDetectionReady, error: faceDetectionError, detectFace } = useFaceDetection();

  useEffect(() => {
    return () => {
      // Cleanup: stop camera when component unmounts
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  useEffect(() => {
    if (!stream || !videoRef.current) return;

    const video = videoRef.current;
    video.srcObject = stream;
    video.muted = true;

    const handleLoadedMetadata = () => {
      video.play().catch((err) => {
        console.error("Error playing video after metadata loaded:", err);
        toast.error("Failed to start camera preview. Please refresh and try again.");
      });
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn("Initial video play() failed, waiting for loadedmetadata", err);
      });
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [stream]);

  const startCamera = async () => {
    setIsRequestingCamera(true);
    try {
      // Check if mediaDevices is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast.error("Camera not supported on this device/browser.");
        setIsRequestingCamera(false);
        return;
      }

      toast.info("Requesting camera permission...", { duration: 2000 });
      
      // Stop any existing stream first
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }

      const constraints = {
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      setIsCameraActive(true);
      setIsRequestingCamera(false);
      toast.success("Camera activated!");
    } catch (error: any) {
      console.error("Error accessing camera:", error);
      setIsRequestingCamera(false);
      
      // Handle different error types
      if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
        toast.error("Camera permission denied. Please allow camera access in your browser settings and try again.", {
          duration: 5000,
        });
      } else if (error.name === "NotFoundError" || error.name === "DevicesNotFoundError") {
        toast.error("No camera found on this device.");
      } else if (error.name === "NotReadableError" || error.name === "TrackStartError") {
        toast.error("Camera is already in use by another application.");
      } else {
        toast.error("Unable to access camera. Please upload a photo instead.");
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraActive(false);
  };

  const capturePhoto = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Ensure video is loaded and playing
      if (video.readyState !== video.HAVE_ENOUGH_DATA) {
        toast.error("Video stream not ready. Please wait a moment and try again.");
        return;
      }

      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Check if dimensions are valid
      if (canvas.width === 0 || canvas.height === 0) {
        toast.error("Unable to capture video. Please try again.");
        return;
      }

      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Mirror the image horizontally to match selfie camera behavior
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Validate face in the captured image
        setIsValidatingFace(true);
        setFaceValidationMessage("🔍 Validating face...");
        
        try {
          const result = await detectFace(canvas);
          setFaceValidationMessage(result.message);
          
          if (!result.success) {
            toast.error(result.message);
            setIsValidatingFace(false);
            return;
          }

          // Face validation passed
          const imageData = canvas.toDataURL("image/jpeg", 0.95);
          setUploadedImage(imageData);
          stopCamera();
          toast.success("✅ Face validated! Photo captured successfully!");
        } catch (err) {
          console.error("Face detection error:", err);
          toast.error("Error validating face. Please try again.");
        } finally {
          setIsValidatingFace(false);
        }
      } else {
        toast.error("Failed to capture photo. Please try again.");
      }
    } else {
      toast.error("Camera not ready. Please try again.");
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    // First validate the file is an image
    if (!file.type.startsWith('image/')) {
      toast.error("❌ Please upload a valid image file.");
      return;
    }

    // Show loading message
    setIsValidatingFace(true);
    setFaceValidationMessage("📸 Loading image...");
    const loadingToast = toast.loading("Validating image...");

    try {
      setFaceValidationMessage("🔍 Detecting face...");
      const result = await detectFaceFromFile(file);
      setFaceValidationMessage(result.message);

      if (!result.success) {
        toast.dismiss(loadingToast);
        toast.error(result.message);
        setIsValidatingFace(false);
        return;
      }

      // Face validation passed - read the file
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        toast.dismiss(loadingToast);
        toast.success("✅ Face validated! Image uploaded successfully!");
        setIsValidatingFace(false);
        setFaceValidationMessage("");
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      console.error("File handling error:", err);
      toast.dismiss(loadingToast);
      toast.error("Error validating image: " + (err.message || "Unknown error"));
      setIsValidatingFace(false);
    }
  };

  const handleAnalyze = async () => {
    if (!uploadedImage) return;
    
    setIsAnalyzing(true);
    const toastId = toast.loading("Analyzing your skin with AI...");
    
    try {
      const blob = dataURLtoBlob(uploadedImage);
      if (!blob) throw new Error("Failed to process image");

      const userId = localStorage.getItem("user_id") || 1; // Fallback to 1 if not logged in
      
      const result = await api.aiSkinDetect(blob, userId);
      
      toast.dismiss(toastId);
      
      navigate("/analysis-results", { 
        state: { 
          photoUrl: uploadedImage,
          analysis: result
        } 
      });
    } catch (err: any) {
      console.error("Analysis failed:", err);
      toast.dismiss(toastId);
      toast.error("Analysis failed: " + (err.message || "Unknown error"));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen pt-12 pb-12 px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 -z-10" />
      
      <div className="container mx-auto max-w-4xl">
        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex gap-3 mb-6"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            Dashboard
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl mb-4">Skin Analysis</h1>
          <p className="text-xl text-gray-600">
            {isCameraActive 
              ? "Position your face in the frame and capture when ready"
              : "Take a selfie or upload a photo for personalized skincare recommendations"
            }
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-8 border-0 shadow-xl bg-white/70 backdrop-blur-sm">
            {/* Camera View */}
            {isCameraActive && !uploadedImage ? (
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    autoPlay={true}
                    playsInline={true}
                    muted={true}
                    className="w-full h-96 object-cover"
                    style={{ transform: 'scaleX(-1)' }}
                  />
                  <canvas
                    ref={canvasRef}
                    className="hidden"
                  />
                  <div className="absolute inset-0 border-4 border-purple-500/50 rounded-2xl pointer-events-none" />
                  
                  {!faceDetectionReady && (
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center rounded-2xl">
                      <div className="text-center text-white">
                        <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3" />
                        <p className="text-sm">Loading face detection models...</p>
                      </div>
                    </div>
                  )}
                </div>

                {faceDetectionError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                    <p className="text-sm text-red-700">
                      ⚠️ Face detection unavailable: {faceDetectionError}
                    </p>
                  </div>
                )}

                {isValidatingFace && (
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <p className="text-sm text-blue-700">{faceValidationMessage}</p>
                    </div>
                  </div>
                )}
                
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={stopCamera}
                    disabled={isValidatingFace}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90 disabled:opacity-50"
                    onClick={capturePhoto}
                    disabled={isValidatingFace || !faceDetectionReady}
                  >
                    {isValidatingFace ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Validating...
                      </>
                    ) : (
                      <>
                        <Camera className="w-4 h-4 mr-2" />
                        Capture Photo
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : !uploadedImage ? (
              <div
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                  dragActive
                    ? "border-purple-500 bg-purple-50"
                    : "border-gray-300 bg-gradient-to-br from-gray-50 to-white"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*"
                  capture="user"
                  onChange={handleFileInput}
                  className="hidden"
                />
                
                <div>
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 flex items-center justify-center">
                    <Upload className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl mb-3">Upload or Take a Photo</h3>
                  <p className="text-gray-600 mb-6">Choose an option below to get started</p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      type="button"
                      size="lg"
                      className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90 py-6 text-lg"
                      onClick={startCamera}
                      disabled={isRequestingCamera}
                    >
                      {isRequestingCamera ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Requesting Access...
                        </>
                      ) : (
                        <>
                          <Video className="w-5 h-5 mr-2" />
                          Take Selfie
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      size="lg"
                      variant="outline"
                      className="py-6 text-lg"
                      onClick={() => document.getElementById("file-upload")?.click()}
                      disabled={isRequestingCamera}
                    >
                      <Upload className="w-5 h-5 mr-2" />
                      Upload Photo
                    </Button>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-6">
                    On mobile? You can also use the upload option to take a photo with your camera app.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative rounded-2xl overflow-hidden">
                  <img 
                    src={uploadedImage} 
                    alt="Uploaded face" 
                    className="w-full h-96 object-cover"
                  />
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-blue-500/20 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center text-white">
                        <Loader2 className="w-16 h-16 animate-spin mx-auto mb-4" />
                        <p className="text-xl font-medium">Analyzing your skin...</p>
                        <p className="text-sm mt-2">This may take a few moments</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setUploadedImage(null)}
                    disabled={isAnalyzing}
                  >
                    Choose Different Photo
                  </Button>
                  <Button
                    className="flex-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Analyze Skin
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}

            {/* Tips */}
            <div className="mt-8 space-y-4">
              {!uploadedImage && !isCameraActive && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200">
                  <h4 className="font-medium mb-2 text-gray-900 text-sm">📸 Camera Permission Required</h4>
                  <p className="text-xs text-gray-600">
                    If using the camera, your browser will ask for permission. Click "Allow" to enable the camera feature. You can also upload a photo instead.
                  </p>
                </div>
              )}

              {!faceDetectionReady && !faceDetectionError && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <p className="text-xs text-blue-700">
                      ⏳ Face detection models are loading. This happens automatically on first use.
                    </p>
                  </div>
                </div>
              )}

              {faceDetectionError && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-200">
                  <p className="text-xs text-red-700">
                    ⚠️ Face detection unavailable: {faceDetectionError}
                  </p>
                </div>
              )}
              
              <div className="p-6 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50">
                <h4 className="font-medium mb-3 text-gray-900">Tips for best results:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Use natural lighting and face the camera directly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Remove makeup and glasses for accurate analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Ensure your entire face is visible and in focus</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Only one person should be in the photo</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Hidden canvas for photo capture */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
