import { useState } from "react";
import { Layout } from "@/components/Layout";
import { monthUnitsSoFar, projectedMonthUnits } from "@/data/mockData";
import { calculateKSEBBill } from "@/lib/billing";
import { useAuth } from "@/contexts/AuthContext";
import { AlertTriangle, AlertCircle, CheckCircle } from "lucide-react";

export default function BudgetAlerts() {
  const { activeHousehold } = useAuth();
  const defaultBudget = activeHousehold?.budget ?? 1400;
  const [budget, setBudget] = useState(defaultBudget);
  const [input,  setInput]  = useState(String(defaultBudget));
  const [inputErr, setInputErr] = useState("");

  const billNow  = calculateKSEBBill(monthUnitsSoFar).grandTotal;
  const billProj = calculateKSEBBill(projectedMonthUnits).grandTotal;

  const nowPct  = Math.min((billNow  / budget) * 100, 100);
  const projPct = Math.min((billProj / budget) * 100, 100);
  const barColor = (p: number) => p >= 100 ? "#ef4444" : p >= 80 ? "#f97316" : "#22c55e";

  const over   = billNow  > budget;
  const projOv = billProj > budget;

  return (
    <Layout title="Budget & Alerts" subtitle="Monthly spending monitor">
      {over ? (
        <div className="flex items-center gap-3 p-3 rounded-lg border border-destructive/30 bg-destructive/8 mb-4 text-sm">
          <AlertCircle size={16} className="text-destructive flex-shrink-0" />
          <span className="text-destructive font-medium">🚨 Budget exceeded by ₹{(billNow - budget).toFixed(0)}</span>
        </div>
      ) : projOv ? (
        <div className="flex items-center gap-3 p-3 rounded-lg border border-peak/30 bg-peak/8 mb-4 text-sm" style={{ "--peak": "28 90% 52%" } as React.CSSProperties}>
          <AlertTriangle size={16} className="text-peak flex-shrink-0" />
          <span style={{ color: "#f97316" }} className="font-medium">⚠️ Projected to exceed budget by ₹{(billProj - budget).toFixed(0)}</span>
        </div>
      ) : (
        <div className="flex items-center gap-3 p-3 rounded-lg border border-primary/20 bg-primary/6 mb-4 text-sm">
          <CheckCircle size={16} className="text-primary flex-shrink-0" />
          <span className="text-primary">✅ On track — within budget</span>
        </div>
      )}

      {/* Budget setter */}
      <div className="bg-card border border-border rounded-lg p-4 mb-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Set Budget</p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">₹</span>
          <input
            type="number"
            value={input}
            onChange={(e) => { setInput(e.target.value); setInputErr(""); }}
            aria-label="Monthly budget in rupees"
            aria-invalid={!!inputErr}
            aria-describedby={inputErr ? "budget-err" : undefined}
            className={`w-36 px-3 py-2 bg-muted border rounded-md text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary
              ${inputErr ? "border-destructive" : "border-border"}`}
          />
          <button
            onClick={() => {
              const v = Number(input);
              if (!input || isNaN(v) || v < 1) { setInputErr("Enter a valid amount ≥ ₹1"); return; }
              setBudget(v);
              setInputErr("");
            }}
            className="px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Save
          </button>
          <span className="text-xs text-muted-foreground">Current: ₹{budget.toLocaleString()}</span>
          {inputErr && <p id="budget-err" className="w-full text-xs text-destructive mt-1">{inputErr}</p>}
        </div>
      </div>

      {/* Progress bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        {[
          { label: "Bill so far",           pct: nowPct,  val: billNow  },
          { label: "Projected end of month", pct: projPct, val: billProj },
        ].map((s, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <span className="text-sm font-medium text-foreground">{s.pct.toFixed(0)}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-2">
              <div
                role="progressbar"
                aria-valuenow={Math.round(s.pct)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${s.label}: ${s.pct.toFixed(0)}% of budget`}
                className="h-full rounded-full"
                style={{ width: `${s.pct}%`, background: barColor(s.pct) }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>₹{s.val.toFixed(0)}</span>
              <span>₹{budget}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-3">
        {[
          { l: "Budget",    v: `₹${budget}`,                                  c: "#22c55e"  },
          { l: "Now",       v: `₹${billNow.toFixed(0)}`,                      c: barColor(nowPct)  },
          { l: "Projected", v: `₹${billProj.toFixed(0)}`,                     c: barColor(projPct) },
          { l: "Remaining", v: `₹${Math.max(0, budget - billNow).toFixed(0)}`, c: "#14b8a6" },
        ].map((s, i) => (
          <div key={i} className="bg-card border border-border rounded-lg p-3">
            <p className="text-base font-semibold" style={{ color: s.c }}>{s.v}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.l}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
