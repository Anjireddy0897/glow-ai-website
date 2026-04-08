import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { Star, ArrowLeft, Home, TrendingUp } from "lucide-react";

export function RecommendationsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const analysis = location.state?.analysis;

  // Use detecting issue from analysis or default to general
  const issueRaw = (analysis?.detected_issue || "general").toLowerCase();
  const issueClean = issueRaw.replace("_", " ");
  
  // High-Quality Product Match Logic
  const getMatches = (issue: string) => {
    // Standard base product shown in user's screenshot
    const cetaphil = {
      name: "Gentle Skin Cleanser",
      brand: "Cetaphil",
      rating: 4.8,
      price: "$15",
      match: 96,
      isTopMatch: true,
      image: "https://api.iconify.design/solar:bottle-line-duotone.svg?color=%233b82f6"
    };

    if (issue.includes("acne") || issue.includes("pimple")) {
      return [
        cetaphil,
        {
          name: "Benzoyl Peroxide 2.5% Gel",
          brand: "Generic Acne Solution",
          rating: 4.6,
          price: "$12",
          match: 92,
          isTopMatch: false,
          image: "https://api.iconify.design/solar:bottle-line-duotone.svg?color=%23f43f5e"
        }
      ];
    } else if (issue.includes("pigmentation") || issue.includes("dark spots")) {
      return [
        {
          name: "Brightening Vitamin C Serum",
          brand: "DermaGlow",
          rating: 4.7,
          price: "$28",
          match: 94,
          isTopMatch: true,
          image: "https://api.iconify.design/solar:bottle-line-duotone.svg?color=%23f59e0b"
        },
        cetaphil
      ];
    } else if (issue.includes("dark circle")) {
      return [
        {
          name: "Caffeine Eye Serum",
          brand: "The Ordinary",
          rating: 4.5,
          price: "$9",
          match: 93,
          isTopMatch: true,
          image: "https://api.iconify.design/solar:bottle-line-duotone.svg?color=%233b82f6"
        },
        cetaphil
      ];
    } else if (issue.includes("wrinkle") || issue.includes("aging")) {
      return [
        {
          name: "Resurfacing Retinol Serum",
          brand: "CeraVe Pro",
          rating: 4.9,
          price: "$20",
          match: 95,
          isTopMatch: true,
          image: "https://api.iconify.design/solar:bottle-line-duotone.svg?color=%238b5cf6"
        },
        cetaphil
      ];
    } else if (issue.includes("redness") || issue.includes("sensitivity")) {
      return [
        {
          name: "Calming Recovery Cream",
          brand: "La Roche-Posay",
          rating: 4.7,
          price: "$24",
          match: 91,
          isTopMatch: true,
          image: "https://api.iconify.design/solar:bottle-line-duotone.svg?color=%2310b981"
        },
        cetaphil
      ];
    }
    
    // Default Fallback
    return [
      cetaphil,
      {
        name: "Daily Face Lotion",
        brand: "Neutrogena",
        rating: 4.5,
        price: "$14",
        match: 89,
        isTopMatch: false,
        image: "https://api.iconify.design/solar:bottle-line-duotone.svg?color=%233b82f6"
      }
    ];
  };

  const matches = getMatches(issueClean);

  return (
    <div className="min-h-screen bg-white pb-12">
      {/* Top Header */}
      <div className="pt-6 px-6 flex items-center justify-between h-16">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
          <span className="text-sm font-extrabold uppercase tracking-tight">Back</span>
        </button>
        <button 
          onClick={() => navigate("/dashboard")}
          className="p-2 -mr-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          <Home className="w-6 h-6" />
        </button>
      </div>

      <div className="px-6 max-w-lg mx-auto mt-4 px-4 overflow-y-auto">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-[#111827] mb-1">Your Matches</h1>
          <p className="text-gray-500 text-sm font-medium">Top solutions for your <span className="text-blue-600 font-bold uppercase">{issueClean}</span></p>
        </div>

        {/* Product List */}
        <div className="space-y-5 mb-10">
          {matches.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative p-4 bg-white rounded-3xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.02)] flex gap-5"
            >
              <div className="w-24 h-24 rounded-2xl bg-gray-50 flex items-center justify-center p-4 flex-shrink-0 relative overflow-hidden text-blue-500">
                {product.isTopMatch && (
                  <div className="absolute top-0 left-0 right-0 bg-rose-500 text-white text-[9px] font-black py-1 px-2 uppercase tracking-wide text-center">
                    Top Match
                  </div>
                )}
                {/* Product Image Icon */}
                <img src={product.image} className="w-12 h-12" alt="product icon" />
              </div>

              <div className="flex-1 pt-1">
                <h3 className="text-base font-bold text-gray-900 leading-tight mb-0.5">{product.name}</h3>
                <p className="text-xs text-gray-400 font-bold mb-2 uppercase">{product.brand}</p>
                
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-bold text-gray-800 tracking-tight">{product.rating}</span>
                  </div>
                  <div className="text-sm font-bold text-gray-800 tracking-tight">•</div>
                  <div className="text-sm font-bold text-gray-800 tracking-tight">{product.price}</div>
                </div>

                <div className="flex items-center gap-1.5 pt-1 border-t border-gray-50 mt-1">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm font-bold text-emerald-600">{product.match}% Match</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
        <Button
          onClick={() => navigate("/dashboard")}
          className="w-full h-15 b-full text-lg font-bold bg-[#3b82f6] hover:bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-[0.98] border-none"
        >
          View Full Dashboard
        </Button>
      </div>
    </div>
  );
}
