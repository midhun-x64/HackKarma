import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { BottomNav } from "@/components/BottomNav";
import { UserMenu } from "@/components/UserMenu";
import { useAuth } from "@/contexts/AuthContext";

interface LayoutProps { children: React.ReactNode; title: string; subtitle?: string; }

const DATA_LABEL = (() => {
  const d = new Date();
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
})();

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle light/dark mode"
      className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
    >
      {theme === "dark" ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
    </button>
  );
}

export function Layout({ children, title, subtitle }: LayoutProps) {
  const { activeHousehold } = useAuth();

  const pageSubtitle = activeHousehold
    ? (subtitle ? `${subtitle} · ${activeHousehold.name}` : activeHousehold.name)
    : subtitle;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <AppSidebar />
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-12 flex items-center gap-3 border-b border-border px-4 sticky top-0 z-20 bg-background">
            <div className="hidden md:block">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground -ml-1" />
            </div>
            <div className="w-px h-4 bg-border hidden md:block" />
            <div className="min-w-0 flex-1">
              <h1 className="text-sm font-medium text-foreground truncate">{title}</h1>
              {pageSubtitle && <p className="text-xs text-muted-foreground truncate">{pageSubtitle}</p>}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-muted-foreground hidden sm:inline mr-1">{DATA_LABEL}</span>
              <ThemeToggle />
              <UserMenu />
            </div>
          </header>

          <main className="flex-1 p-4 md:p-5 overflow-auto pb-20 md:pb-5">
            {children}
          </main>
        </div>
      </div>
      <BottomNav />
    </SidebarProvider>
  );
}
