import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard, Zap, Droplets, Receipt,
  Target, PieChart, TrendingUp, Leaf,
} from "lucide-react";

const navItems = [
  { title: "Dashboard",        url: "/",           icon: LayoutDashboard },
  { title: "Energy Usage",     url: "/energy",     icon: Zap             },
  { title: "Water Usage",      url: "/water",      icon: Droplets        },
  { title: "Bill Calculator",  url: "/bill",       icon: Receipt         },
  { title: "Budget & Alerts",  url: "/budget",     icon: Target          },
  { title: "Power Breakdown",  url: "/breakdown",  icon: PieChart        },
  { title: "Peak Insights",    url: "/peaks",      icon: TrendingUp      },
  { title: "Carbon Footprint", url: "/carbon",     icon: Leaf            },
];

export function AppSidebar() {
  const { state }    = useSidebar();
  const collapsed    = state === "collapsed";
  const { pathname } = useLocation();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="py-4 px-3 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
            <Leaf size={14} className="text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="text-sm font-semibold text-foreground tracking-wide">EcoTrack</span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="pt-3 px-2">
        <SidebarMenu>
          {navItems.map((item) => {
            const active = pathname === item.url;
            return (
              <SidebarMenuItem key={item.url}>
                <SidebarMenuButton asChild tooltip={item.title}>
                  <NavLink
                    to={item.url}
                    end
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors
                      ${active
                        ? "bg-primary/12 text-primary"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }`}
                  >
                    <item.icon size={16} />
                    {!collapsed && <span>{item.title}</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
