import { useState } from "react";
import api from "../../api";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { Sparkles, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [ageError, setAgeError] = useState("");
  const [genderError, setGenderError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  // Show/hide password toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const EMAIL_REGEX = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/;
  const NAME_REGEX = /^[A-Za-z ]+$/;
  const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  const validateName = (value: string) => {
    if (!value.trim()) return "Name is required";
    if (!NAME_REGEX.test(value)) return "Only letters allowed";
    return "";
  };

  const validateAge = (value: string) => {
    if (!value.trim()) return "Age is required";
    const ageNum = parseInt(value, 10);
    if (isNaN(ageNum) || ageNum >= 99) return "Age must be less than 99";
    return "";
  };

  const validateGender = (value: string) => {
    if (!value) return "Gender is required";
    return "";
  };

  const validateEmail = (value: string) => {
    if (!value.trim()) return "Email is required";
    if (!EMAIL_REGEX.test(value)) return "Enter a valid email";
    return "";
  };

  const validatePassword = (value: string) => {
    if (!value.trim()) return "Password is required";
    if (!PASSWORD_REGEX.test(value)) 
      return "Must have uppercase, lowercase, number & special character (@$!%*?&)";
    return "";
  };

  const validateConfirmPassword = (value: string) => {
    if (!value.trim()) return "Confirm password is required";
    if (value !== password) return "Passwords do not match";
    return "";
  };

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      // LOGIN VALIDATION
      const emailValidation = validateEmail(email);
      const passwordValidation = validatePassword(password);

      setEmailError(emailValidation);
      setPasswordError(passwordValidation);

      if (emailValidation || passwordValidation) {
        return;
      }

      // LOGIN
      try {
        const data = await api.login(email, password);
        if (data.status === "success") {
          toast.success("Logged in successfully!");
          if (data.user_id) {
            localStorage.setItem("user_id", String(data.user_id));
            localStorage.setItem("user_name", data.full_name || "User");
            localStorage.setItem("user_email", data.email || email);
          }
          navigate("/dashboard");
        } else {
          toast.error(data.message || "Login failed");
        }
      } catch (err: any) {
        toast.error(err.message || "Server error. Please try again later.");
      }
    } else {
      // REGISTER VALIDATION
      const nameValidation = validateName(name);
      const ageValidation = validateAge(age);
      const genderValidation = validateGender(gender);
      const emailValidation = validateEmail(email);
      const passwordValidation = validatePassword(password);
      const confirmValidation = validateConfirmPassword(confirmPassword);

      setNameError(nameValidation);
      setAgeError(ageValidation);
      setGenderError(genderValidation);
      setEmailError(emailValidation);
      setPasswordError(passwordValidation);
      setConfirmPasswordError(confirmValidation);

      if (
        nameValidation ||
        ageValidation ||
        genderValidation ||
        emailValidation ||
        passwordValidation ||
        confirmValidation
      ) {
        return;
      }

      // REGISTER
      try {
        const data = await api.register(
          email,
          password,
          confirmPassword,
          name,
          age,
          gender
        );
        if (data.status === "success") {
          toast.success("Account created successfully!");
          if (data.user_id) {
            localStorage.setItem("user_id", String(data.user_id));
            localStorage.setItem("user_name", name);
            localStorage.setItem("user_email", email);
          }
          navigate("/dashboard");
        } else if (data.errors) {
          const firstError = Object.values(data.errors)[0];
          toast.error(firstError as string);
        } else {
          toast.error(data.message || "Registration failed");
        }
      } catch (err: any) {
        toast.error(err.message || "Server error. Please try again later.");
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 -z-10" />
      
      {/* Logo Header */}
      <div className="absolute top-6 left-6 flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
        <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
          Glow AI
        </span>
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 rounded-3xl blur-3xl opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop" 
                alt="Skincare Routine" 
                className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                  <h3 className="text-xl">Join Glow AI</h3>
                </div>
                <p className="text-gray-600">
                  Discover personalized skincare solutions powered by advanced AI technology
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 shadow-xl border-0 bg-white/70 backdrop-blur-sm">
              <div className="text-center mb-10">
                <h2 className="text-4xl font-bold mb-3 text-gray-900">
                  {isLogin ? "Welcome Back" : "Create Account"}
                </h2>
                <p className="text-gray-500 text-lg">
                  {isLogin ? "Log in to access your skincare dashboard" : "Start your journey to healthier skin"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => {
                        const value = e.target.value;
                        setName(value);
                        setNameError(validateName(value));
                      }}
                      required
                      className={`h-14 rounded-xl border-0 bg-[#EEF4FF] focus-visible:ring-purple-200 ${nameError ? "ring-2 ring-destructive" : ""}`}
                      aria-invalid={Boolean(nameError)}
                      aria-describedby="name-error"
                    />
                    {nameError && (
                      <p id="name-error" className="text-sm text-destructive">
                        {nameError}
                      </p>
                    )}
                  </div>
                )}

                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter your age"
                      value={age}
                      onChange={(e) => {
                        const value = e.target.value;
                        setAge(value);
                        setAgeError(validateAge(value));
                      }}
                      required
                      className={`h-14 rounded-xl border-0 bg-[#EEF4FF] focus-visible:ring-purple-200 ${ageError ? "ring-2 ring-destructive" : ""}`}
                      aria-invalid={Boolean(ageError)}
                      aria-describedby="age-error"
                    />
                    {ageError && (
                      <p id="age-error" className="text-sm text-destructive">
                        {ageError}
                      </p>
                    )}
                  </div>
                )}

                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <select 
                      id="gender"
                      value={gender}
                      onChange={(e) => {
                        const value = e.target.value;
                        setGender(value);
                        setGenderError(validateGender(value));
                      }}
                      required
                      className={`w-full h-14 px-3 rounded-xl border-0 bg-[#EEF4FF] focus:outline-none focus:ring-2 focus:ring-purple-200 ${
                        genderError ? "ring-2 ring-destructive" : ""
                      }`}
                      aria-invalid={Boolean(genderError)}
                      aria-describedby="gender-error"
                    >
                      <option value="">Select your gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Non-binary">Non-binary</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                    {genderError && (
                      <p id="gender-error" className="text-sm text-destructive">
                        {genderError}
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {
                      const value = e.target.value;
                      setEmail(value);
                      setEmailError(validateEmail(value));
                    }}
                    required
                    className={`h-14 rounded-xl border-0 bg-[#EEF4FF] focus-visible:ring-purple-200 ${emailError ? "ring-2 ring-destructive" : ""}`}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby="email-error"
                  />
                  {emailError && (
                    <p id="email-error" className="text-sm text-destructive">
                      {emailError}
                    </p>
                  )}
                </div>


                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => {
                        const value = e.target.value;
                        setPassword(value);
                        setPasswordError(validatePassword(value));
                      }}
                      required
                      className={`h-14 rounded-xl border-0 bg-[#EEF4FF] focus-visible:ring-purple-200 pr-12 ${passwordError ? "ring-2 ring-destructive" : ""}`}
                      aria-invalid={Boolean(passwordError)}
                      aria-describedby="password-error"
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {passwordError && (
                    <p id="password-error" className="text-sm text-destructive">
                      {passwordError}
                    </p>
                  )}
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => {
                          const value = e.target.value;
                          setConfirmPassword(value);
                          setConfirmPasswordError(validateConfirmPassword(value));
                        }}
                        required
                        className={`h-12 pr-10 ${confirmPasswordError ? "border-destructive focus-visible:ring-destructive" : ""}`}
                        aria-invalid={Boolean(confirmPasswordError)}
                        aria-describedby="confirm-password-error"
                      />
                      <button
                        type="button"
                        tabIndex={-1}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {confirmPasswordError && (
                      <p id="confirm-password-error" className="text-sm text-destructive">
                        {confirmPasswordError}
                      </p>
                    )}
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full h-14 rounded-xl text-lg font-semibold bg-gradient-to-r from-[#FF4EB8] via-[#A855F7] to-[#3B82F6] hover:opacity-90 shadow-lg"
                >
                  {isLogin ? "Log In" : "Create Account"}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <button
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-purple-600 hover:text-purple-700 font-medium"
                  >
                    {isLogin ? "Sign Up" : "Log In"}
                  </button>
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}