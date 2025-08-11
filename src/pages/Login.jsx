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
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { auth } from "../firebase";
import { useState } from "react";
import { toast } from "sonner";
import {
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import useAppStore from "../store";
import { Eye, EyeOff, Mail, Lock, GraduationCap, Sparkles, Shield, ArrowRight } from "lucide-react";

function Login() {
  const initialValues = {
    email: "",
    password: "",
  };
  const loginSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { setUserId } = useAppStore();
  
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const checkUser = await signInWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        if (checkUser) {
          if (checkUser?.user?.emailVerified) {
            toast("Login Successfully");
            setUserId(checkUser?.user?.uid);
            navigate("/dashboard");
          } else {
            await sendEmailVerification(auth.currentUser);
            toast("Please verified your email to proceed further");
          }
        } else {
          toast("Please create an account to proceed");
        }
      } catch (error) {
        toast(error.message);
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
                Welcome Back
              </CardTitle>
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <CardDescription className="text-cyan-200/80 text-lg">
              Sign in to your Task Manager account
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <form>
              <div className="space-y-5">
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-cyan-200 font-semibold text-base flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    Email Address
                  </Label>
                  <div className="relative">
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-cyan-200 font-semibold text-base flex items-center gap-2">
                      <Lock className="w-4 h-4 text-cyan-400" />
                      Password
                    </Label>
                    <Link
                      to="/forgot-password"
                      className="text-sm text-cyan-300/70 hover:text-cyan-300 transition-colors underline-offset-4 hover:underline font-medium"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      required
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
              </div>
            </form>
          </CardContent>
          
          <CardFooter className="flex-col gap-6 pt-8">
            <Button
              onClick={() => {
                formik.submitForm();
              }}
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25 flex items-center gap-3 group"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </Button>
            
            <div className="text-center">
              <p className="text-cyan-200/70 text-base">
                Don't have an account?{" "}
                <Link 
                  to="/signup" 
                  className="text-cyan-300 font-semibold hover:text-cyan-200 transition-colors underline-offset-4 hover:underline"
                >
                  Create Account
                </Link>
              </p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default Login;
