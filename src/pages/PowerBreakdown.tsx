import { Layout } from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#f97316", "#22c55e", "#14b8a6", "#6366f1", "#eab308", "#a78bfa"];

export default function PowerBreakdown() {
  const { activeHousehold } = useAuth();

  // Dynamic breakdown based on household type and connected load
  const type = activeHousehold?.type || "apartment";
  const loadScale = activeHousehold ? activeHousehold.connectedLoad / 7.86 : 1;
  const monthKWh = 438 * loadScale; // baseline

  const breakdownData = type === "office" ? [
    { name: "HVAC (AC)",     kWh: Math.round(monthKWh * 0.45), percent: 45 },
    { name: "Workstations",  kWh: Math.round(monthKWh * 0.30), percent: 30 },
    { name: "Server Rack",   kWh: Math.round(monthKWh * 0.15), percent: 15 },
    { name: "Lighting",      kWh: Math.round(monthKWh * 0.07), percent: 7 },
    { name: "Pantry",        kWh: Math.round(monthKWh * 0.03), percent: 3 },
  ] : type === "hostel" ? [
    { name: "Water Heating", kWh: Math.round(monthKWh * 0.35), percent: 35 },
    { name: "Kitchen/Mess",  kWh: Math.round(monthKWh * 0.25), percent: 25 },
    { name: "Lighting",      kWh: Math.round(monthKWh * 0.20), percent: 20 },
    { name: "Fans",          kWh: Math.round(monthKWh * 0.15), percent: 15 },
    { name: "Other",         kWh: Math.round(monthKWh * 0.05), percent: 5 },
  ] : [
    { name: "Air Conditioner", kWh: Math.round(monthKWh * 0.41), percent: 41 },
    { name: "Refrigerator",    kWh: Math.round(monthKWh * 0.18), percent: 18 },
    { name: "Water Heater",    kWh: Math.round(monthKWh * 0.15), percent: 15 },
    { name: "Motor Pump",      kWh: Math.round(monthKWh * 0.12), percent: 12 },
    { name: "Lighting & Fans", kWh: Math.round(monthKWh * 0.09), percent: 9 },
    { name: "Other",           kWh: Math.round(monthKWh * 0.05), percent: 5 },
  ];

  const sorted = [...breakdownData].sort((a, b) => b.kWh - a.kWh);

  return (
    <Layout title={`Power Breakdown — ${activeHousehold?.name || "Home"}`} subtitle="Consumption by appliance category">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Distribution</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={breakdownData} cx="50%" cy="50%" innerRadius={64} outerRadius={108} paddingAngle={2} dataKey="kWh" nameKey="name">
                {breakdownData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#0d1117", border: "1px solid #1e2736", borderRadius: "6px", fontSize: "12px" }}
                formatter={(v: number, name: string) => [`${v} kWh`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4 justify-center">
            {breakdownData.map((r, i) => (
              <div key={r.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                {r.name}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Ranked by Usage</p>
          <div className="space-y-4 mt-2">
            {sorted.map((room, i) => {
              const color = COLORS[breakdownData.indexOf(room) % COLORS.length];
              return (
                <div key={room.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-4">#{i + 1}</span>
                      <span className="text-sm text-foreground">{room.name}</span>
                      {i === 0 && <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "#f9731620", color: "#f97316" }}>Top</span>}
                    </div>
                    <span className="text-sm font-medium text-foreground">{room.kWh} kWh</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${room.percent}%`, background: color }} />
                  </div>
                  <p className="text-xs text-muted-foreground text-right mt-0.5">{room.percent}%</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
