import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { FeatureCard } from "../components/FeatureCard";
import { Link } from "react-router-dom";
import { Sparkles, Camera, Target, Trophy, ArrowRight } from "lucide-react";

export function LandingPage() {
  const features = [
    {
      icon: Camera,
      title: "AI Skin Detection",
      description: "Advanced AI technology analyzes your facial skin to detect issues, texture, and overall condition with precision.",
      gradient: "from-pink-400 to-rose-500",
    },
    {
      icon: Target,
      title: "Personalized Cream Recommendation",
      description: "Get customized face cream suggestions tailored specifically to your unique skin type and concerns.",
      gradient: "from-purple-400 to-violet-500",
    },
    {
      icon: Trophy,
      title: "Skin Score Analysis",
      description: "Receive a comprehensive skin health score with detailed insights into areas for improvement.",
      gradient: "from-blue-400 to-cyan-500",
    },
    {
      icon: Sparkles,
      title: "Skin Type Identification",
      description: "Accurately identify whether you have dry, oily, normal, or combination skin for better care.",
      gradient: "from-pink-400 via-purple-400 to-blue-400",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,182,193,0.15),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(221,160,221,0.15),transparent_50%)] -z-10" />
        
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-purple-200 mb-6"
              >
                <Sparkles className="w-4 h-4 text-purple-500" />
                <span className="text-sm text-purple-700">Powered by Advanced AI</span>
              </motion.div>

              <h1 className="text-6xl lg:text-7xl mb-6 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                AI Powered Skincare Analysis
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Discover your perfect skincare routine with our AI-powered face scanning technology. 
                Get personalized cream recommendations based on your unique skin type and health score.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/login">
                  <Button size="lg" className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90 text-lg px-8 py-6">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 rounded-3xl blur-3xl opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1644222643716-38f3b2828de6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNraW5jYXJlJTIwbmF0dXJhbCUyMGJlYXV0eXxlbnwxfHx8fDE3NzI2ODMzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Skincare" 
                className="relative rounded-3xl shadow-2xl w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform provides comprehensive skin analysis and personalized recommendations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                gradient={feature.gradient}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)] -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="container mx-auto max-w-4xl text-center text-white"
        >
          <h2 className="text-5xl mb-6">Ready to Transform Your Skin?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users who have discovered their perfect skincare routine with Glow AI
          </p>
          <Link to="/login">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-50 text-lg px-10 py-6">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
