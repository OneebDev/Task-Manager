import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { ModeToggle } from "../mode-toggle";
import ProfileMenu from "../profile-menu";

const Layout = ({ children }) => {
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
          <div className="slide-in">
            {children}
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
};

export default Layout;
