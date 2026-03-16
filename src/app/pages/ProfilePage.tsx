import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useNavigate } from "react-router";
import { User, Calendar, Settings, LogOut, Camera } from "lucide-react";
import { toast } from "sonner";
import api from "../../api";

export function ProfilePage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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

  const userInitials = name
    ? name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
    : "U";

  const scanHistory = [
    { date: "March 5, 2026", score: 78, skinType: "Combination", trend: "+4" },
    { date: "February 28, 2026", score: 74, skinType: "Combination", trend: "+3" },
    { date: "February 15, 2026", score: 71, skinType: "Combination", trend: "+2" },
    { date: "February 1, 2026", score: 69, skinType: "Combination", trend: "+5" },
    { date: "January 20, 2026", score: 64, skinType: "Dry", trend: "-" },
  ];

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
        toast.success("Profile updated successfully!");
        localStorage.setItem("full_name", name);
        localStorage.setItem("email", email);
        window.dispatchEvent(new Event("profileUpdated"));
      } else {
        toast.error(res.message || "Failed to update profile");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 -z-10" />
      
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl mb-8">Profile</h1>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-6 border-0 shadow-xl bg-white/70 backdrop-blur-sm">
              <div className="text-center mb-6">
                <div className="relative inline-block mb-4">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src="https://images.unsplash.com/photo-1644222643716-38f3b2828de6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNraW5jYXJlJTIwbmF0dXJhbCUyMGJlYXV0eXxlbnwxfHx8fDE3NzI2ODMzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
                    <AvatarFallback>{userInitials}</AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white shadow-lg hover:opacity-90">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="text-xl mb-1">{name}</h2>
                <p className="text-sm text-gray-600">{email}</p>
              </div>

              <Separator className="my-6" />

              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-50">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-gray-600">Member Since</p>
                    <p className="font-medium">January 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-pink-50">
                  <Camera className="w-5 h-5 text-pink-600" />
                  <div>
                    <p className="text-sm text-gray-600">Total Scans</p>
                    <p className="font-medium">5 analyses</p>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-6 text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="p-6 border-0 shadow-xl bg-white/70 backdrop-blur-sm">
              <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="profile">
                    <User className="w-4 h-4 mr-2" />
                    Profile Details
                  </TabsTrigger>
                  <TabsTrigger value="history">
                    <Calendar className="w-4 h-4 mr-2" />
                    Scan History
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-6">
                  <div>
                    <h3 className="text-xl mb-4">Personal Information</h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="h-12"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-12"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-xl mb-4">Skin Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50">
                        <p className="text-sm text-gray-600 mb-1">Current Skin Type</p>
                        <p className="text-lg font-medium text-purple-700">Combination</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50">
                        <p className="text-sm text-gray-600 mb-1">Latest Score</p>
                        <p className="text-lg font-medium text-blue-700">78/100</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:opacity-90"
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    {loading ? "Saving..." : "Save Changes"}
                  </Button>
                </TabsContent>

                <TabsContent value="history">
                  <div>
                    <h3 className="text-xl mb-4">Analysis History</h3>
                    <div className="space-y-3">
                      {scanHistory.map((scan, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white border border-gray-100 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 flex items-center justify-center">
                                <Calendar className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <p className="font-medium">{scan.date}</p>
                                <p className="text-sm text-gray-600">{scan.skinType}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-medium bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                                {scan.score}
                              </p>
                              {scan.trend !== "-" && (
                                <p className="text-sm text-green-600">+{scan.trend} points</p>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
