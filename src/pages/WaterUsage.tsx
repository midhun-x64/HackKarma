import { useState } from "react";
import { Layout } from "@/components/Layout";
import {
  hourlyWater, dailyWater, weeklyWater, monthlyWater, getPeakIndex,
  waterQualityParams, monthlyWaterQuality,
  WATER_QUALITY_INDEX, WATER_SAFE_PCT, ICMR_SAFE_PCT, ICMR_DAILY_LITRES,
} from "@/data/mockData";
import { CITY_WATER_AVG_LPD, topConsumingWards, lowestConsumingWards } from "@/data/waterDataset";
import { useAuth } from "@/contexts/AuthContext";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line, CartesianGrid,
} from "recharts";

const TABS = ["Hourly", "Daily", "Weekly", "Monthly"] as const;
type Tab = typeof TABS[number];

const TEAL  = "#14b8a6";
const PEAK  = "#f97316";
const GRID  = "#1a2130";
const GOOD  = "#22c55e";
const WARN  = "#f59e0b";
const DANGER= "#ef4444";

const tip = {
  contentStyle: { background: "#0d1117", border: "1px solid #1e2736", borderRadius: "6px", fontSize: "12px" },
  labelStyle:   { color: "#6b7280" },
};

const statusColor = (s: string) =>
  s === "good" ? GOOD : s === "warning" ? WARN : DANGER;

