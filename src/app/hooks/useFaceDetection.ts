import { useEffect, useState } from 'react';

// Type definitions
interface DetectionResult {
  success: boolean;
  message: string;
  detectionCount: number;
}

interface FaceDetectionContextType {
  isReady: boolean;
  error: string | null;
  detectFace: (input: HTMLImageElement | HTMLCanvasElement) => Promise<DetectionResult>;
}

declare global {
  interface Window {
    faceapi: any;
  }
}

function createFaceDetectorOptions() {
  return new window.faceapi.TinyFaceDetectorOptions({
    inputSize: 512,
    scoreThreshold: 0.35,
  });
}

export function useFaceDetection(): FaceDetectionContextType {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load models on mount
  useEffect(() => {
    const loadModels = async () => {
      try {
        if (!window.faceapi) {
          throw new Error('Face API not loaded. Please check the script tag in index.html');
        }

        // Try to load from local models folder first
        try {
          console.log('Loading face detection models from /models...');
          await window.faceapi.nets.tinyFaceDetector.loadFromUri('/models');
          console.log('✅ Face detection models loaded successfully from local');
          setIsReady(true);
          setError(null);
        } catch (localError) {
          console.warn('Local models not found, trying GitHub fallback...', localError);

          const githubModelUrl =
            'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/tiny_face_detector';

          try {
            await window.faceapi.nets.tinyFaceDetector.loadFromUri(githubModelUrl);
            console.log('✅ Face detection models loaded successfully from GitHub');
            setIsReady(true);
            setError(null);
          } catch (githubError) {
            console.warn('GitHub fallback failed, trying jsDelivr GH CDN...', githubError);

            const jsDelivrGhUrl =
              'https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js-models@master/tiny_face_detector';

            try {
              await window.faceapi.nets.tinyFaceDetector.loadFromUri(jsDelivrGhUrl);
              console.log('✅ Face detection models loaded successfully from jsDelivr GH CDN');
              setIsReady(true);
              setError(null);
            } catch (cdnError) {
              console.error('Failed to load models from all sources:', localError, githubError, cdnError);
              const localMsg = localError instanceof Error ? localError.message : String(localError);
              const githubMsg = githubError instanceof Error ? githubError.message : String(githubError);
              const cdnMsg = cdnError instanceof Error ? cdnError.message : String(cdnError);

              throw new Error(
                `Failed to load models from local, GitHub, and CDN sources. ` +
                  `Local: ${localMsg}; GitHub: ${githubMsg}; CDN: ${cdnMsg}`
              );
            }
          }
        }
      } catch (err: any) {
        console.error('❌ Failed to load face detection models:', err);
        setError(err.message || 'Failed to load face detection models. Models may still be initializing.');
        setIsReady(false);
      }
    };

    loadModels();
  }, []);

  // Face detection function
  const detectFace = async (input: HTMLImageElement | HTMLCanvasElement): Promise<DetectionResult> => {
      if (!window.faceapi) {
        return {
          success: false,
          message: '❌ Face API library not loaded',
          detectionCount: 0,
        };
      }

      if (!isReady) {
        return {
          success: false,
          message: '⏳ Face detection models are still loading. Please wait...',
          detectionCount: 0,
        };
      }

      try {
        const options = createFaceDetectorOptions();
        let detections = await window.faceapi.detectAllFaces(input, options);

        if (detections.length === 0) {
          // Try a more permissive pass for edge-case images
          const fallbackOptions = new window.faceapi.TinyFaceDetectorOptions({
            inputSize: 320,
            scoreThreshold: 0.25,
          });
          detections = await window.faceapi.detectAllFaces(input, fallbackOptions);
        }

        if (detections.length === 0) {
          // Final fallback using detectSingleFace in case the multi-face path misses it
          const singleFace = await window.faceapi.detectSingleFace(input, options);
          if (singleFace) {
            detections = [singleFace];
          }
        }

        if (detections.length === 0) {
          return {
            success: false,
            message: '❌ No face detected. Please make sure your face is clearly visible.',
            detectionCount: 0,
          };
        }

        if (detections.length > 1) {
          return {
            success: false,
            message: `⚠️ Multiple faces detected (${detections.length}). Please ensure only one person is in the frame.`,
            detectionCount: detections.length,
          };
        }

        // Single face detected - valid!
        return {
          success: true,
          message: '✅ Face detected successfully! Processing...',
          detectionCount: 1,
        };
      } catch (err: any) {
        console.error('Face detection error:', err);
        return {
          success: false,
          message: '❌ Error during face detection: ' + (err.message || 'Unknown error'),
          detectionCount: 0,
        };
      }
    };

  return {
    isReady,
    error,
    detectFace,
  };
}

// Alternative: Function to detect face from a File
export async function detectFaceFromFile(file: File): Promise<DetectionResult> {
  if (!window.faceapi) {
    return {
      success: false,
      message: 'Face API not available',
      detectionCount: 0,
    };
  }

  try {
    const img = await window.faceapi.bufferToImage(file);
    const options = createFaceDetectorOptions();
    let detections = await window.faceapi.detectAllFaces(img, options);

    if (detections.length === 0) {
      const fallbackOptions = new window.faceapi.TinyFaceDetectorOptions({
        inputSize: 320,
        scoreThreshold: 0.25,
      });
      detections = await window.faceapi.detectAllFaces(img, fallbackOptions);
    }

    if (detections.length === 0) {
      const singleFace = await window.faceapi.detectSingleFace(img, options);
      if (singleFace) {
        detections = [singleFace];
      }
    }

    if (detections.length === 0) {
      return {
        success: false,
        message: '❌ No face detected in uploaded image',
        detectionCount: 0,
      };
    }

    if (detections.length > 1) {
      return {
        success: false,
        message: `⚠️ Multiple faces detected (${detections.length}). Please upload a photo with only one person.`,
        detectionCount: detections.length,
      };
    }

    return {
      success: true,
      message: '✅ Face detected successfully!',
      detectionCount: 1,
    };
  } catch (err: any) {
    return {
      success: false,
      message: '❌ Error during face detection: ' + (err.message || 'Unknown error'),
      detectionCount: 0,
    };
  }
}
