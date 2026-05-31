import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  LayoutDashboard,
  ClipboardList,
  BarChart3,
  Settings,
  Cpu,
  Home,
  FlaskConical,
  ShieldCheck,
  Gauge,
  Database,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const primary = [
  { title: "Overview", url: "/", icon: Home, exact: true },
  { title: "Check-In", url: "/checkin", icon: ClipboardList },
  { title: "Pathway Canvas", url: "/dashboard", icon: LayoutDashboard },
  { title: "Handoff Simulator", url: "/simulator", icon: Gauge },
];

const research = [
  { title: "Handoff Intelligence", url: "/analytics", icon: BarChart3 },
  { title: "Data Layer", url: "/data", icon: Database },
  { title: "Model", url: "/model", icon: Cpu },
  { title: "Protocol", url: "/research", icon: FlaskConical },
];

const settings = [{ title: "Admin", url: "/admin", icon: Settings }];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const currentPath = useRouterState({
    select: (r) => r.location.pathname,
  });

  const isActive = (path: string, exact?: boolean) =>
    exact ? currentPath === path : currentPath === path || currentPath.startsWith(path + "/");

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2 px-2 py-2">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-950 text-sky-300 ring-1 ring-sky-500/20">
            <Activity className="h-4 w-4" />
          </span>
          {!collapsed && (
            <div className="leading-tight">
              <div className="text-sm font-semibold text-slate-900 tracking-tight">
                Handoff<span className="text-sky-600">·</span>Atlas
              </div>
              <div className="text-[9px] uppercase tracking-[0.18em] text-slate-500 font-medium">
                Care-handoff intelligence
              </div>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {primary.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url, item.exact)}
                    tooltip={item.title}
                  >
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Research</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {research.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settings.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        {!collapsed && (
          <div className="px-3 py-3 space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
              <ShieldCheck className="h-3 w-3 text-slate-400" aria-hidden />
              Prototype use only
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              Synthetic data. Not a diagnostic tool, not emergency support, and not a replacement
              for licensed clinical care.
            </p>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
