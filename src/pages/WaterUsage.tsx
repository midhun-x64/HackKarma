import { useState } from "react";
import { Layout } from "@/components/Layout";
import { hourlyWater, dailyWater, weeklyWater, monthlyWater, getPeakIndex } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, CartesianGrid } from "recharts";

const TABS = ["Hourly", "Daily", "Weekly", "Monthly"] as const;
type Tab = typeof TABS[number];

const TEAL = "#14b8a6";
const PEAK = "#f97316";
const GRID = "#1a2130";
const tip  = { contentStyle: { background: "#0d1117", border: "1px solid #1e2736", borderRadius: "6px", fontSize: "12px" }, labelStyle: { color: "#6b7280" } };

export default function WaterUsage() {
  const [tab, setTab] = useState<Tab>("Hourly");

  const map: Record<Tab, { data: unknown[]; xKey: string; yKey: string; peak: number }> = {
    Hourly:  { data: hourlyWater,  xKey: "time",  yKey: "litres", peak: getPeakIndex(hourlyWater,  "litres") },
    Daily:   { data: dailyWater,   xKey: "day",   yKey: "litres", peak: getPeakIndex(dailyWater,   "litres") },
    Weekly:  { data: weeklyWater,  xKey: "week",  yKey: "litres", peak: getPeakIndex(weeklyWater,  "litres") },
    Monthly: { data: monthlyWater, xKey: "month", yKey: "litres", peak: getPeakIndex(monthlyWater, "litres") },
  };

  const { data, xKey, yKey, peak } = map[tab];
  const rows = data as Record<string, number | string>[];
  const total = rows.reduce((s, d) => s + Number(d[yKey]), 0);
  const avg   = total / rows.length;
  const peakVal = rows[peak][yKey];

  return (
    <Layout title="Water Usage" subtitle="Consumption in litres">
      <div className="flex gap-1 mb-5 p-1 bg-muted rounded-lg w-fit">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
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
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: TEAL }} />Normal</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: PEAK }} />Peak</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          {tab === "Monthly" ? (
            <LineChart data={data as object[]} margin={{ top: 4, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
              <XAxis dataKey={xKey} tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tip} formatter={(v: number) => [`${v} L`, "Water"]} />
              <Line type="monotone" dataKey={yKey} stroke={TEAL} strokeWidth={2} dot={(p) => {
                const { cx, cy, index } = p;
                return <circle key={index} cx={cx} cy={cy} r={index === peak ? 5 : 3} fill={index === peak ? PEAK : TEAL} stroke="none" />;
              }} />
            </LineChart>
          ) : (
            <BarChart data={data as object[]} margin={{ top: 4, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
              <XAxis dataKey={xKey} tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tip} formatter={(v: number) => [`${v} L`, "Water"]} />
              <Bar dataKey={yKey} radius={[3, 3, 0, 0]}>
                {rows.map((_, i) => <Cell key={i} fill={i === peak ? PEAK : TEAL} fillOpacity={i === peak ? 1 : 0.65} />)}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total",   value: `${total.toLocaleString()} L` },
          { label: "Average", value: `${Math.round(avg).toLocaleString()} L` },
          { label: "Peak",    value: `${peakVal} L` },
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
