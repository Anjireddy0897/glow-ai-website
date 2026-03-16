import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { useNavigate, useLocation } from "react-router";
import { Sparkles, TrendingUp, ArrowLeft, Home } from "lucide-react";

export function SurveyResultsPage() {
  const navigate = useNavigate();

  const location = useLocation();
  const passedScore = location.state?.skin_score;
  const skinScore = typeof passedScore === "number" ? passedScore : 0;
  
  const categories = [
    // categories could also be calculated from surveyData if you want; keep sample
    { name: "Hydration", score: 85, color: "from-blue-400 to-blue-600" },
    { name: "Elasticity", score: 72, color: "from-purple-400 to-purple-600" },
    { name: "Texture", score: 68, color: "from-pink-400 to-pink-600" },
    { name: "Radiance", score: 80, color: "from-yellow-400 to-orange-500" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 -z-10" />
      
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
        >
          <Card className="p-8 border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-50 to-purple-50 border border-purple-200 mb-4">
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span className="text-sm text-purple-700">Survey Complete</span>
              </div>
              <h1 className="text-3xl mb-2">Skin Health Score</h1>
              <p className="text-gray-600">Based on your survey responses</p>
            </div>

            {/* Circular Score */}
            <div className="flex justify-center mb-8">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="#E5E7EB"
                    strokeWidth="12"
                    fill="none"
                  />
                  <motion.circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 80}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 80 * (1 - skinScore / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EC4899" />
                      <stop offset="50%" stopColor="#A855F7" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent"
                  >
                    {skinScore}
                  </motion.div>
                  <p className="text-sm text-gray-500 mt-1">out of 100</p>
                </div>
              </div>
            </div>

            {/* Score Badge */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-700">Good Progress! Keep going</span>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="mb-8">
              <h3 className="font-semibold mb-4 text-gray-700">Category Breakdown</h3>
              <div className="space-y-4">
                {categories.map((category, index) => (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{category.name}</span>
                      <span className="text-sm font-bold text-gray-900">{category.score}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${category.score}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() => navigate("/dashboard")}
                className="w-full h-14 text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90"
              >
                Go to Dashboard
              </Button>
              <Button
                onClick={() => navigate("/survey")}
                variant="outline"
                className="w-full h-12"
              >
                Retake Survey
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
