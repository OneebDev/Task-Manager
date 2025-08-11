import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  BarChart3,
  Home,
  ListTodo,
  Sparkles,
  Target,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
    description: "Overview and analytics",
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: ListTodo,
    description: "Manage tasks",
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="glass-dark border-r border-cyan-400/20">
      <SidebarContent className="p-6">
        {/* Logo & Title */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg pulse-glow">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <div>
              <h2 className="font-bold text-xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Task Manager
              </h2>
              <p className="text-cyan-300/60 text-sm font-medium">
                Management System
              </p>
            </div>
          </div>

          {/* Navigation Ready Badge */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-200 text-sm font-medium">
                Navigation Ready
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Group */}
{ /* --- Navigation group (drop-in replacement) --- */ }
<SidebarGroup>
  <SidebarGroupLabel className="text-cyan-200/80 font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
    <Target className="w-4 h-4 mt-0.5 text-cyan-400" />
    NAVIGATION
  </SidebarGroupLabel>

  <SidebarGroupContent>
    <SidebarMenu className="space-y-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <SidebarMenuItem key={item.title}>
            {/* NavLink handles active state; we use both className and children fn */}
            <NavLink
              to={item.url}
              end
              className={({ isActive }) =>
                [
                  // relative so the active-left-accent can be positioned,
                  // items-start to keep multi-line text aligned to the top,
                  "relative group w-full flex items-start gap-4 p-3 rounded-2xl transition-all duration-200 min-h-[64px] border border-transparent overflow-visible",
                  isActive
                    ? "bg-cyan-500/10 shadow-[0_6px_18px_rgba(6,182,212,0.08)] border-cyan-400/30 scale-[1.01]"
                    : "hover:bg-cyan-500/10 hover:shadow-lg hover:scale-[1.02] hover:border-cyan-400/20",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {/* left accent for active item */}
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-[70%] w-1 rounded-l-2xl bg-cyan-400"
                      aria-hidden
                    />
                  )}

                  {/* icon (never shrinks) */}
                  <div
                    className={[
                      "p-3 rounded-xl transition-all duration-200 flex-shrink-0 flex items-center justify-center",
                      isActive ? "bg-cyan-400/20 scale-[1.03]" : "bg-cyan-500/20 group-hover:bg-cyan-500/30",
                    ].join(" ")}
                  >
                    <Icon className={isActive ? "w-5 h-5 text-white" : "w-5 h-5 text-cyan-400"} />
                  </div>

                  {/* text: stacked column, allowed to wrap */}
                  <div className="flex flex-col min-w-0">
                    <span className="text-white font-semibold text-base leading-tight whitespace-normal break-words">
                      {item.title}
                    </span>
                    <p className="text-cyan-200/60 text-sm mt-1 leading-snug whitespace-normal break-words">
                      {item.description}
                    </p>
                  </div>
                </>
              )}
            </NavLink>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  </SidebarGroupContent>
</SidebarGroup>


        {/* Quick Status */}
        <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-indigo-500/10 border border-cyan-400/20 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <h3 className="text-white font-semibold text-base">Quick Status</h3>
          </div>
        </div>

        {/* System Status */}
        <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-400/20">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-200 text-sm font-medium">
              System Online
            </span>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

/* ---------------------------
   Small helper component
   Renders icon with active-aware styles.
   --------------------------- */
function NavLinkIcon({ item }) {
  // We cannot read isActive here from NavLink directly, so we render the icon
  // inside a small wrapper that will inherit parent's active look via CSS.
  // The parent NavLink sets bg/scale, but we also style the icon container
  // using group-hover and a subtle default.
  const Icon = item.icon;
  return (
    <div className="p-3 rounded-xl bg-cyan-500/20 group-hover:bg-cyan-500/30 transition-all duration-200 flex items-center justify-center">
      <Icon className="w-5 h-5 text-cyan-400" />
    </div>
  );
}
