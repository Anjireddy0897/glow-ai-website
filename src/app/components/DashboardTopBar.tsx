import { ArrowLeft, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

interface DashboardTopBarProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backPath?: string;
}

export function DashboardTopBar({ title, subtitle, showBackButton = false, backPath }: DashboardTopBarProps) {
  const navigate = useNavigate();
  const [userName, setUserName] = useState(localStorage.getItem("user_name") || "User");
  
  useEffect(() => {
    // Refresh name when component mounts
    const name = localStorage.getItem("user_name");
    if (name) setUserName(name);

    // Listen for local storage changes from other components/pages
    const handleStorageChange = () => {
      const updatedName = localStorage.getItem("user_name");
      if (updatedName) setUserName(updatedName);
    };

    window.addEventListener("storage", handleStorageChange);
    // Also listen for a custom event in case of same-tab updates
    window.addEventListener("profileUpdate", handleStorageChange);
    
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("profileUpdate", handleStorageChange);
    };
  }, []);

  const userInitials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2) || "U";

  const handleBack = () => {
    if (backPath) {
      navigate(backPath);
    } else {
      navigate(-1);
    }
  };

  const handleHome = () => {
    navigate("/dashboard");
  };

  return (
    <div className="bg-white border-b border-gray-200 px-8 py-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {showBackButton && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleHome}
            className="flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            Dashboard
          </Button>
        </div>

        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => navigate("/settings?view=profile")}
        >
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">{userName}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold">
            {userInitials}
          </div>
        </div>
      </div>
      
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}