export default function WaterUsage() {
  const { activeHousehold } = useAuth();
  const [tab, setTab] = useState<Tab>("Hourly");

  const map: Record<Tab, { data: unknown[]; xKey: string; yKey: string; peak: number }> = {
    Hourly:  { data: hourlyWater,  xKey: "time",  yKey: "litres", peak: getPeakIndex(hourlyWater,  "litres") },
    Daily:   { data: dailyWater,   xKey: "day",   yKey: "litres", peak: getPeakIndex(dailyWater,   "litres") },
    Weekly:  { data: weeklyWater,  xKey: "week",  yKey: "litres", peak: getPeakIndex(weeklyWater,  "litres") },
    Monthly: { data: monthlyWater, xKey: "month", yKey: "litres", peak: getPeakIndex(monthlyWater, "litres") },
  };

  const { data, xKey, yKey, peak } = map[tab];
  const rows = data as Record<string, number | string>[];
  const total   = rows.reduce((s, d) => s + Number(d[yKey]), 0);
  const avg     = total / rows.length;
  const peakVal = rows[peak][yKey];

  // Scale user household consumption by size vs baseline of 4
  const scale = activeHousehold ? activeHousehold.size / 4 : 1;
  const userAvgWater = Math.round(ICMR_DAILY_LITRES * (activeHousehold?.size || 4));

  const wqiColor = WATER_QUALITY_INDEX >= 70 ? GOOD : WATER_QUALITY_INDEX >= 40 ? WARN : DANGER;

  return (
    <Layout title="Water Usage" subtitle="Consumption & quality — ICMR + field sample data">

      {/* ── WQI Summary strip ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Water Quality Index", value: `${WATER_QUALITY_INDEX}/100`, color: wqiColor },
          { label: "Samples Potable",     value: `${WATER_SAFE_PCT}%`,          color: TEAL     },
          { label: "ICMR Sites Safe",     value: `${ICMR_SAFE_PCT}%`,           color: GOOD     },
          { label: "ICMR Min. Std.",      value: `${ICMR_DAILY_LITRES} L/day`,  color: "#a78bfa" },
        ].map((s, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-2">{s.label}</p>
            <p className="text-2xl font-semibold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* ── Tabs ──────────────────────────────────────────────────── */}
      <div className="flex gap-1 mb-5 p-1 bg-muted rounded-lg w-fit">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-md text-sm transition-colors
              ${tab === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            {t}
          </button>
        ))}
      </div>

      {/* ── Usage chart ───────────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{tab} Consumption</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: TEAL }} />Normal</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm inline-block" style={{ background: PEAK }} />Peak</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220} aria-label={`${tab} water consumption chart`}>
          {tab === "Monthly" ? (
            <LineChart data={data as object[]} margin={{ top: 4, right: 8, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
              <XAxis dataKey={xKey} tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tip} formatter={(v: number) => [`${v.toLocaleString()} L`, "Water"]} />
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
              <Tooltip {...tip} formatter={(v: number) => [`${v.toLocaleString()} L`, "Water"]} />
              <Bar dataKey={yKey} radius={[3, 3, 0, 0]}>
                {rows.map((_, i) => <Cell key={i} fill={i === peak ? PEAK : TEAL} fillOpacity={i === peak ? 1 : 0.65} />)}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* ── Stats row ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 mb-5">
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

      {/* ── Water Quality Parameters (ICMR data) ───────────────────── */}
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
          Water Quality Parameters — ICMR &amp; Field Sample Averages
        </p>
        <div className="space-y-3">
          {waterQualityParams.map((param, i) => {
            const range = param.max - param.min;
            const clampedVal = Math.min(param.max, Math.max(param.min, param.value as number));
            const pct = range > 0 ? ((clampedVal - param.min) / range) * 100 : 50;
            const color = statusColor(param.status as string);
            return (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-muted-foreground">{param.name}</span>
                  <span className="text-sm font-medium text-foreground">
                    {param.value}{param.unit && <span className="text-xs text-muted-foreground ml-1">{param.unit}</span>}
                    <span className="ml-2 text-xs px-1.5 py-0.5 rounded" style={{ background: color + "22", color }}>
                      {param.status}
                    </span>
                  </span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    role="progressbar"
                    aria-valuenow={Number(param.value)}
                    aria-valuemin={param.min as number}
                    aria-valuemax={param.max as number}
                    aria-label={`${param.name}: ${param.value}${param.unit}`}
                    className="h-full rounded-full"
                    style={{ width: `${Math.min(100, pct)}%`, background: color }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-0.5">
                  <span>{param.min}{param.unit}</span>
                  <span>Safe: {param.min}–{param.max}{param.unit}</span>
                  <span>{param.max}{param.unit}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── City Benchmarks (Trained from CSV) ───────────────────── */}
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4 flex items-center justify-between">
          <span>City Benchmarks (Avg {CITY_WATER_AVG_LPD.toLocaleString()} L/day)</span>
          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px]">Dataset Trained</span>
        </p>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-muted/50 p-3 rounded-lg border border-border">
            <div>
              <p className="text-xs text-muted-foreground">Your Household Average</p>
              <p className="text-lg font-semibold text-foreground">{userAvgWater.toLocaleString()} L <span className="text-xs font-normal text-muted-foreground">/day</span></p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">City Average</p>
              <p className="text-lg font-semibold text-foreground">{CITY_WATER_AVG_LPD.toLocaleString()} L <span className="text-xs font-normal text-muted-foreground">/day</span></p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2 border-b border-border pb-1">Highest Consuming Wards</p>
              {topConsumingWards.map((w, i) => (
                <div key={i} className="flex justify-between items-center py-1.5">
                  <span className="text-xs text-foreground font-medium truncate pr-2" title={w.ward}>{w.ward}</span>
                  <span className="text-xs text-muted-foreground whitespace-nowrap text-destructive">{w.litresPerHousehold.toLocaleString()} L/day</span>
                </div>
              ))}
            </div>

            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2 border-b border-border pb-1">Lowest Consuming Wards</p>
              {lowestConsumingWards.map((w, i) => (
                <div key={i} className="flex justify-between items-center py-1.5">
                  <span className="text-xs text-foreground font-medium truncate pr-2" title={w.ward}>{w.ward}</span>
                  <span className="text-xs text-muted-foreground whitespace-nowrap text-green-500">{w.litresPerHousehold.toLocaleString()} L/day</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Monthly WQI trend ──────────────────────────────────────── */}
      <div className="bg-card border border-border rounded-lg p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
          Monthly Water Quality Index Trend
        </p>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={monthlyWaterQuality} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
            <XAxis dataKey="month" tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: "#4b5563", fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip {...tip} formatter={(v: number) => [`${v}/100`, "WQI"]} />
            <Line type="monotone" dataKey="wqi" stroke={TEAL} strokeWidth={2}
              dot={(p) => <circle key={p.index} cx={p.cx} cy={p.cy} r={3} fill={TEAL} stroke="none" />} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          WQI drops Jun–Aug (monsoon: higher BOD &amp; coliform from runoff) · Source: ICMR + {(4252).toLocaleString()} field samples
        </p>
      </div>
    </Layout>
  );
}
