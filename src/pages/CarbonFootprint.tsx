import { useState } from "react";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { monthUnitsSoFar, monthlyEnergy, getPeakIndex } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from "recharts";
import { Trees, Car, Smartphone } from "lucide-react";

const EF   = 0.82;
const GREEN = "#22c55e";
const PEAK  = "#f97316";
const GRID  = "#1a2130";
const tip   = { contentStyle: { background: "#0d1117", border: "1px solid #1e2736", borderRadius: "6px", fontSize: "12px" }, labelStyle: { color: "#6b7280" } };

// Move co2Data/peak into component due to dynamic scaling

export default function CarbonFootprint() {
  const { activeHousehold } = useAuth();
  
  const scale = activeHousehold ? activeHousehold.connectedLoad / 7.86 : 1;
  const scaledUnits = Math.round(monthUnitsSoFar * scale);

  const [kWh, setKWh] = useState(scaledUnits);
  
  const monthly = parseFloat((scaledUnits * EF).toFixed(1));
  const custom  = parseFloat((kWh * EF).toFixed(1));

  const co2Data = monthlyEnergy.map((d) => ({
    month: d.month,
    co2: parseFloat((d.kWh * scale * EF).toFixed(1))
  }));
  const peakCO2 = getPeakIndex(co2Data, "co2");

  return (
    <Layout title={`Carbon Footprint — ${activeHousehold?.name || "Home"}`} subtitle="CO₂ emissions tracker">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground mb-2">This Month</p>
          <p className="text-4xl font-semibold text-primary">{monthly}</p>
          <p className="text-sm text-muted-foreground mt-1">kg CO₂</p>
          <p className="text-xs text-muted-foreground mt-3">{EF} kg CO₂/kWh · India grid average · {scaledUnits} kWh</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground mb-3">Custom Calculator</p>
          <div className="flex items-center gap-2 mb-4">
            <input type="number" value={kWh} onChange={(e) => setKWh(Math.max(0, Number(e.target.value)))}
              className="w-28 px-3 py-2 bg-muted border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary" />
            <span className="text-sm text-muted-foreground">kWh</span>
            <span className="ml-auto text-xl font-semibold text-primary">{custom} kg</span>
          </div>
          <p className="text-xs text-muted-foreground">= {custom} kg CO₂ emitted</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { icon: Trees,      label: "Trees to offset", value: Math.ceil(monthly / 21.7),       unit: "trees",   color: GREEN  },
          { icon: Car,        label: "Km driven",       value: Math.round(monthly / 0.21).toLocaleString(), unit: "km",  color: PEAK   },
          { icon: Smartphone, label: "Phone charges",   value: Math.round(monthly / 0.0085).toLocaleString(), unit: "",  color: "#6366f1" },
        ].map((e, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-4 text-center">
            <e.icon size={20} className="mx-auto mb-2" style={{ color: e.color }} />
            <p className="text-xl font-semibold text-foreground">{e.value}</p>
            <p className="text-xs text-muted-foreground">{e.unit} {e.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-lg p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Monthly CO₂ (kg) — This Year</p>
        <ResponsiveContainer width="100%" height={220} aria-label="Monthly CO2 emissions bar chart">
          <BarChart data={co2Data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} unit=" kg" />
            <Tooltip {...tip} formatter={(v: number) => [`${v} kg`, "CO₂"]} />
            <Bar dataKey="co2" radius={[3, 3, 0, 0]}>
              {co2Data.map((_, i) => <Cell key={i} fill={i === peakCO2 ? PEAK : GREEN} fillOpacity={i === peakCO2 ? 1 : 0.65} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  );
}
