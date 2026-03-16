import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { SkinScoreCircle } from "../components/SkinScoreCircle";
import { ProductCard } from "../components/ProductCard";
import { Link, useNavigate } from "react-router";
import { Save, Share2, Download, CheckCircle, AlertCircle, ArrowLeft, Home } from "lucide-react";
import { toast } from "sonner";

export function ResultsPage() {
  const navigate = useNavigate();
  const analysisResults = {
    skinScore: 78,
    skinType: "Combination",
    concerns: [
      { name: "Hydration", severity: "moderate", icon: AlertCircle },
      { name: "T-Zone Oil", severity: "mild", icon: AlertCircle },
      { name: "Fine Lines", severity: "mild", icon: AlertCircle },
    ],
    strengths: [
      "Good skin elasticity",
      "Minimal blemishes",
      "Even skin tone",
    ],
  };

  const recommendedProduct = {
    name: "Hydrating Balance Cream",
    brand: "Glow Essentials",
    image: "https://images.unsplash.com/photo-1758840742729-c895577c2d91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBwcm9kdWN0cyUyMGxhdmVuZGVyfGVufDF8fHx8MTc3MjY4MzM3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    benefits: ["Deep Hydration", "Oil Control", "Anti-aging"],
    ingredients: ["Hyaluronic Acid", "Niacinamide", "Vitamin E", "Green Tea Extract"],
    matchPercentage: 94,
  };

  const handleSave = () => {
    toast.success("Results saved to your dashboard!");
  };

  const handleShare = () => {
    toast.success("Share link copied to clipboard!");
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 -z-10" />
      
      <div className="container mx-auto max-w-6xl">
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

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl mb-4">Your Skin Analysis Results</h1>
          <p className="text-xl text-gray-600">Based on AI-powered facial analysis</p>
        </motion.div>

        {/* Results Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Skin Score */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-8 text-center border-0 shadow-xl bg-white/70 backdrop-blur-sm h-full">
              <h2 className="text-2xl mb-6">Your Skin Health Score</h2>
              <div className="flex justify-center mb-6">
                <SkinScoreCircle score={analysisResults.skinScore} size={220} />
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-700">Good skin health</span>
              </div>
            </Card>
          </motion.div>

          {/* Skin Type & Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="p-8 border-0 shadow-xl bg-white/70 backdrop-blur-sm h-full">
              <h2 className="text-2xl mb-6">Skin Analysis</h2>
              
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">Skin Type</p>
                <Badge className="text-lg px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                  {analysisResults.skinType}
                </Badge>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Areas of Concern</h3>
                <div className="space-y-3">
                  {analysisResults.concerns.map((concern, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-orange-50">
                      <div className="flex items-center gap-3">
                        <concern.icon className="w-5 h-5 text-orange-500" />
                        <span className="text-gray-900">{concern.name}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {concern.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-3">Strengths</h3>
                <div className="space-y-2">
                  {analysisResults.strengths.map((strength, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-green-50">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-900">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Recommended Product */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl mb-6">Recommended Product</h2>
          <div className="max-w-md mx-auto lg:mx-0">
            <ProductCard {...recommendedProduct} />
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="p-6 border-0 shadow-xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="text-white">
                <h3 className="text-xl mb-1">Save Your Results</h3>
                <p className="opacity-90">Track your progress over time</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="secondary"
                  className="gap-2"
                  onClick={handleShare}
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
                <Button
                  variant="secondary"
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Link to="/dashboard">
                  <Button
                    className="gap-2 bg-white text-purple-600 hover:bg-gray-50"
                    onClick={handleSave}
                  >
                    <Save className="w-4 h-4" />
                    Save to Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
