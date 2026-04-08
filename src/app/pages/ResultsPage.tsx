import { motion } from "motion/react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";

export function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const analysis = location.state?.analysis;
  const photoUrl = location.state?.photoUrl;

  if (analysis?.status === "error") {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full"
        >
          <div className="mb-8 relative inline-block">
             <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                <span className="text-4xl text-red-500 font-bold">!</span>
             </div>
             <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
              >
                <div className="w-4 h-4 rounded-full bg-red-500" />
              </motion.div>
          </div>
          
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4 px-2">Analysis Failed</h1>
          <p className="text-lg text-gray-500 font-semibold mb-8 leading-relaxed px-4">
            {analysis.message || "We couldn't detect a face in your photo. Please make sure your face is clearly visible and try again."}
          </p>

          {photoUrl && (
            <div className="mb-8 rounded-2xl overflow-hidden border-4 border-red-50 shadow-lg max-w-[200px] mx-auto">
              <img src={photoUrl} alt="Attempted scan" className="w-full grayscale opacity-60" />
            </div>
          )}

          <div className="space-y-4">
            <Button 
              onClick={() => navigate("/scan")}
              className="w-full h-15 text-lg font-bold bg-[#3b82f6] hover:bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-[0.98] border-none"
            >
              Take New Photo
            </Button>
            <Button 
              variant="outline"
              onClick={() => navigate("/dashboard")}
              className="w-full h-15 text-lg font-bold rounded-2xl border-2 border-gray-100 text-gray-600 hover:bg-gray-50 transition-all active:scale-[0.98]"
            >
              Back to Dashboard
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Use data from analysis or fallback to defaults
  const score = analysis?.skin_score || 85;
  const hydration = analysis?.hydration_level || 93;
  const texture = Math.max(0, (analysis?.skin_score || 85) - 9); 
  const clarity = Math.max(0, (analysis?.skin_score || 85) - 13); 
  const radiance = Math.min(100, (analysis?.skin_score || 85) + 4); 
  const firmness = (analysis?.skin_score || 85);

  const categories = [
    { name: "Hydration", value: hydration },
    { name: "Texture", value: texture },
    { name: "Clarity", value: clarity },
    { name: "Radiance", value: radiance },
    { name: "Firmness", value: firmness },
  ];

  const size = 220;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="min-h-screen bg-white pb-12">
      {/* Top Header/Status Bar Padding */}
      <div className="pt-6 px-4 mb-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 p-2 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
          <span className="text-sm font-bold">Back</span>
        </button>
      </div>

      <div className="px-6 max-w-lg mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Skin Health Score</h1>
          <p className="text-gray-500 font-medium tracking-tight">Your overall skin health rating</p>
        </div>

        {/* Circular Score Display */}
        <div className="flex justify-center mb-10 relative">
          <svg width={size} height={size} className="transform -rotate-90">
             <defs>
              <linearGradient id="circleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#f1f5f9"
              strokeWidth={strokeWidth}
            />
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="url(#circleGradient)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-extrabold text-[#1f2937] leading-none">{score}</span>
            <span className="text-gray-400 text-sm font-semibold mt-2">out of 100</span>
          </div>
        </div>

        {/* Good Progress Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 p-5 bg-[#faf5ff] rounded-2xl mb-12 border border-purple-50"
        >
          <div className="w-10 h-10 rounded-xl bg-white border border-purple-100 flex items-center justify-center shadow-sm">
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-sm mb-1 leading-none">Good Progress!</h1>
            <p className="text-[12px] text-gray-500 font-semibold leading-relaxed">
              Your skin health is above average. Keep up with your routine!
            </p>
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-8 px-1">Category Breakdown</h2>
          <div className="space-y-8">
            {categories.map((cat, index) => (
              <div key={index} className="flex flex-col">
                <div className="flex justify-between items-center mb-3 px-1">
                  <span className="font-bold text-[#4b5563] text-sm uppercase tracking-wider">{cat.name}</span>
                  <span className="font-bold text-gray-900 text-sm tracking-tighter">{cat.value}/100</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.value}%` }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                    className="h-full bg-[#ef4444] rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-12">
          <Button 
            onClick={() => navigate("/recommendations", { state: { analysis } })}
            className="w-full h-15 text-lg font-bold bg-[#3b82f6] hover:bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-[0.98] border-none"
          >
            See Recommended Products
          </Button>
        </div>
      </div>
    </div>
  );
}
