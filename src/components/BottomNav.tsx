import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { LayoutDashboard, Zap, Droplets, Receipt, Target } from "lucide-react";

const items = [
  { title: "Dashboard",  url: "/",       icon: LayoutDashboard },
  { title: "Energy",     url: "/energy", icon: Zap             },
  { title: "Water",      url: "/water",  icon: Droplets        },
  { title: "Bill",       url: "/bill",   icon: Receipt         },
  { title: "Budget",     url: "/budget", icon: Target          },
];

export function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-30 flex md:hidden border-t border-border bg-background"
    >
      {items.map((item) => {
        const active = pathname === item.url;
        return (
          <Link
            key={item.url}
            to={item.url}
            aria-label={item.title}
            aria-current={active ? "page" : undefined}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] transition-colors min-h-[56px]
              ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            <item.icon size={18} aria-hidden="true" />
            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
