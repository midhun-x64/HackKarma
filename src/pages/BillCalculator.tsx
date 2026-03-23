import { Layout } from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { Info } from "lucide-react";
import { calculateKSEBBill } from "@/lib/billing";
import { monthUnitsSoFar, projectedMonthUnits, remainingDays } from "@/data/mockData";
import { useState } from "react";

export default function BillCalculator() {
  const { activeHousehold } = useAuth();
  const [custom, setCustom] = useState(monthUnitsSoFar);
  const now  = calculateKSEBBill(monthUnitsSoFar);
  const proj = calculateKSEBBill(projectedMonthUnits);
  const calc = calculateKSEBBill(custom);

  const Row = ({ l, v, bold = false }: { l: string; v: string; bold?: boolean }) => (
    <div className={`flex justify-between py-2 text-sm border-t border-border ${bold ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
      <span>{l}</span>
      <span className={bold ? "text-primary" : "text-foreground"}>{v}</span>
    </div>
  );

  const Card = ({ title, bill, sub }: { title: string; bill: ReturnType<typeof calculateKSEBBill>; sub?: string }) => (
    <div className="bg-card border border-border rounded-lg p-4">
      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
      <p className="text-3xl font-semibold text-foreground mb-0.5">₹{bill.grandTotal.toFixed(2)}</p>
      {sub && <p className="text-xs text-muted-foreground mb-4">{sub}</p>}
      <div className="mt-3">
        <p className="text-xs text-muted-foreground mb-1">Slab charges</p>
        {bill.slabs.map((s, i) => (
          <div key={i} className="flex justify-between py-1.5 text-xs border-t border-border text-muted-foreground">
            <span>{s.label}</span>
            <span>{s.units.toFixed(0)} u @ ₹{s.rate} = <span className="text-foreground">₹{s.charge.toFixed(2)}</span></span>
          </div>
        ))}
        <Row l="Energy Charge"         v={`₹${bill.energyCharge.toFixed(2)}`} />
        <Row l="Fixed Charge"          v={`₹${bill.fixedCharge.toFixed(2)}`} />
        <Row l="Electricity Duty (10%)" v={`₹${bill.electricityDuty.toFixed(2)}`} />
        <Row l="Fuel Cost Adj."        v={`₹${bill.fca.toFixed(2)}`} />
        <Row l="Grand Total"           v={`₹${bill.grandTotal.toFixed(2)}`} bold />
      </div>
    </div>
  );

  return (
    <Layout title={`Bill Calculator — ${activeHousehold?.name || "Home"}`} subtitle="Simulate electricity charges">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <Card title="Bill as of now" bill={now} sub={`${monthUnitsSoFar} units consumed`} />
        <Card title="Expected by month end" bill={proj} sub={`${projectedMonthUnits} units projected · ${remainingDays} days remaining`} />
      </div>

      <div className="bg-card border border-border rounded-lg p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Custom Calculator</p>
        <div className="flex items-center gap-3 mb-4">
          <input type="number" value={custom}
            onChange={(e) => setCustom(Math.max(0, Number(e.target.value)))}
            className="w-36 px-3 py-2 bg-muted border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary" />
          <span className="text-sm text-muted-foreground">units</span>
          <span className="ml-auto text-xl font-semibold text-primary">₹{calc.grandTotal.toFixed(2)}</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[
            { l: "Energy", v: `₹${calc.energyCharge.toFixed(0)}` },
            { l: "Fixed",  v: `₹${calc.fixedCharge.toFixed(0)}` },
            { l: "Duty",   v: `₹${calc.electricityDuty.toFixed(0)}` },
            { l: "FCA",    v: `₹${calc.fca.toFixed(0)}` },
          ].map((s, i) => (
            <div key={i} className="bg-muted rounded-md p-2 text-center">
              <p className="text-sm font-medium text-foreground">{s.v}</p>
              <p className="text-xs text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
