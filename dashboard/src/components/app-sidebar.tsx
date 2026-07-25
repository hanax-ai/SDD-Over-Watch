import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Map,
  ShieldAlert,
  Gavel,
  Blocks,
  GitCommit,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { PROVENANCE } from "@/lib/overwatch-data";

const items = [
  { title: "Overview", url: "/", icon: LayoutDashboard },
  { title: "Roadmap", url: "/roadmap", icon: Map },
  { title: "RAID Register", url: "/raid", icon: ShieldAlert },
  { title: "Decisions", url: "/decisions", icon: Gavel },
  { title: "Architecture", url: "/architecture", icon: Blocks },
];

export function AppSidebar() {
  const currentPath = useRouterState({ select: (r) => r.location.pathname });
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 py-4">
        <div className="text-sm font-semibold tracking-tight">SDD-Over-Watch</div>
        <div className="text-xs text-muted-foreground">Program governance · read-only</div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Views</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={currentPath === item.url}
                    tooltip={item.title}
                  >
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Source</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="px-2 pb-2 text-xs text-muted-foreground space-y-1">
              <div className="truncate">hanax-ai/SDD-Over-Watch</div>
              <div className="inline-flex items-center gap-1 font-mono">
                <GitCommit className="h-3 w-3 shrink-0" aria-hidden="true" />
                {PROVENANCE.commit_short}
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
