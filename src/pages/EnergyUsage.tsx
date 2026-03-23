import { useState } from "react";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { hourlyEnergy, dailyEnergy, weeklyEnergy, monthlyEnergy, getPeakIndex } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, CartesianGrid } from "recharts";

const TABS = ["Hourly", "Daily", "Weekly", "Monthly"] as const;
type Tab = typeof TABS[number];

const GREEN = "#22c55e";
const PEAK  = "#f97316";
const GRID  = "#1a2130";
const tip   = { contentStyle: { background: "#0d1117", border: "1px solid #1e2736", borderRadius: "6px", fontSize: "12px" }, labelStyle: { color: "#6b7280" } };

export default function EnergyUsage() {
  const { activeHousehold } = useAuth();
  const [tab, setTab] = useState<Tab>("Hourly");

  const scale = activeHousehold ? activeHousehold.connectedLoad / 7.86 : 1;

  const map: Record<Tab, { data: unknown[]; xKey: string; yKey: string; peak: number }> = {
    Hourly:  { data: hourlyEnergy,  xKey: "time",  yKey: "kWh", peak: getPeakIndex(hourlyEnergy,  "kWh") },
    Daily:   { data: dailyEnergy,   xKey: "day",   yKey: "kWh", peak: getPeakIndex(dailyEnergy,   "kWh") },
    Weekly:  { data: weeklyEnergy,  xKey: "week",  yKey: "kWh", peak: getPeakIndex(weeklyEnergy,  "kWh") },
    Monthly: { data: monthlyEnergy, xKey: "month", yKey: "kWh", peak: getPeakIndex(monthlyEnergy, "kWh") },
  };

  const { data, xKey, yKey, peak } = map[tab];

  const rows = (data as Record<string, number | string>[]).map(row => ({
    ...row,
    [yKey]: Number(((row[yKey] as number) * scale).toFixed(2))
  }));

  const total = rows.reduce((s, d) => s + Number(d[yKey]), 0);
  const avg   = total / rows.length;
  const peakVal = rows[peak][yKey];
  return (
    <Layout title={`Energy Usage — ${activeHousehold?.name || "Home"}`} subtitle="Electricity consumption (kWh)">
      <div className="flex gap-1 mb-5 p-1 bg-muted rounded-lg w-fit">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            role="tab"
            aria-selected={tab === t}
            aria-controls="energy-chart"
            className={`px-3 py-1.5 rounded-md text-sm transition-colors
              ${tab === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{tab} Consumption</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: GREEN }} />Normal</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: PEAK }} />Peak</span>
          </div>
        </div>
        <ResponsiveContainer id="energy-chart" width="100%" height={280} aria-label={`${tab} energy consumption chart`}>
          {tab === "Monthly" ? (
            <LineChart data={rows} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
              <XAxis dataKey={xKey} tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tip} formatter={(v: number) => [`${v} kWh`, "Energy"]} />
              <Line type="monotone" dataKey={yKey} stroke={GREEN} strokeWidth={2} dot={(p) => {
                const { cx, cy, index } = p;
                return <circle key={index} cx={cx} cy={cy} r={index === peak ? 5 : 3} fill={index === peak ? PEAK : GREEN} stroke="none" />;
              }} />
            </LineChart>
          ) : (
            <BarChart data={rows} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
              <XAxis dataKey={xKey} tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tip} formatter={(v: number) => [`${v} kWh`, "Energy"]} />
              <Bar dataKey={yKey} radius={[3, 3, 0, 0]}>
                {rows.map((_, i) => <Cell key={i} fill={i === peak ? PEAK : GREEN} fillOpacity={i === peak ? 1 : 0.65} />)}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total",   value: `${total.toFixed(1)} kWh` },
          { label: "Average", value: `${avg.toFixed(1)} kWh`   },
          { label: "Peak",    value: `${peakVal} kWh`          },
        ].map((s, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-3">
            <p className="text-base font-semibold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
