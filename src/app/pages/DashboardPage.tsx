import { motion } from "motion/react";
import { useState, useEffect } from "react";
import api from "../../api";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { Scan, ShoppingBag, TrendingUp, Loader2, Sparkles } from "lucide-react";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { DashboardTopBar } from "../components/DashboardTopBar";
import ceraveMoisturizer from "../../assets/cerave_moisturizer.png";
import olayCream from "../../assets/olay_cream.png";

export function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const userId = localStorage.getItem("user_id");
    if (!userId) {
      setError("User not logged in");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const data = await api.getHomeScreen(userId);
        if (data.status === "success") {
          setDashboardData(data);
        } else {
          setError(data.message || "Failed to fetch dashboard data");
        }
      } catch (err: any) {
        setError(err.message || "Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const userName = dashboardData?.user?.name || localStorage.getItem("user_name") || "User";
  
  const currentAnalysis = dashboardData?.latest_analysis || dashboardData?.latest_survey;
  const currentScore = currentAnalysis?.score ?? 0;
  const analysisType = currentAnalysis?.type || (dashboardData?.latest_survey ? "Survey" : "Score");
  const weeklyChange = 0;
  
  // Dynamic Top Products based on latest analysis
  const topProducts = dashboardData?.latest_analysis?.product 
    ? [
        { 
          name: dashboardData.latest_analysis.product, 
          brand: "AI Recommended",
          price: "Best Match",
          match: 96,
          image: ceraveMoisturizer, // Fallback image
          icon: "⭐"
        },
        { 
          name: "Gentle Skin Cleanser", 
          brand: "by Cetaphil",
          price: 15,
          match: 94,
          image: olayCream,
          icon: "💧"
        },
      ]
    : [
        { 
          name: "HydraGlow Moisturizer", 
          brand: "by SkinLux",
          price: 45,
          match: 95,
          image: ceraveMoisturizer,
          icon: "💧"
        },
        { 
          name: "Radiance Renewal Cream", 
          brand: "by DermaLux",
          price: 52,
          match: 94,
          image: olayCream,
          icon: "💧"
        },
      ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-purple-600" />
      </div>
    );
  }

  if (error && !dashboardData) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
        <Card className="p-8 max-w-md w-full">
          <p className="text-red-500 mb-6 text-lg font-medium">{error}</p>
          <Link to="/login">
            <Button className="bg-purple-600 hover:bg-purple-700">Go to Login</Button>
          </Link>
        </Card>
      </div>
    );
  }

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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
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
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20">
                <Sparkles className="w-32 h-32 md:w-48 md:h-48 text-white" />
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6"
          >
            <Card className="p-6 border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm text-gray-600">Latest Skin Score</p>
                    <span className="text-[10px] font-bold bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {analysisType}
                    </span>
                  </div>
                  <h3 className="text-5xl font-bold text-gray-900">{currentScore}<span className="text-2xl text-gray-500">/100</span></h3>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 font-semibold">+{weeklyChange} today</span>
                  </div>
                  <Link to="/results" state={{ analysis: currentAnalysis }}>
                    <Button variant="link" className="text-purple-600 hover:text-purple-700 p-0 h-auto">
                      View Results →
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link to="/scan">
                <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-all cursor-pointer group bg-white text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Scan className="w-8 h-8 text-purple-600" />
                  </div>
                  <p className="font-semibold text-gray-900">Skin Analysis</p>
                </Card>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <Link to="/recommendations">
                <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-all cursor-pointer group bg-white text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <ShoppingBag className="w-8 h-8 text-purple-600" />
                  </div>
                  <p className="font-semibold text-gray-900">Recommendations</p>
                </Card>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Your Top Match</h2>
              <Link to="/recommendations">
                <Button variant="link" className="text-purple-600 hover:text-purple-700 p-0 h-auto">
                  View All →
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                >
                  <Card className="p-5 border-0 shadow-md hover:shadow-lg transition-shadow bg-white">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center flex-shrink-0 overflow-hidden border border-purple-100 shadow-inner">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="mb-1">
                          <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-1 rounded">
                            {product.match}% MATCH
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-1">{product.brand}</p>
                        <p className="text-lg font-bold text-gray-900">${product.price}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}