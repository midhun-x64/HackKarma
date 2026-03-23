import { useMemo } from "react";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { hourlyEnergy, dailyEnergy, weeklyEnergy, peakHourIdx, peakDayIdx, peakWeekIdx } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from "recharts";

const GREEN = "#22c55e";
const PEAK  = "#f97316";
const TEAL  = "#14b8a6";
const GRID  = "#1a2130";
const tip   = { contentStyle: { background: "#0d1117", border: "1px solid #1e2736", borderRadius: "6px", fontSize: "12px" }, labelStyle: { color: "#6b7280" } };

export default function PeakInsights() {
  const { activeHousehold } = useAuth();
  const scale = activeHousehold ? activeHousehold.connectedLoad / 7.86 : 1;

  const hEnergy = useMemo(() => hourlyEnergy.map(d => ({ ...d, kWh: Number((d.kWh * scale).toFixed(2)) })), [scale]);
  const dEnergy = useMemo(() => dailyEnergy.map(d => ({ ...d, kWh: Number((d.kWh * scale).toFixed(2)) })), [scale]);
  const wEnergy = useMemo(() => weeklyEnergy.map(d => ({ ...d, kWh: Number((d.kWh * scale).toFixed(2)) })), [scale]);

  // useMemo prevents re-sorting on every render
  const sortedHours = useMemo(
    () => [...hEnergy].map((d, i) => ({ ...d, origIdx: i })).sort((a, b) => b.kWh - a.kWh),
    [hEnergy]
  );

  return (
    <Layout title={`Peak Insights — ${activeHousehold?.name || "Home"}`} subtitle="Highest usage periods">
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: "Peak Hour",  value: hEnergy[peakHourIdx].time,    sub: `${hEnergy[peakHourIdx].kWh} kWh`,  color: PEAK  },
          { label: "Peak Day",   value: dEnergy[peakDayIdx].day,       sub: `${dEnergy[peakDayIdx].kWh} kWh`,    color: "#a78bfa" },
          { label: "Peak Week",  value: wEnergy[peakWeekIdx].week,    sub: `${wEnergy[peakWeekIdx].kWh} kWh`,  color: TEAL  },
        ].map((c, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-4" role="status" aria-label={`${c.label}: ${c.value}, ${c.sub}`}>
            <p className="text-xs text-muted-foreground mb-2">{c.label}</p>
            <p className="text-xl font-semibold" style={{ color: c.color }}>{c.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{c.sub}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Hours Ranked — Today</p>
        <ResponsiveContainer width="100%" height={300} aria-label="Hourly energy usage ranked from highest to lowest">
          <BarChart data={sortedHours} layout="vertical" margin={{ top: 0, right: 24, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID} horizontal={false} />
            <XAxis type="number" tick={{ fill: "#4b5563", fontSize: 10 }} tickLine={false} axisLine={false} unit=" kWh" />
            <YAxis type="category" dataKey="time" tick={{ fill: "#4b5563", fontSize: 10 }} tickLine={false} axisLine={false} width={36} />
            <Tooltip {...tip} formatter={(v: number) => [`${v} kWh`, ""]} />
            <Bar dataKey="kWh" radius={[0, 3, 3, 0]}>
              {sortedHours.map((_, i) => (
                <Cell
                  key={i}
                  fill={i === 0 ? PEAK : GREEN}
                  fillOpacity={i === 0 ? 1 : 0.5 + 0.4 * (sortedHours.length - i) / sortedHours.length}
                  aria-label={i === 0 ? "Peak hour" : undefined}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          <span className="inline-block w-2 h-2 rounded-sm mr-1" style={{ background: PEAK }} aria-hidden="true" />Peak hour
          <span className="inline-block w-2 h-2 rounded-sm mx-1 ml-3" style={{ background: GREEN }} aria-hidden="true" />Other hours
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Daily — This Week",    data: dEnergy,  xKey: "day",  yKey: "kWh", peakI: peakDayIdx,  color: GREEN },
          { label: "Weekly — This Month",  data: wEnergy, xKey: "week", yKey: "kWh", peakI: peakWeekIdx, color: TEAL  },
        ].map((c, idx) => (
          <div key={idx} className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">{c.label}</p>
            <ResponsiveContainer width="100%" height={160} aria-label={c.label}>
              <BarChart data={c.data} margin={{ top: 0, right: 8, left: -20, bottom: 0 }}>
                <XAxis dataKey={c.xKey} tick={{ fill: "#4b5563", fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "#4b5563", fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip {...tip} formatter={(v: number) => [`${v} kWh`, ""]} />
                <Bar dataKey={c.yKey} radius={[3, 3, 0, 0]}>
                  {c.data.map((_, i) => <Cell key={i} fill={i === c.peakI ? PEAK : c.color} fillOpacity={i === c.peakI ? 1 : 0.65} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>
    </Layout>
  );
}
