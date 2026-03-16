import { Link, useLocation, useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Sparkles, User } from "lucide-react";

export function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isLoginPage = location.pathname === "/login";
  const isSurveyPage = location.pathname === "/survey" || location.pathname === "/survey-results";
  const isAnalysisFlow = location.pathname === "/analysis-results" || location.pathname === "/recommendations";
  const isScanPage = location.pathname === "/scan";
  const isDashboardPage = location.pathname === "/dashboard" || 
                          location.pathname === "/history" || 
                          location.pathname === "/settings";

  // Hide header on dashboard pages with sidebar and scan page
  if (isDashboardPage || isScanPage) {
    return null;
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Glow AI
            </span>
          </Link>



          {!isSurveyPage && !isAnalysisFlow && !isHomePage && !isLoginPage && (
            <div className="flex items-center gap-3">
              <Link to="/profile">
                <Button variant="outline" className="gap-2">
                  <User className="w-4 h-4" />
                  Profile
                </Button>
              </Link>
              {/* logout button */}
              {localStorage.getItem("user_id") && (
                <Button
                  variant="outline"
                  className="gap-2"
                  onClick={() => {
                    localStorage.removeItem("user_id");
                    localStorage.removeItem("full_name");
                    window.location.href = "/login";
                  }}
                >
                  Logout
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
