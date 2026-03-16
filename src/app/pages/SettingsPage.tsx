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
  Users
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useNavigate, useSearchParams } from "react-router";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { DashboardTopBar } from "../components/DashboardTopBar";
import api from "../../api";

type ViewType = "menu" | "profile-info";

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
  const [name, setName] = useState("Sarah Johnson");
  const [age, setAge] = useState("28");
  const [gender, setGender] = useState("Female");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const updateProfileData = () => {
      const storedName = localStorage.getItem("full_name");
      const storedEmail = localStorage.getItem("email");
      if (storedName) setName(storedName);
      if (storedEmail) setEmail(storedEmail);
    };
    updateProfileData();
    window.addEventListener("profileUpdated", updateProfileData);
    return () => window.removeEventListener("profileUpdated", updateProfileData);
  }, []);

  const handleLogout = () => {
    toast.success("You've been logged out. See you soon!");
    navigate("/");
  };

  const handleSaveProfile = async () => {
    const user_id = localStorage.getItem("user_id");
    if (!user_id) {
      toast.error("User not found. Please log in again.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.updateProfile(user_id, name, email);
      if (res.status === "success") {
        toast.success("Profile information updated successfully!");
        localStorage.setItem("full_name", name);
        localStorage.setItem("email", email);
        window.dispatchEvent(new Event("profileUpdated"));
        setCurrentView("menu");
      } else {
        toast.error(res.message || "Failed to update profile");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleHelpSupport = () => {
    toast.info("Help & Support feature coming soon!");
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
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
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
        </main>
      </div>
    </div>
  );
}
