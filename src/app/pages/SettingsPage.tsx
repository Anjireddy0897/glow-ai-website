import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { 
  User, 
  Mail, 
  Lock, 
  LogOut,
  HelpCircle,
  ChevronRight,
  ArrowLeft,
  Calendar,
  Users,
  MessageCircle,
  FileQuestion,
  Loader2
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useNavigate, useSearchParams } from "react-router-dom";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { DashboardTopBar } from "../components/DashboardTopBar";
import api from "../../api";

type ViewType = "menu" | "profile-info" | "help-support";

export function SettingsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [currentView, setCurrentView] = useState<ViewType>("menu");

  // Check if we should navigate to profile view on load
  useEffect(() => {
    const view = searchParams.get("view");
    if (view === "profile") {
      setCurrentView("profile-info");
    }
  }, [searchParams]);
  
  // Profile form state
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Load profile data
  useEffect(() => {
    const userId = localStorage.getItem("user_id");
    if (!userId) {
      toast.error("Please log in to view your profile");
      navigate("/login");
      return;
    }

    const loadProfile = async () => {
      try {
        const data = await api.getHomeScreen(userId);
        if (data.status === "success" && data.user) {
          setName(data.user.name || "");
          setEmail(data.user.email || "");
          setAge(data.user.age || "");
          setGender(data.user.gender || "");
          
          // Sync with local storage
          localStorage.setItem("user_name", data.user.name || "");
          localStorage.setItem("user_email", data.user.email || "");
          window.dispatchEvent(new Event("profileUpdate"));
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    };

    loadProfile();
  }, [navigate]);

  const handleLogout = () => {
    toast.success("You've been logged out. See you soon!");
    navigate("/");
  };

  const handleSaveProfile = async () => {
    const userId = localStorage.getItem("user_id");
    if (!userId) return;

    setLoading(true);
    try {
      await api.updateProfile(userId, name, email, age, gender);
      
      // Update local storage if name changed
      localStorage.setItem("user_name", name);
      localStorage.setItem("user_email", email);
      
      // Dispatch custom event for immediate UI update
      window.dispatchEvent(new Event("profileUpdate"));
      
      toast.success("Profile updated successfully");
    } catch (err: any) {
      toast.error("Failed to update profile: " + (err.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const handleHelpSupport = () => {
    setCurrentView("help-support");
  };

  // Main menu view
  const renderMenuView = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      {/* Profile Information Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Card 
          className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
          onClick={() => setCurrentView("profile-info")}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Profile Information</h3>
                <p className="text-sm text-gray-600">Manage your personal details</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
          </div>
        </Card>
      </motion.div>

      {/* Help & Support Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card 
          className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
          onClick={handleHelpSupport}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Help & Support</h3>
                <p className="text-sm text-gray-600">Get assistance and FAQs</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-teal-600 group-hover:translate-x-1 transition-all" />
          </div>
        </Card>
      </motion.div>

      {/* Logout Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card 
          className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer group border-red-100"
          onClick={handleLogout}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <LogOut className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-red-700">Logout</h3>
                <p className="text-sm text-gray-600">Sign out of your account</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );

  // Profile Information view
  const renderProfileInfoView = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-6 border-0 shadow-md">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => setCurrentView("menu")}
          className="mb-6 -ml-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Settings
        </Button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
            <User className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
            <p className="text-sm text-gray-600">Update your personal details</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <Label htmlFor="name" className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-500" />
              Full Name
            </Label>
            <Input 
              id="name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="mt-1.5" 
            />
          </div>

          {/* Age */}
          <div>
            <Label htmlFor="age" className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              Age
            </Label>
            <Input 
              id="age" 
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              className="mt-1.5" 
            />
          </div>

          {/* Gender */}
          <div>
            <Label htmlFor="gender" className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-500" />
              Gender
            </Label>
            <select 
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full mt-1.5 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gray-500" />
              Email Address
            </Label>
            <Input 
              id="email" 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="mt-1.5"
            />
          </div>

          {/* Password */}
          <div>
            <Label htmlFor="password" className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-gray-500" />
              Password
            </Label>
            <Input 
              id="password" 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password (leave blank to keep current)"
              className="mt-1.5"
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave blank if you don't want to change your password
            </p>
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <Button 
              onClick={handleSaveProfile}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:opacity-90"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );

  // Help & Support view
  const renderHelpSupportView = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-6 border-0 shadow-md">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => setCurrentView("menu")}
          className="mb-6 -ml-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Settings
        </Button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-teal-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Help & Support</h2>
            <p className="text-sm text-gray-600">Get assistance and FAQs</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Contact Us */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-900">Contact Us</h3>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              For any questions or issues, please reach out to our support team.
            </p>
            <div className="space-y-1 mt-3">
              <p className="text-sm text-gray-700">
                <span className="font-medium">Email:</span> support@glowai.com
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Phone:</span> +1 (800) 555-GLOW
              </p>
            </div>
          </div>

          {/* FAQs */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-teal-50 to-green-50 border border-teal-200">
            <div className="flex items-center gap-2 mb-3">
              <FileQuestion className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-gray-900">Frequently Asked Questions</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-900">How accurate is the AI skin analysis?</p>
                <p className="text-sm text-gray-600 mt-1">
                  Our AI technology is trained on thousands of skin samples and provides highly accurate results for most skin types.
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">How often should I scan my skin?</p>
                <p className="text-sm text-gray-600 mt-1">
                  We recommend scanning your skin once a week to track improvements and adjust your skincare routine.
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Is my data secure?</p>
                <p className="text-sm text-gray-600 mt-1">
                  Yes, all your data is encrypted and stored securely. We never share your personal information with third parties.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Button */}
          <Button 
            className="w-full bg-gradient-to-r from-teal-500 to-green-500 hover:opacity-90"
            onClick={() => toast.info("Opening contact form...")}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Contact Support Team
          </Button>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardSidebar />
      
      <div className="ml-64">
        <DashboardTopBar 
          title="Settings" 
          subtitle="Manage your account and preferences"
          showBackButton={true}
          backPath="/dashboard"
        />
        
        <main className="p-8 max-w-3xl">
          {currentView === "menu" && renderMenuView()}
          {currentView === "profile-info" && renderProfileInfoView()}
          {currentView === "help-support" && renderHelpSupportView()}
        </main>
      </div>
    </div>
  );
}
