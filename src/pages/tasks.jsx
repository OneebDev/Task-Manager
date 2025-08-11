import AddTask from "../components/add-task";
import TaskList from "../components/task-list";
import Layout from "../components/layout/layout";
import { Sparkles, ListTodo, Target } from "lucide-react";

export default function TasksPage() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Enhanced header section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-cyan-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Task Management
            </h1>
            <Sparkles className="w-8 h-8 text-cyan-400" />
          </div>
          <p className="text-cyan-200/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Organize and track student tasks efficiently with our advanced management system
          </p>
        </div>

        {/* Enhanced controls section */}
        <div className="glass-card p-6 rounded-2xl border border-cyan-400/20">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500">
                <ListTodo className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">Task Operations</h2>
                <p className="text-cyan-200/70 text-sm">Add new tasks and manage existing ones</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-400/30">
                <Target className="w-5 h-5 text-cyan-400" />
              </div>
              <AddTask />
            </div>
          </div>
        </div>

        {/* Task list with enhanced styling */}
        <div className="glass-card p-6 rounded-2xl border border-cyan-400/20">
          <TaskList />
        </div>
      </div>
    </Layout>
  );
}


