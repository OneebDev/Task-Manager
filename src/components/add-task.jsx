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
import { useMemo, useState } from "react";
import { toast } from "sonner";
import * as Yup from "yup";
import { db } from "../firebase";
import { Calendar, FileText, ListTodo, Plus } from "lucide-react";

function formatDateForInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function AddTask() {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const todayStr = useMemo(() => formatDateForInput(new Date()), []);

  const initialValues = {
    taskName: "",
    description: "",
    deadline: todayStr,
  };

  const addTaskSchema = Yup.object().shape({
    taskName: Yup.string().required("Task name is required"),
    description: Yup.string().required("Description is required"),
    deadline: Yup.string()
      .required("Deadline is required")
      .test("is-today-or-future", "Deadline must be today or later", (value) => {
        if (!value) return false;
        const selected = new Date(value);
        const now = new Date();
        // Compare dates without time
        selected.setHours(0, 0, 0, 0);
        now.setHours(0, 0, 0, 0);
        return selected.getTime() >= now.getTime();
      }),
  });

  const formik = useFormik({
    initialValues,
    validationSchema: addTaskSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const collectionRef = collection(db, "tasks");
        const data = {
          taskName: values.taskName,
          description: values.description,
          deadline: new Date(values.deadline),
          status: "pending",
          createdAt: serverTimestamp(),
        };
        const docRef = await addDoc(collectionRef, data);
        if (docRef) {
          formik.resetForm();
          setOpen(false);
          toast("Task added successfully", {
            description: `${values.taskName} scheduled for ${new Date(values.deadline).toLocaleDateString()}`,
          });
        }
      } catch (error) {
        toast("Error adding task", {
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
        <Button className="bg-linear-to-r from-indigo-500 to-yellow-500 hover:from-indigo-600 hover:to-yellow-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg">
          <ListTodo className="w-5 h-5 mr-2" />
          Add New Task
        </Button>
      </DialogTrigger>
      <DialogContent className="glass border-0 shadow-2xl backdrop-blur-xl max-w-md">
        <DialogHeader className="text-center pb-6">
          <div className="mx-auto w-16 h-16 bg-linear-to-r from-indigo-500 to-yellow-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <ListTodo className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold text-white">Add New Task</DialogTitle>
          <DialogDescription className="text-white/70">
            Enter task details. Deadline must be today or a future date.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="taskName" className="text-white font-medium">
                Task Name
              </Label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="taskName"
                  name="taskName"
                  value={formik.values.taskName}
                  onChange={formik.handleChange}
                  placeholder="Enter task name"
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/20"
                />
              </div>
              {formik.errors.taskName && formik.touched.taskName && (
                <span className="text-red-300 text-sm">{formik.errors.taskName}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-white font-medium">
                Description
              </Label>
              <Input
                id="description"
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                placeholder="Enter description"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/20"
              />
              {formik.errors.description && formik.touched.description && (
                <span className="text-red-300 text-sm">{formik.errors.description}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="deadline" className="text-white font-medium">
                Deadline
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                <Input
                  id="deadline"
                  name="deadline"
                  type="date"
                  min={todayStr}
                  value={formik.values.deadline}
                  onChange={formik.handleChange}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/20"
                />
              </div>
              {formik.errors.deadline && formik.touched.deadline && (
                <span className="text-red-300 text-sm">{formik.errors.deadline}</span>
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
                  Adding Task...
                </div>
              ) : (
                <>
                  <Plus className="w-5 h-5 mr-2" />
                  Add Task
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddTask;


