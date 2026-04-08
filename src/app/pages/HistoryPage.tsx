import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Calendar, TrendingUp, TrendingDown, Eye, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { DashboardTopBar } from "../components/DashboardTopBar";

export function HistoryPage() {
  const scanHistory = [
    { 
      id: 1,
      date: "March 5, 2026", 
      score: 86, 
      skinType: "Combination",
      change: +4,
      concerns: ["Hydration", "Fine Lines"],
      time: "10:30 AM"
    },
    { 
      id: 2,
      date: "February 28, 2026", 
      score: 82, 
      skinType: "Combination",
      change: +3,
      concerns: ["Dullness", "Large Pores"],
      time: "2:15 PM"
    },
    { 
      id: 3,
      date: "February 15, 2026", 
      score: 79, 
      skinType: "Combination",
      change: -2,
      concerns: ["Texture", "Hydration"],
      time: "9:45 AM"
    },
    { 
      id: 4,
      date: "February 1, 2026", 
      score: 81, 
      skinType: "Combination",
      change: +5,
      concerns: ["Fine Lines", "Brightness"],
      time: "11:20 AM"
    },
  ];

  const averageScore = Math.round(scanHistory.reduce((acc, scan) => acc + scan.score, 0) / scanHistory.length);
  const totalScans = scanHistory.length + 4;
  const latestScore = scanHistory[0].score;
  const improvement = latestScore - scanHistory[scanHistory.length - 1].score;

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardSidebar />
      
      <div className="ml-64">
        <DashboardTopBar 
          title="Analysis History" 
          subtitle="Track your skin health journey"
          showBackButton={true}
          backPath="/dashboard"
        />
        
        <main className="p-8">
          {/* Stats Overview */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="p-6 border-0 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Total Analyses</span>
                  <Calendar className="w-5 h-5 text-purple-500" />
                </div>
                <p className="text-3xl font-bold text-gray-900">{totalScans}</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-6 border-0 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Current Health Score</span>
                  <Eye className="w-5 h-5 text-blue-500" />
                </div>
                <p className="text-3xl font-bold text-blue-600">{latestScore}%</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="p-6 border-0 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Average Health Score</span>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-3xl font-bold text-green-600">{averageScore}%</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="p-6 border-0 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Skin Improvement</span>
                  {improvement >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <p className={`text-3xl font-bold ${improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {improvement >= 0 ? '+' : ''}{improvement}%
                </p>
              </Card>
            </motion.div>
          </div>

          {/* History List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Complete Analysis History</h2>
              <Link to="/scan">
                <Button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:opacity-90">
                  New Skin Analysis
                </Button>
              </Link>
            </div>

            <Card className="border-0 shadow-md">
              <div className="divide-y divide-gray-200">
                {scanHistory.map((scan, index) => (
                  <div
                    key={scan.id}
                    className="p-5 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      {/* Date & Time */}
                      <div className="flex items-center gap-4 flex-1 min-w-[200px]">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <Activity className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{scan.date}</div>
                          <p className="text-sm text-gray-500">{scan.time}</p>
                        </div>
                      </div>

                      {/* Concerns */}
                      <div className="flex-1 min-w-[200px]">
                        <p className="text-sm text-gray-600 mb-1">Skin Concerns Detected</p>
                        <div className="flex gap-2 flex-wrap">
                          {scan.concerns.map((concern, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded-full"
                            >
                              {concern}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Score */}
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold text-purple-600">
                            {scan.score}%
                          </p>
                          {scan.change !== 0 && (
                            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              scan.change > 0 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-red-100 text-red-700'
                            }`}>
                              {scan.change > 0 ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : (
                                <TrendingDown className="w-3 h-3" />
                              )}
                              {Math.abs(scan.change)}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* View Button */}
                      <Link to="/analysis-results">
                        <Button variant="outline" size="sm" className="gap-2">
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
