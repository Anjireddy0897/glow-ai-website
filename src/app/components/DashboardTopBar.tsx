import { ArrowLeft, Home } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";

interface DashboardTopBarProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backPath?: string;
}

export function DashboardTopBar({ title, subtitle, showBackButton = false, backPath }: DashboardTopBarProps) {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Sarah Johnson");

  useEffect(() => {
    const updateName = () => {
      const storedName = localStorage.getItem("full_name");
      if (storedName) setUserName(storedName);
    };
    
    updateName();
    window.addEventListener("profileUpdated", updateName);
    return () => window.removeEventListener("profileUpdated", updateName);
  }, []);

  const userInitials = userName
    ? userName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
    : "U";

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
          onClick={() => navigate("/profile")}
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
