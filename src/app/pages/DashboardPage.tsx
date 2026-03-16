import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router";
import { Activity, CheckCircle2, Calendar, Sparkles } from "lucide-react";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { DashboardTopBar } from "../components/DashboardTopBar";
import { useState, useEffect } from "react";
import api from "../../api";

export function DashboardPage() {
  const [userName, setUserName] = useState<string>("");
  const [recentTests, setRecentTests] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total_analyses: 0,
    latest_score: 0,
    latest_date: "..."
  });

  useEffect(() => {
    const updateName = () => {
      const storedName = localStorage.getItem("full_name");
      if (storedName) setUserName(storedName);
    };
    
    updateName();
    window.addEventListener("profileUpdated", updateName);

    const user_id = localStorage.getItem("user_id");

    if (user_id) {
      // 1. Fetch aggregate stats
      api.getDashboardStats(user_id)
        .then((data: any) => {
          if (data.status === "success") {
            setStats({
              total_analyses: data.total_analyses,
              latest_score: data.latest_score,
              latest_date: data.latest_date
            });
          }
        })
        .catch(console.error);

      // 2. Fetch full history for the list
      api.getHistory(user_id)
        .then((data: any) => {
          if (data.status === "success" && data.results) {
            setRecentTests(data.results);
          }
        })
        .catch((e) => console.error(e));
    }

    return () => window.removeEventListener("profileUpdated", updateName);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardSidebar />
      
      <div className="ml-64">
        <DashboardTopBar 
          title="Dashboard" 
          subtitle={`Welcome back, ${userName}!`}
          showBackButton={false}
        />
        
        <main className="p-8">
          {/* Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-r from-purple-600 via-purple-500 to-teal-400 p-8 md:p-12">
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  Analyze Your Skin Health
                </h2>
                <p className="text-purple-100 mb-6 text-lg">
                  Get personalized skincare insights with AI-powered facial analysis.
                </p>
                <Link to="/scan">
                  <Button 
                    size="lg"
                    className="bg-white text-purple-600 hover:bg-gray-50 font-semibold px-8"
                  >
                    Start Analysis
                  </Button>
                </Link>
              </div>
              
              {/* Decorative Icon */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20">
                <Sparkles className="w-32 h-32 md:w-48 md:h-48 text-white" />
              </div>
            </Card>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Total Tests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                    <Activity className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                    {stats.total_analyses} total
                  </span>
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-1">{stats.total_analyses}</h3>
                <p className="text-sm text-gray-600">Skin Analyses Completed</p>
              </Card>
            </motion.div>

            {/* Latest Percentage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded">
                    Healthy
                  </span>
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-1">{stats.latest_score}%</h3>
                <p className="text-sm text-gray-600 mb-3">Current Skin Health Score</p>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full transition-all"
                    style={{ width: `${stats.latest_score}%` }}
                  />
                </div>
              </Card>
            </motion.div>

            {/* Last Assessment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-xs font-medium text-teal-700 bg-teal-50 px-2 py-1 rounded">
                    Recent
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.latest_date}</h3>
                <p className="text-sm text-gray-600">Last Skin Analysis</p>
              </Card>
            </motion.div>
          </div>

          {/* Recent Tests Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent Skin Analyses</h2>
              <Link to="/history">
                <Button variant="link" className="text-purple-600 hover:text-purple-700">
                  View All →
                </Button>
              </Link>
            </div>

            <Card className="border-0 shadow-md">
              <div className="divide-y divide-gray-200">
                {recentTests.map((test, index) => (
                  <div 
                    key={index}
                    className="p-5 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <Activity className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{test.date}</p>
                          <p className="text-sm text-gray-500">
                            Main Concerns: {test.concerns.join(", ")}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-purple-600">{test.score}%</span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            test.status === "Excellent" 
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}>
                            {test.status}
                          </span>
                        </div>
                      </div>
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
