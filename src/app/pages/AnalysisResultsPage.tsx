import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useNavigate, useLocation } from "react-router";
import { Bug, Smile, CheckCircle2, ArrowLeft, Home, User, AlertCircle } from "lucide-react";

export function AnalysisResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const result: any = location.state?.result || {};

  // Prioritize the enriched 'issues' array from our improved backend
  const firstIssue = result.issues && result.issues.length > 0 ? result.issues[0] : null;

  const rawIssueName = firstIssue 
    ? firstIssue.name 
    : (result.detected_issue && result.detected_issue !== "none" ? result.detected_issue : null);

  const primaryIssueName = rawIssueName
    ? rawIssueName.split("_").map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    : "No major issues";
    
  // Use the confidence of the specific issue, fallback to overall confidence
  const primaryConfidence = firstIssue?.confidence 
    ? `${firstIssue.confidence}%` 
    : (result.confidence ? `${result.confidence}%` : "99.95%");
  
  // Skin type formatting
  const skinTypeStr = result.skin_type 
    ? result.skin_type.charAt(0).toUpperCase() + result.skin_type.slice(1) 
    : "Dry";

  // Use the tips from our improved backend (fallback to defaults if undefined)
  const tips = result.tips || [
    "Use Retinol at night",
    "Apply Hyaluronic Acid serum",
    "Use thick moisturizer",
    "Daily sunscreen SPF 50"
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-6 bg-white">
      
      <div className="container mx-auto max-w-lg">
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
            className="flex items-center gap-2 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 rounded-xl"
          >
            <Home className="w-4 h-4" />
            Dashboard
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6">
            <h1 className="text-3xl font-bold font-serif tracking-tight text-gray-900 mb-1">
              Analysis Results
            </h1>
            <p className="text-gray-500 font-medium">
              Here's what our AI found about your skin
            </p>
          </div>

          {/* Primary Issue Card */}
          <Card className="p-5 border border-gray-100 shadow-sm rounded-2xl mb-4 flex items-center gap-4 bg-white">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
              <Bug className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-0.5">
                Primary Issue
              </p>
              <h2 className="text-xl font-bold font-serif text-gray-900 leading-tight">
                {primaryIssueName}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5 font-medium">
                Detected with {primaryConfidence} confidence
              </p>
            </div>
          </Card>

          {/* Skin Type Card */}
          <Card className="p-5 border border-gray-100 shadow-sm rounded-2xl mb-8 flex items-center gap-4 bg-white">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0">
              <Smile className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-0.5">
                Skin Type
              </p>
              <h2 className="text-xl font-bold font-serif text-gray-900 leading-tight">
                {skinTypeStr}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5 font-medium">
                Inferred from analysis
              </p>
            </div>
          </Card>

          {/* Additional Issues (if any) */}
          {result.issues && result.issues.length > 1 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold font-serif text-gray-900 mb-3">Other Detections</h3>
              <div className="grid grid-cols-2 gap-3">
                {result.issues.slice(1).map((issue: any, idx: number) => (
                  <div key={idx} className="bg-gray-50 rounded-xl p-3 border border-gray-100 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800 capitalize">{issue.name.replace('_', ' ')}</p>
                      <p className="text-xs text-gray-500">{issue.confidence}% cert.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations Header */}
          <h3 className="text-xl font-bold font-serif text-gray-900 mb-4">
            Recommendations
          </h3>

          {/* Recommendations List */}
          <div className="space-y-3 mb-8">
            {tips.map((tip: string, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-[#e6f4fd] border border-blue-50/50"
              >
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <span className="text-[15px] font-semibold text-[#0a4d7c]">
                  {tip}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* If we have an overall skin score, we can show it or link to the specific product recommendations page */}
            <Button
              onClick={() => navigate("/recommendations", { state: { result } })}
              className="w-full h-14 rounded-xl text-base font-bold bg-[#00a8f3] hover:bg-[#0096d9] text-white border-0 shadow-sm"
            >
              View Detailed Product Match
            </Button>
            
            <Button
              onClick={() => navigate("/scan")}
              variant="outline"
              className="w-full h-14 rounded-xl text-base font-bold border-2 border-[#00a8f3] text-[#00a8f3] hover:bg-[#f0f9ff]"
            >
              Take New Photo
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

