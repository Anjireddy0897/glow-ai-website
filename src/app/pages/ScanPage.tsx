import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Upload, Camera, Loader2, Sparkles, X, Video, ClipboardList } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import api, { recommendProducts } from "../../api";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { DashboardTopBar } from "../components/DashboardTopBar";

export function ScanPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isRequestingCamera, setIsRequestingCamera] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      // Cleanup: stop camera when component unmounts
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  // Bind the media stream to the video element AFTER React renders it.
  // The video element is conditionally rendered (only when isCameraActive),
  // so we cannot set srcObject synchronously inside startCamera().
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream, isCameraActive]);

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
      
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "user", width: 1280, height: 720 } 
      });
      // Set both states together — the useEffect above will bind srcObject
      // once React re-renders and the <video> element appears.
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

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      // Guard: ensure the video actually has dimensions (stream is active)
      if (video.videoWidth === 0 || video.videoHeight === 0) {
        toast.error("Camera is still loading. Please wait a moment and try again.");
        return;
      }

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL("image/jpeg", 0.92);
        setUploadedImage(imageData);
        stopCamera();
        toast.success("Photo captured!");
      }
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

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === "string" && result.startsWith("data:image/")) {
        setUploadedImage(result);
        toast.success("Image uploaded successfully!");
      } else {
        console.error("FileReader produced non-data-url result", result);
        toast.error("Failed to read image file. Please choose a different photo.");
      }
    };
    reader.onerror = () => {
      console.error("Error reading file", reader.error);
      toast.error("Unable to load image. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!uploadedImage) return;
    setIsAnalyzing(true);
    toast.loading("Sending image to server...");

    try {
      // try to convert whatever string we were given into a blob; this
      // covers data URLs, blob URLs, etc.  catching problems lets us show
      // a friendly message rather than crashing the server.
      let blob: Blob;
      try {
        blob = await (await fetch(uploadedImage)).blob();
      } catch (e) {
        console.warn("failed to fetch blob from uploadedImage:", uploadedImage, e);
        throw new Error("Invalid image data; please choose a different photo.");
      }
      if (blob.size === 0) {
        throw new Error("Image blob is empty");
      }

      const user_id = localStorage.getItem("user_id") || "";
      const resp = await api.aiSkinDetect(blob, user_id);
      // optionally save recommendation in sqlite backend
      try {
        await recommendProducts(user_id, resp.confidence);
      } catch (e) {
        console.warn("could not save recommendation", e);
      }
      setIsAnalyzing(false);
      toast.dismiss();
      toast.success("Analysis complete!");
      navigate("/analysis-results", { state: { photoUrl: uploadedImage, result: resp } });
    } catch (err: any) {
      setIsAnalyzing(false);
      toast.dismiss();
      console.error(err);
      // strip HTML if the error is the Flask debug page
      let msg = err.message || "Unable to analyze";
      const htmlIndex = msg.indexOf("<!doctype");
      if (htmlIndex !== -1) {
        msg = msg.substring(0, htmlIndex);
      }
      // special handling for OpenCV decode errors
      if (msg.includes("cv2.error") || msg.includes("!buf.empty")) {
        msg = "Received invalid image from client; please try a different photo.";
      }
      toast.error(msg);
    }
  };

  return (
    <div className="flex">
      <DashboardSidebar />
      <div className="flex-1 ml-64">
        <DashboardTopBar title="Skin Analysis" subtitle="Upload or take a photo for AI-powered skin analysis" />
        <div className="min-h-screen pt-24 pb-12 px-6">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 -z-10" />
          
          <div className="container mx-auto max-w-4xl">
        {/* Navigation Buttons */}
        {/* Removed - Now using DashboardSidebar */}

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
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 border-4 border-purple-500/50 rounded-2xl pointer-events-none" />
                </div>
                
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={stopCamera}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90"
                    onClick={capturePhoto}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Capture Photo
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
                  
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                      type="button"
                      className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90"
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
                          <Video className="w-4 h-4 mr-2" />
                          Take Selfie
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("file-upload")?.click()}
                      disabled={isRequestingCamera}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Photo
                    </Button>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-3">Or complete a survey for better results</p>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full sm:w-auto border-purple-300 text-purple-600 hover:bg-purple-50"
                      onClick={() => navigate("/survey")}
                    >
                      <ClipboardList className="w-4 h-4 mr-2" />
                      Take Skin Survey
                    </Button>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-4">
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
                    onError={() => {
                      toast.error("Failed to load image preview");
                      setUploadedImage(null);
                    }}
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
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Hidden canvas for photo capture */}
        <canvas ref={canvasRef} className="hidden" />
        </div>
      </div>
    </div>
    </div>
  );
}
