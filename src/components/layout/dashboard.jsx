import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { ModeToggle } from "../mode-toggle";
import ProfileMenu from "../profile-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, TrendingUp, Activity, ListTodo, Sparkles, Target, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-screen min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 gradient-animation relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl float-animation"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl float-animation" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl float-animation" style={{animationDelay: '4s'}}></div>
        </div>

        {/* Enhanced header with new design */}
        <div className="glass-card p-6 flex justify-between items-center w-full border-b border-cyan-400/20 shadow-2xl relative z-10">
          <div className="flex items-center gap-6">
            <SidebarTrigger className="p-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 transition-all duration-300 backdrop-blur-sm border border-cyan-400/30 hover:border-cyan-400/50 group">
              <div className="w-5 h-5 flex flex-col gap-1 justify-center items-center">
                <div className="w-4 h-1 bg-cyan-400 rounded-full transition-all duration-300 group-hover:bg-white"></div>
                <div className="w-4 h-1 bg-cyan-400 rounded-full transition-all duration-300 group-hover:bg-white"></div>
                <div className="w-4 h-1 bg-cyan-400 rounded-full transition-all duration-300 group-hover:bg-white"></div>
              </div>
            </SidebarTrigger>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg pulse-glow">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Task Manager
                </h1>
                <p className="text-cyan-300/70 text-sm font-medium">Management System</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <ModeToggle />
            <ProfileMenu />
          </div>
        </div>

        {/* Main content area with enhanced styling */}
        <div className="p-8 relative z-10">
          <div className="slide-in space-y-8">
            {/* Welcome Section with enhanced design */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-cyan-400" />
                <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Welcome to Task Manager
                </h2>
                <Sparkles className="w-8 h-8 text-cyan-400" />
              </div>
              <p className="text-cyan-200/80 text-xl max-w-2xl mx-auto leading-relaxed">
                Manage your Task efficiently with our advanced dashboard
              </p>
            </div>

            {/* Enhanced Stats Cards */}
            {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="glass-card border-0 card-hover group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-sm font-medium text-cyan-200/80">Total Students</CardTitle>
                  <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-cyan-500/30 transition-all duration-300">
                    <Users className="h-5 w-5 text-cyan-400" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">1,234</div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <p className="text-xs text-cyan-200/60">+20.1% from last month</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-0 card-hover group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-sm font-medium text-cyan-200/80">Active Trainers</CardTitle>
                  <div className="p-3 rounded-xl bg-blue-500/20 group-hover:bg-blue-500/30 transition-all duration-300">
                    <GraduationCap className="h-5 w-5 text-blue-400" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">56</div>
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-blue-400" />
                    <p className="text-xs text-cyan-200/60">+5 new this month</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-0 card-hover group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-sm font-medium text-cyan-200/80">Growth Rate</CardTitle>
                  <div className="p-3 rounded-xl bg-green-500/20 group-hover:bg-green-500/30 transition-all duration-300">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">+12.5%</div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-green-400" />
                    <p className="text-xs text-cyan-200/60">+2.1% from last month</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-0 card-hover group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-sm font-medium text-cyan-200/80">Active Sessions</CardTitle>
                  <div className="p-3 rounded-xl bg-indigo-500/20 group-hover:bg-indigo-500/30 transition-all duration-300">
                    <Activity className="h-5 w-5 text-indigo-400" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white mb-2">89</div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <p className="text-xs text-cyan-200/60">Currently active</p>
                  </div>
                </CardContent>
              </Card>
            </div> */}

            {/* Enhanced Quick Actions and Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="glass-card border-0 card-hover">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl">Quick Actions</CardTitle>
                      <CardDescription className="text-cyan-200/70">
                        Common tasks to get you started
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <button 
                    onClick={() => navigate('/tasks')}
                    className="w-full p-6 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-white font-semibold transition-all duration-300 transform hover:scale-105 border border-cyan-400/30 hover:border-cyan-400/50 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-cyan-500/30 group-hover:bg-cyan-500/50 transition-all duration-300">
                        <ListTodo className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div className="text-left">
                        <div className="text-lg font-semibold">Manage Tasks</div>
                        <div className="text-sm text-cyan-200/70">Organize and track student tasks</div>
                      </div>
                    </div>
                  </button>
                </CardContent>
              </Card>

              <Card className="glass-card border-0 card-hover">
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl">Recent Activity</CardTitle>
                      <CardDescription className="text-cyan-200/70">
                        Latest updates in your portal
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/20 hover:bg-cyan-500/20 transition-all duration-300">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <div className="flex-1">
                        <p className="text-white text-sm font-medium">New Task registered</p>
                        <p className="text-cyan-200/60 text-xs">2 minutes ago</p>
                      </div>
                    </div>
                    {/* <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-500/10 border border-blue-400/20 hover:bg-blue-500/20 transition-all duration-300">
                      <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                      <div className="flex-1">
                        <p className="text-white text-sm font-medium">Trainer profile updated</p>
                        <p className="text-cyan-200/60 text-xs">15 minutes ago</p>
                      </div>
                    </div> */}
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-indigo-500/10 border border-indigo-400/20 hover:bg-indigo-500/20 transition-all duration-300">
                      <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse"></div>
                      <div className="flex-1">
                        <p className="text-white text-sm font-medium">System backup completed</p>
                        <p className="text-cyan-200/60 text-xs">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}
