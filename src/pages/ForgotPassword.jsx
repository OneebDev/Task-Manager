import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFormik } from "formik";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as Yup from "yup";
import { auth } from "../firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import { Mail, Lock, ArrowLeft, Sparkles, Shield, KeyRound, ArrowRight } from "lucide-react";

function ForgotPassword() {
  const initialValues = {
    email: "",
  };
  const forgetSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: forgetSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await sendPasswordResetEmail(auth, values.email);
        toast("Password reset email sent successfully!", {
          description: "Please check your email and follow the instructions to reset your password.",
        });
        formik.resetForm();
        navigate("/login");
      } catch (error) {
        toast("Error sending reset email", {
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
              <KeyRound className="w-10 h-10 text-white" />
            </div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Forgot Password
              </CardTitle>
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
            <CardDescription className="text-cyan-200/80 text-lg">
              Enter your email address and we'll send you a link to reset your password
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
                      type="email"
                      placeholder="Enter your email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      name="email"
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
              </div>
            </form>
          </CardContent>
          
          <CardFooter className="flex-col gap-6 pt-8">
            <Button
              onClick={() => {
                formik.submitForm();
              }}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25 flex items-center gap-3 group"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Sending Reset Link...
                </>
              ) : (
                <>
                  Send Reset Link
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </Button>
            
            <div className="text-center">
              <p className="text-cyan-200/70 text-base">
                Remember your password?{" "}
                <Link 
                  to={"/login"} 
                  className="text-cyan-300 font-semibold hover:text-cyan-200 transition-colors flex items-center justify-center gap-2 mt-2 group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
                  Back to login
                </Link>
              </p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default ForgotPassword;
