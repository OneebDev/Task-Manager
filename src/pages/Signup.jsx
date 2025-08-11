import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as Yup from "yup";
import { auth, db } from "../firebase";
import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, Sparkles, Shield, ArrowRight, CheckCircle } from "lucide-react";

function Signup() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const initialValues = {
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
  };
  const signupSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password Cannot be less than 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password is required")
      .oneOf([Yup.ref("password"), null], "Passwords must match"),
  });
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: signupSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const createUser = await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        if (createUser) {
          await sendEmailVerification(auth.currentUser);
          await addDoc(collection(db, "users"), {
            name: values.name,
            email: values.email,
            timestamp: Date.now(),
          });
          toast(
            "Account created successfully! Please check your email for verification.",
            {
              description: "Check your spam folder if you don't see the email.",
            }
          );
          formik.resetForm();
          navigate("/login");
        }
      } catch (error) {
        toast("Error creating account", {
          description: error.message,
        });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 gradient-animation relative overflow-hidden">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl float-animation"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl float-animation" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl float-animation" style={{animationDelay: '4s'}}></div>
        <div className="absolute top-20 left-20 w-32 h-32 bg-cyan-400/20 rounded-full blur-xl float-animation" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-blue-400/20 rounded-full blur-xl float-animation" style={{animationDelay: '3s'}}></div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        <Card className="glass-card border-0 shadow-2xl backdrop-blur-xl">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center mb-6 shadow-2xl pulse-glow">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Create Account
              </CardTitle>
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <CardDescription className="text-cyan-200/80 text-lg">
              Join the Task Manager community
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <form>
              <div className="space-y-5">
                <div className="space-y-3">
                  <Label htmlFor="fullName" className="text-cyan-200 font-semibold text-base flex items-center gap-2">
                    <User className="w-4 h-4 text-cyan-400" />
                    Full Name
                  </Label>
                  <div className="relative">
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      name="name"
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      className="pl-12 pr-4 py-4 bg-slate-800/60 border-cyan-400/30 text-white placeholder:text-cyan-200/50 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-xl transition-all duration-300 input-modern"
                    />
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                  </div>
                  {formik.errors.name && formik.touched.name && (
                    <span className="text-red-300 text-sm flex items-center gap-2 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                      <Shield className="w-4 h-4 text-red-400" />
                      {formik.errors.name}
                    </span>
                  )}
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-cyan-200 font-semibold text-base flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    Email Address
                  </Label>
                  <div className="relative">
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      name="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      className="pl-12 pr-4 py-4 bg-slate-800/60 border-cyan-400/30 text-white placeholder:text-cyan-200/50 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-xl transition-all duration-300 input-modern"
                    />
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                  </div>
                  {formik.errors.email && formik.touched.email && (
                    <span className="text-red-300 text-sm flex items-center gap-2 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                      <Shield className="w-4 h-4 text-red-400" />
                      {formik.errors.email}
                    </span>
                  )}
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="password" className="text-cyan-200 font-semibold text-base flex items-center gap-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      className="pl-12 pr-12 py-4 bg-slate-800/60 border-cyan-400/30 text-white placeholder:text-cyan-200/50 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-xl transition-all duration-300 input-modern"
                    />
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-300/50 hover:text-cyan-300 transition-colors p-1 rounded-lg hover:bg-cyan-400/10"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {formik.errors.password && formik.touched.password && (
                    <span className="text-red-300 text-sm flex items-center gap-2 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                      <Shield className="w-4 h-4 text-red-400" />
                      {formik.errors.password}
                    </span>
                  )}
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="confirmPassword" className="text-cyan-200 font-semibold text-base flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-cyan-400" />
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formik.values.confirmPassword}
                      onChange={formik.handleChange}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      className="pl-12 pr-12 py-4 bg-slate-800/60 border-cyan-400/30 text-white placeholder:text-cyan-200/50 focus:border-cyan-400 focus:ring-cyan-400/20 rounded-xl transition-all duration-300 input-modern"
                    />
                    <CheckCircle className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-cyan-300/50 hover:text-cyan-300 transition-colors p-1 rounded-lg hover:bg-cyan-400/10"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {formik.errors.confirmPassword && formik.touched.confirmPassword && (
                    <span className="text-red-300 text-sm flex items-center gap-2 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                      <Shield className="w-4 h-4 text-red-400" />
                      {formik.errors.confirmPassword}
                    </span>
                  )}
                </div>
              </div>
            </form>
          </CardContent>
          
          <CardFooter className="flex-col gap-6 pt-8">
            <Button
              disabled={loading}
              onClick={formik.submitForm}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25 flex items-center gap-3 group"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </Button>
            
            <div className="text-center">
              <p className="text-cyan-200/70 text-base">
                Already have an account?{" "}
                <Link 
                  to="/login" 
                  className="text-cyan-300 font-semibold hover:text-cyan-200 transition-colors underline-offset-4 hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default Signup;
