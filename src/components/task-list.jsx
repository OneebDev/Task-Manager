import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Edit3, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function formatDateForInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const todayStr = useMemo(() => formatDateForInput(new Date()), []);

  const [editValues, setEditValues] = useState({
    taskName: "",
    description: "",
    deadline: todayStr,
  });

  const init = async () => {
    const collectionRef = collection(db, "tasks");
    const q = query(collectionRef);
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((docSnap) => {
        const combinedDataWithId = { ...docSnap.data(), id: docSnap?.id };
        data.push(combinedDataWithId);
      });
      setTasks(data);
      setLoading(false);
    });
    return unsubscribe;
  };

  useEffect(() => {
    init();
  }, []);

  const deleteTask = async (taskId, taskName) => {
    try {
      const documentRef = doc(db, "tasks", taskId);
      await deleteDoc(documentRef);
      toast("Task deleted", { description: `${taskName} has been removed.` });
    } catch (error) {
      toast("Error deleting task", { description: error?.message });
    }
  };

  const markComplete = async (task) => {
    if (task.status === "completed") return;
    try {
      const documentRef = doc(db, "tasks", task.id);
      await updateDoc(documentRef, { status: "completed" });
      toast("Task updated", { description: `${task.taskName} marked as completed.` });
    } catch (error) {
      toast("Error updating task", { description: error?.message });
    }
  };

  const openEdit = (task) => {
    setSelectedTask(task);
    const deadlineDate = task.deadline?.toDate ? task.deadline.toDate() : new Date(task.deadline);
    setEditValues({
      taskName: task.taskName || "",
      description: task.description || "",
      deadline: formatDateForInput(deadlineDate),
    });
    setEditOpen(true);
  };

  const saveEdit = async () => {
    if (!selectedTask) return;
    // Validate deadline not in the past
    const selected = new Date(editValues.deadline);
    const now = new Date();
    selected.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    if (selected.getTime() < now.getTime()) {
      toast("Invalid deadline", { description: "Deadline must be today or later." });
      return;
    }
    try {
      const documentRef = doc(db, "tasks", selectedTask.id);
      await updateDoc(documentRef, {
        taskName: editValues.taskName,
        description: editValues.description,
        deadline: new Date(editValues.deadline),
      });
      toast("Task updated", { description: `${editValues.taskName} has been saved.` });
      setEditOpen(false);
      setSelectedTask(null);
    } catch (error) {
      toast("Error saving task", { description: error?.message });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          <span className="text-black">Loading tasks...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl overflow-hidden border border-white/10 glass">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
              <TableHead className="text-white">Task</TableHead>
              <TableHead className="text-white">Description</TableHead>
              <TableHead className="text-white">Deadline</TableHead>
              <TableHead className="text-white">Status</TableHead>
              <TableHead className="text-white text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-white/70 py-6">
                  No tasks added yet
                </TableCell>
              </TableRow>
            ) : (
              tasks.map((task) => {
                const deadlineDate = task.deadline?.toDate
                  ? task.deadline.toDate()
                  : new Date(task.deadline);
                const isCompleted = task.status === "completed";
                return (
                  <TableRow key={task.id}>
                    <TableCell className="text-white font-medium">{task.taskName}</TableCell>
                    <TableCell className="text-white/80">{task.description}</TableCell>
                    <TableCell className="text-white/80">{deadlineDate.toLocaleDateString()}</TableCell>
                    <TableCell>
                      <span
                        className={
                          isCompleted
                            ? "px-2 py-1 text-xs rounded-full bg-green-500/20 text-green-300"
                            : "px-2 py-1 text-xs rounded-full bg-yellow-500/20 text-yellow-200"
                        }
                      >
                        {isCompleted ? "Completed" : "Pending"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEdit(task)}
                          className="text-blue-300 hover:text-blue-200 hover:bg-blue-400/10"
                          title="Edit"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteTask(task.id, task.taskName)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markComplete(task)}
                          disabled={isCompleted}
                          className={
                            isCompleted
                              ? "text-green-500/50"
                              : "text-green-400 hover:text-green-300 hover:bg-green-400/10"
                          }
                          title={isCompleted ? "Completed" : "Mark as completed"}
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="glass border-0 shadow-2xl backdrop-blur-xl max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Edit Task</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="editTaskName" className="text-white font-medium">
                Task Name
              </Label>
              <Input
                id="editTaskName"
                value={editValues.taskName}
                onChange={(e) => setEditValues((v) => ({ ...v, taskName: e.target.value }))}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editDescription" className="text-white font-medium">
                Description
              </Label>
              <Input
                id="editDescription"
                value={editValues.description}
                onChange={(e) => setEditValues((v) => ({ ...v, description: e.target.value }))}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editDeadline" className="text-white font-medium">
                Deadline
              </Label>
              <Input
                id="editDeadline"
                type="date"
                min={todayStr}
                value={editValues.deadline}
                onChange={(e) => setEditValues((v) => ({ ...v, deadline: e.target.value }))}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
          </div>
          <DialogFooter className="pt-4">
            <DialogClose asChild>
              <Button variant="outline" className="bg-white/10 border-white/20 text-white">
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={saveEdit} className="bg-linear-to-r from-indigo-500 to-yellow-500 text-white">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default TaskList;


