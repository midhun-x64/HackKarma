import { Layout } from "@/components/Layout";
import {
  todayEnergyKWh, todayWaterLitres, monthUnitsSoFar,
  dailyEnergy, hourlyEnergy, peakHourIdx, peakDayIdx,
} from "@/data/mockData";
import { calculateKSEBBill } from "@/lib/billing";
import { Zap, Droplets, IndianRupee, Wind } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const GREEN = "#22c55e";
const TEAL  = "#14b8a6";
const PEAK  = "#f97316";

const bill    = calculateKSEBBill(monthUnitsSoFar);
const carbon  = parseFloat((monthUnitsSoFar * 0.82).toFixed(1));
const BUDGET  = 1400;

const tip = { contentStyle: { background: "#0d1117", border: "1px solid #1e2736", borderRadius: "6px", fontSize: "12px" }, labelStyle: { color: "#6b7280" } };

export default function Dashboard() {
  const budgetPct  = Math.min((bill.grandTotal / BUDGET) * 100, 100);
  const peakHour   = hourlyEnergy[peakHourIdx];
  const peakDay    = dailyEnergy[peakDayIdx];

  return (
    <Layout title="Dashboard" subtitle="March 2025">
      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Today's Energy", value: `${todayEnergyKWh} kWh`,       icon: Zap,          color: GREEN },
          { label: "Today's Water",  value: `${todayWaterLitres} L`,         icon: Droplets,     color: TEAL  },
          { label: "Month Bill",     value: `₹${bill.grandTotal.toFixed(0)}`, icon: IndianRupee,  color: "#a78bfa" },
          { label: "CO₂ Footprint",  value: `${carbon} kg`,                  icon: Wind,         color: "#6ee7b7" },
        ].map((s, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground">{s.label}</span>
              <s.icon size={14} style={{ color: s.color }} />
            </div>
            <p className="text-2xl font-semibold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-5">
        {/* Peak info */}
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Peak Today</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Hour</span>
              <span className="text-sm font-medium text-foreground">{peakHour.time} &middot; {peakHour.kWh} kWh</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Day</span>
              <span className="text-sm font-medium text-foreground">{peakDay.day} &middot; {peakDay.kWh} kWh</span>
            </div>
          </div>
        </div>

        {/* Budget */}
        <div className="bg-card border border-border rounded-lg p-4 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Budget</p>
            <span className="text-xs text-muted-foreground">₹{bill.grandTotal.toFixed(0)} / ₹{BUDGET}</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-3">
            <div className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${budgetPct}%`,
                background: budgetPct > 90 ? "#ef4444" : budgetPct > 70 ? PEAK : GREEN,
              }} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: "Used",      v: `₹${bill.grandTotal.toFixed(0)}` },
              { l: "Remaining", v: `₹${Math.max(0, BUDGET - bill.grandTotal).toFixed(0)}` },
              { l: "Month Units", v: `${monthUnitsSoFar} kWh` },
            ].map((s, i) => (
              <div key={i} className="bg-muted rounded-md p-2">
                <p className="text-sm font-medium text-foreground">{s.v}</p>
                <p className="text-xs text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hourly chart */}
      <div className="bg-card border border-border rounded-lg p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Today — Hourly Energy (kWh)</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={hourlyEnergy} margin={{ top: 0, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="time" tick={{ fill: "#4b5563", fontSize: 10 }} tickLine={false} axisLine={false} interval={2} />
            <YAxis tick={{ fill: "#4b5563", fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip {...tip} formatter={(v: number) => [`${v} kWh`, ""]} />
            <Bar dataKey="kWh" radius={[3, 3, 0, 0]}>
              {hourlyEnergy.map((_, i) => (
                <Cell key={i} fill={i === peakHourIdx ? PEAK : GREEN} fillOpacity={i === peakHourIdx ? 1 : 0.65} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  );
}
