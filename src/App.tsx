import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard       from "./pages/Dashboard";
import EnergyUsage     from "./pages/EnergyUsage";
import WaterUsage      from "./pages/WaterUsage";
import BillCalculator  from "./pages/BillCalculator";
import BudgetAlerts    from "./pages/BudgetAlerts";
import PowerBreakdown  from "./pages/PowerBreakdown";
import PeakInsights    from "./pages/PeakInsights";
import CarbonFootprint from "./pages/CarbonFootprint";
import NotFound        from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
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
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
