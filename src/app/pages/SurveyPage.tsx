import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Progress } from "../components/ui/progress";
import { useNavigate } from "react-router";
import { Check, ArrowLeft, Home } from "lucide-react";
import { toast } from "sonner";
import api from "../../api";

interface SurveyData {
  skinType: string;
  concerns: string[];
  sensitivity: string;
  climate: string;
  ingredients: string[];
  allergies: string[];
}

export function SurveyPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [surveyData, setSurveyData] = useState<SurveyData>({
    skinType: "",
    concerns: [],
    sensitivity: "",
    climate: "",
    ingredients: [],
    allergies: [],
  });

  const totalSteps = 6;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const steps = [
    {
      title: "What's your skin type?",
      subtitle: "Select the option that best describes your skin",
      type: "single",
      options: [
        { label: "Dry", subtitle: "Flaky, tight skin" },
        { label: "Oily", subtitle: "Shiny, large pores" },
        { label: "Combination", subtitle: "Oily T-zone, dry cheeks" },
        { label: "Normal", subtitle: "Balanced skin" },
        { label: "Sensitive", subtitle: "Easily irritated" },
      ],
      field: "skinType" as keyof SurveyData,
    },
    {
      title: "Skin Concerns",
      subtitle: "Tell us what skin issues you want to address",
      type: "multiple",
      options: [
        { label: "Wrinkles", subtitle: "" },
        { label: "Dullness", subtitle: "" },
        { label: "Large Pores", subtitle: "" },
        { label: "Uneven Texture", subtitle: "" },
        { label: "Dark Circles", subtitle: "" },
        { label: "Fine Lines", subtitle: "" },
      ],
      field: "concerns" as keyof SurveyData,
    },
    {
      title: "Skin Sensitivity",
      subtitle: "How does your skin typically react?",
      type: "single",
      options: [
        { label: "High Sensitivity", subtitle: "Reacts easily to products" },
        { label: "Slightly Sensitive", subtitle: "Occasional irritation" },
        { label: "Moderately Sensitive", subtitle: "Selective reactions" },
        { label: "Non-Sensitive", subtitle: "Tolerates most products" },
      ],
      field: "sensitivity" as keyof SurveyData,
    },
    {
      title: "Climate & Location",
      subtitle: "Tell us where you live and your climate",
      type: "single",
      options: [
        { label: "Humid", subtitle: "Warm and humid" },
        { label: "Tropical", subtitle: "Hot, wet climate" },
        { label: "Dry", subtitle: "Low humidity, arid" },
        { label: "Temperate", subtitle: "Moderate climate" },
        { label: "Cold", subtitle: "Cold, dry winters" },
      ],
      field: "climate" as keyof SurveyData,
    },
    {
      title: "Ingredient Preferences",
      subtitle: "What ingredients do you prefer?",
      type: "multiple",
      options: [
        { label: "Natural/Organic", subtitle: "" },
        { label: "Vegan", subtitle: "" },
        { label: "Cruelty-Free", subtitle: "" },
        { label: "Fragrance-Free", subtitle: "" },
        { label: "Paraben-Free", subtitle: "" },
        { label: "Organic", subtitle: "" },
        { label: "Hypoallergenic", subtitle: "" },
      ],
      field: "ingredients" as keyof SurveyData,
    },
    {
      title: "Allergies & Restrictions",
      subtitle: "Any ingredients you want to avoid?",
      type: "multiple",
      options: [
        { label: "Fragrance", subtitle: "" },
        { label: "Nuts", subtitle: "" },
        { label: "Gluten", subtitle: "" },
        { label: "Soy", subtitle: "" },
        { label: "Retinol", subtitle: "" },
        { label: "Alcohol", subtitle: "" },
        { label: "Essential Oils", subtitle: "" },
        { label: "Gluten-Free Products", subtitle: "" },
        { label: "No Known Allergies", subtitle: "" },
      ],
      field: "allergies" as keyof SurveyData,
    },
  ];

  const currentStepData = steps[currentStep];

  const handleSelect = (option: string) => {
    const field = currentStepData.field;
    
    if (currentStepData.type === "single") {
      setSurveyData({ ...surveyData, [field]: option });
    } else {
      const currentValues = surveyData[field] as string[];
      if (currentValues.includes(option)) {
        setSurveyData({
          ...surveyData,
          [field]: currentValues.filter((item) => item !== option),
        });
      } else {
        setSurveyData({
          ...surveyData,
          [field]: [...currentValues, option],
        });
      }
    }
  };

  const isSelected = (option: string) => {
    const field = currentStepData.field;
    if (currentStepData.type === "single") {
      return surveyData[field] === option;
    } else {
      const values = surveyData[field] as string[];
      return values.includes(option);
    }
  };

  const canContinue = () => {
    const field = currentStepData.field;
    if (currentStepData.type === "single") {
      return surveyData[field] !== "";
    } else {
      const values = surveyData[field];
      return Array.isArray(values) && values.length > 0;
    }
  };

  const handleContinue = async () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      toast.loading("Submitting survey...");
      try {
        const user_id = localStorage.getItem("user_id");
        // backend expects snake_case field names; map our camelCase state accordingly
        const payload = {
          user_id,
          skin_type: surveyData.skinType,
          concerns: surveyData.concerns,
          sensitivity: surveyData.sensitivity,
          climate: surveyData.climate,
          ingredients: surveyData.ingredients,
          allergies: surveyData.allergies,
        };
        const resp = await api.submitSurvey(payload);
        toast.dismiss();
        if (resp.status === "success") {
          toast.success("Survey submitted!");
          // backend returns skin_score, so pass it along
          navigate("/survey-results", { state: { skin_score: resp.skin_score } });
        } else {
          toast.error(resp.message || "Unable to submit survey");
        }
      } catch (err: any) {
        toast.dismiss();
        console.error(err);
        toast.error(err.message || "Server error");
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6">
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

        {/* Progress Bar */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-medium text-gray-600">
              Step {currentStep + 1} of {totalSteps}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-blue-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 sm:p-8 border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-gray-400 uppercase tracking-wide">Glow AI Survey</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-900">{currentStepData.title}</h1>
                <p className="text-sm text-gray-500">{currentStepData.subtitle}</p>
              </div>

              {/* Options */}
              <div className="space-y-2.5 mb-6">
                {currentStepData.options.map((option, index) => {
                  const selected = isSelected(option.label);
                  
                  return (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      onClick={() => handleSelect(option.label)}
                      className={`w-full p-4 rounded-lg border transition-all text-left ${
                        selected
                          ? "border-blue-500 bg-blue-50 shadow-sm"
                          : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className={`font-medium ${selected ? 'text-blue-700' : 'text-gray-900'}`}>
                            {option.label}
                          </div>
                          {option.subtitle && (
                            <div className="text-xs text-gray-500 mt-0.5">
                              {option.subtitle}
                            </div>
                          )}
                        </div>
                        
                        {/* Checkbox/Radio indicator */}
                        <div
                          className={`flex-shrink-0 w-5 h-5 ${currentStepData.type === 'single' ? 'rounded-full' : 'rounded'} border-2 flex items-center justify-center transition-all ${
                            selected
                              ? "border-blue-500 bg-blue-500"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {selected && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {currentStep > 0 && (
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="flex-1 h-12"
                  >
                    Back
                  </Button>
                )}
                <Button
                  onClick={handleContinue}
                  disabled={!canContinue()}
                  className={`${currentStep === 0 ? 'w-full' : 'flex-1'} h-12 bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium`}
                >
                  {currentStep === totalSteps - 1 ? "Complete Survey" : "Continue"}
                </Button>
              </div>

              {/* Skip option for multiple choice */}
              {currentStepData.type === "multiple" && (
                <div className="mt-4 text-center">
                  <button
                    onClick={handleContinue}
                    className="text-sm text-gray-500 hover:text-gray-700 underline"
                  >
                    Skip this step
                  </button>
                </div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
