import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

import Dashboard       from "./pages/Dashboard";
import EnergyUsage     from "./pages/EnergyUsage";
import WaterUsage      from "./pages/WaterUsage";
import BillCalculator  from "./pages/BillCalculator";
import BudgetAlerts    from "./pages/BudgetAlerts";
import PowerBreakdown  from "./pages/PowerBreakdown";
import PeakInsights    from "./pages/PeakInsights";
import CarbonFootprint from "./pages/CarbonFootprint";
import NotFound        from "./pages/NotFound";
import LoginPage       from "./pages/auth/LoginPage";
import OnboardingPage  from "./pages/auth/OnboardingPage";

const queryClient = new QueryClient();

// ─── Auth gate — wraps all protected routes ───────────────────────────────────
function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, households, loading } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-xs text-muted-foreground">Loading…</p>
        </div>
      </div>
    );
  }

  // Not logged in → show login
  if (!user) {
    return (
      <LoginPage
        onSuccess={() => {
          // After login: check if user needs onboarding (no households yet)
          // We read from context after re-render trigger
          setShowOnboarding(false);
        }}
      />
    );
  }

  // Logged in but user just signed up and has no households → onboarding
  if (households.length === 0 || showOnboarding) {
    return <OnboardingPage onDone={() => setShowOnboarding(false)} />;
  }

  // Fully authenticated → show the app
  return <>{children}</>;
}

// ─── Root app ─────────────────────────────────────────────────────────────────
const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AuthGate>
              <Routes>
                <Route path="/"           element={<Dashboard />}       />
                <Route path="/energy"     element={<EnergyUsage />}     />
                <Route path="/water"      element={<WaterUsage />}      />
                <Route path="/bill"       element={<BillCalculator />}  />
                <Route path="/budget"     element={<BudgetAlerts />}    />
                <Route path="/breakdown"  element={<PowerBreakdown />}  />
                <Route path="/peaks"      element={<PeakInsights />}    />
                <Route path="/carbon"     element={<CarbonFootprint />} />
                <Route path="*"           element={<NotFound />}        />
              </Routes>
            </AuthGate>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
