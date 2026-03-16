import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ProductCard } from "../components/ProductCard";
import { useNavigate, useLocation } from "react-router";
import { Star, Sparkles, ArrowLeft, Home } from "lucide-react";
import exampleImage from "../../assets/1950cf5e2a6073a460b029994277703e088ff8e9.png";

export function RecommendationsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const result: any = location.state?.result || {};

  const matches = result.recommendation
    ? [
        {
          name: result.recommendation,
          brand: "",
          rating: 0,
          reviews: 0,
          match: 100,
          price: "",
          image: exampleImage,
        },
      ]
    : [
        {
          name: "Hydration Moisturizer",
          brand: "CeraVe",
          rating: 4.7,
          reviews: 1240,
          match: 95,
          price: "$14.99",
          image: exampleImage,
        },
        {
          name: "Advanced Renewal Cream",
          brand: "Olay",
          rating: 4.4,
          reviews: 980,
          match: 88,
          price: "$24.99",
          image: exampleImage,
        },
        {
          name: "Youth Restore Formula",
          brand: "Neutrogena",
          rating: 4.6,
          reviews: 2100,
          match: 85,
          price: "$19.99",
          image: exampleImage,
        },
        {
          name: "Pure Skin Serum",
          brand: "La Roche-Posay",
          rating: 4.3,
          reviews: 756,
          match: 82,
          price: "$29.99",
          image: exampleImage,
        },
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
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-purple-200 mb-4">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-purple-700">AI-Powered Matches</span>
            </div>
            <h1 className="text-3xl mb-2">Your Matches</h1>
            <p className="text-gray-600">Personalized cream recommendations based on your skin analysis</p>
          </div>

          {/* Product Matches */}
          <div className="space-y-4 mb-6">
            {matches.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="p-4 border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-pink-100 to-purple-100 flex-shrink-0 overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center text-4xl">
                        🧴
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h3 className="font-semibold text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-500">{product.brand}</p>
                        </div>
                        {index === 0 && (
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 text-xs">
                            Best Match
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{product.rating}</span>
                          <span className="text-xs text-gray-400">({product.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-xs font-medium text-green-600">{product.match}% Match</span>
                        </div>
                      </div>

                      <p className="text-lg font-bold text-purple-600">{product.price}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => navigate("/dashboard")}
              className="w-full h-14 text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90"
            >
              View Your Dashboard
            </Button>
            <Button
              onClick={() => navigate("/scan")}
              variant="outline"
              className="w-full h-12"
            >
              New Skin Analysis
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
