import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  Bug, 
  UserCircle, 
  TrendingUp, 
  CheckCircle2,
  ArrowLeft 
} from "lucide-react";

export function AnalysisResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Main Analysis Info from ScanPage
  const analysis = location.state?.analysis;
  
  const skinScore = analysis?.skin_score ?? 85.0;
  const skinType = analysis?.skin_type ? analysis.skin_type.charAt(0).toUpperCase() + analysis.skin_type.slice(1) : "Normal";
  const mainIssue = analysis?.detected_issue ? analysis.detected_issue.split('_').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "None";
  const confidence = analysis?.confidence ?? 0;

  const results = [
    {
      label: "Primary Issue",
      value: mainIssue,
      detail: confidence > 0 ? `Detected with ${confidence}% confidence` : "Inferred from analysis",
      icon: Bug,
      iconColor: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      label: "Skin Type",
      value: skinType,
      detail: "Based on scan analysis",
      icon: UserCircle,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Health Score",
      value: `${skinScore.toFixed(1)}/100`,
      detail: skinScore >= 80 ? "Excellent health" : skinScore >= 60 ? "Good health" : "Needs attention",
      icon: TrendingUp,
      iconColor: skinScore >= 70 ? "text-emerald-600" : "text-amber-600",
      bgColor: skinScore >= 70 ? "bg-emerald-50" : "bg-amber-50",
    },
  ];

  const recommendations = analysis?.tips || [analysis?.recommendation || "Maintain your daily skincare routine and stay hydrated."];

  return (
    <div className="min-h-screen bg-white pb-12">
      {/* Top Header/Status Bar Padding */}
      {/* Top Header - Standard Back Button */}
      <div className="pt-6 px-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 p-2 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Back</span>
        </button>
      </div>

      <div className="px-6 max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-[#111827] mb-1">Skin Analysis</h1>
          <p className="text-gray-500 text-sm font-medium">Our AI findings for your skin profile</p>
        </div>

        {/* Results Cards */}
        <div className="space-y-4 mb-10">
          {results.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-5 bg-white rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            >
              <div className={`flex-shrink-0 w-12 h-12 rounded-2xl ${item.bgColor} flex items-center justify-center`}>
                <item.icon className={`w-6 h-6 ${item.iconColor}`} />
              </div>
              <div className="flex-1">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{item.label}</p>
                <div className="flex items-baseline justify-between">
                  <p className="text-xl font-bold text-gray-900 leading-tight">{item.value}</p>
                </div>
                <p className="text-[12px] text-gray-400 font-medium mt-0.5">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recommendations Section */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-gray-900 mb-4 px-1">Recommendations</h2>
          <div className="space-y-3">
            {recommendations.slice(0, 4).map((tip: string, index: number) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50/30 rounded-2xl border border-blue-100/50"
              >
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <p className="text-sm font-semibold text-blue-900 leading-snug">{tip}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button
            onClick={() => navigate("/results", { state: { analysis } })}
            className="w-full h-15 text-lg font-bold bg-[#3b82f6] hover:bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-[0.98] border-none"
          >
            View Skin Health Score
          </Button>
          
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={() => navigate("/scan")}
              variant="outline"
              className="h-14 text-sm font-bold text-gray-600 border-gray-200 hover:bg-gray-50 bg-white rounded-xl transition-all active:scale-[0.98]"
            >
              Analyze Again
            </Button>
            <Button
              onClick={() => navigate("/dashboard")}
              variant="outline"
              className="h-14 text-sm font-bold text-[#3b82f6] border-[#3b82f6]/20 hover:bg-blue-50 bg-white rounded-xl transition-all active:scale-[0.98]"
            >
              Go Home
            </Button>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="w-full py-2 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}