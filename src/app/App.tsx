import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import { Header } from "./components/Header";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { SurveyPage } from "./pages/SurveyPage";
import { SurveyResultsPage } from "./pages/SurveyResultsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ScanPage } from "./pages/ScanPage";
import { AnalysisResultsPage } from "./pages/AnalysisResultsPage";
import { RecommendationsPage } from "./pages/RecommendationsPage";
import { ResultsPage } from "./pages/ResultsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { HistoryPage } from "./pages/HistoryPage";
import { SettingsPage } from "./pages/SettingsPage";
import { Toaster } from "./components/ui/sonner";

// simple guard component using localStorage
function RequireAuth({ children }: { children: JSX.Element }) {
  const user_id = localStorage.getItem("user_id");
  if (!user_id) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/survey" element={<SurveyPage />} />
          <Route path="/survey-results" element={<SurveyResultsPage />} />
          <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
          <Route path="/scan" element={<RequireAuth><ScanPage /></RequireAuth>} />
          <Route path="/analysis-results" element={<RequireAuth><AnalysisResultsPage /></RequireAuth>} />
          <Route path="/recommendations" element={<RequireAuth><RecommendationsPage /></RequireAuth>} />
          <Route path="/results" element={<RequireAuth><ResultsPage /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><ProfilePage /></RequireAuth>} />
          <Route path="/history" element={<RequireAuth><HistoryPage /></RequireAuth>} />
          <Route path="/settings" element={<RequireAuth><SettingsPage /></RequireAuth>} />
        </Routes>
        <Toaster position="top-center" />
      </div>
    </Router>
  );
}
