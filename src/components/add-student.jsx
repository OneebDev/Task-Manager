import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useFormik } from "formik";
import { useState } from "react";
import { toast } from "sonner";
import * as Yup from "yup";
import { db } from "../firebase";
import { UserPlus, User, Mail, Phone, Plus } from "lucide-react";

function AddStudent() {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  
  const initialValues = {
    name: "",
    email: "",
    phone: "",
  };
  const addStudentSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .min(10, "Invalid Phone Number")
      .required("Phone Number is Required"),
  });
  
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: addStudentSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const collectionRef = collection(db, "add-student");
        const data = {
          name: values.name,
          email: values.email,
          phone: values.phone,
          timestamp: serverTimestamp(),
        };
        const docRef = await addDoc(collectionRef, data);
        if (docRef) {
          formik.resetForm();
          setOpen(false);
          toast("Student record has been added successfully!", {
            description: "The new student has been registered in the system.",
          });
        }
      } catch (error) {
        toast("Error adding student", {
          description: error?.message,
        });
      } finally {
        setLoading(false);
      }
    },
  });

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          className="bg-linear-to-r from-indigo-500 to-yellow-500 hover:from-indigo-600 hover:to-yellow-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          <UserPlus className="w-5 h-5 mr-2" />
          Add New Student
        </Button>
      </DialogTrigger>
      <DialogContent className="glass border-0 shadow-2xl backdrop-blur-xl max-w-md">
        <DialogHeader className="text-center pb-6">
          <div className="mx-auto w-16 h-16 bg-linear-to-r from-indigo-500 to-yellow-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold text-white">
            Add New Student
          </DialogTitle>
          <DialogDescription className="text-white/70">
            Enter the student's information below to register them in the system
          </DialogDescription>
        </DialogHeader>
        
        <form className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white font-medium">
                Full Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="name"
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  placeholder="Enter student's full name"
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/20"
                />
              </div>
              {formik.errors.name && formik.touched.name && (
                <span className="text-red-300 text-sm flex items-center gap-1">
                  <span className="w-1 h-1 bg-red-300 rounded-full"></span>
                  {formik.errors.name}
                </span>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  placeholder="Enter student's email"
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/20"
                />
              </div>
              {formik.errors.email && formik.touched.email && (
                <span className="text-red-300 text-sm flex items-center gap-1">
                  <span className="w-1 h-1 bg-red-300 rounded-full"></span>
                  {formik.errors.email}
                </span>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-white font-medium">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  placeholder="Enter phone number"
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/20"
                />
              </div>
              {formik.errors.phone && formik.touched.phone && (
                <span className="text-red-300 text-sm flex items-center gap-1">
                  <span className="w-1 h-1 bg-red-300 rounded-full"></span>
                  {formik.errors.phone}
                </span>
              )}
            </div>
          </div>
          
          <DialogFooter className="flex-col gap-3 pt-6">
            <DialogClose asChild>
              <Button 
                variant="outline" 
                onClick={handleClose}
                className="w-55 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/30 transition-all duration-200"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              onClick={() => {
                formik.submitForm();
              }}
              disabled={loading}
              className="w-55 bg-linear-to-r from-indigo-500 to-yellow-500 hover:from-indigo-600 hover:to-yellow-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Adding Student...
                </div>
              ) : (
                <>
                  <Plus className="w-5 h-5 mr-2" />
                  Add Student
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddStudent;
