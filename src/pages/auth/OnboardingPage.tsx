import { useState } from "react";
import { useAuth, type TariffBoard } from "@/contexts/AuthContext";
import { Home, Building2, TreePine, Hotel, ChevronRight, Leaf } from "lucide-react";
import type { Household } from "@/lib/auth";

const TYPES: { value: Household["type"]; label: string; icon: typeof Home; desc: string }[] = [
  { value: "apartment", label: "Apartment",      icon: Home,      desc: "Flat / urban housing" },
  { value: "villa",     label: "Villa / House",  icon: TreePine,  desc: "Independent house" },
  { value: "office",    label: "Office",          icon: Building2, desc: "Commercial space" },
  { value: "hostel",    label: "Hostel / PG",    icon: Hotel,     desc: "Shared accommodation" },
];

const CITIES = ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Delhi", "Kolkata", "Ahmedabad", "Pune"];
const TARIFFS: TariffBoard[] = ["KSEB", "BESCOM", "MSEB", "TNERC", "APSPDCL"];

interface Props {
  onDone: () => void;
}

export default function OnboardingPage({ onDone }: Props) {
  const { user, createHousehold } = useAuth();

  const [step, setStep]         = useState(0);
  const [name, setName]         = useState("My Home");
  const [type, setType]         = useState<Household["type"]>("apartment");
  const [location, setLocation] = useState("Kochi");
  const [customCity, setCustomCity] = useState("");
  const [size, setSize]         = useState(3);
  const [budget, setBudget]     = useState(1500);
  const [tariff, setTariff]     = useState<TariffBoard>("KSEB");
  const [load, setLoad]         = useState(7.86);
  const [error, setError]       = useState("");

  const city = location === "Other" ? customCity : location;

  const finish = async () => {
    if (!city.trim()) { setError("Please enter your city."); return; }
    try {
      await createHousehold({
        name: name.trim() || "My Home",
        type,
        location: city.trim(),
        size,
        budget,
        tariff,
        connectedLoad: load,
      });
      onDone();
    } catch (e) {
      setError(String(e));
    }
  };

  const steps = [
    /* Step 0 — Name & Type */
    <div key="type" className="space-y-5">
      <div>
        <label htmlFor="hh-name" className="block text-xs font-medium text-muted-foreground mb-1.5">
          Household Name
        </label>
        <input
          id="hh-name" type="text" value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. My Home, Parents' House, Office"
          className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-shadow"
        />
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground mb-2">Property Type</p>
        <div className="grid grid-cols-2 gap-2">
          {TYPES.map((t) => (
            <button
              key={t.value} type="button"
              onClick={() => setType(t.value)}
              className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all
                ${type === t.value ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40"}`}
            >
              <t.icon size={16} aria-hidden="true" />
              <div>
                <p className="text-xs font-medium leading-tight">{t.label}</p>
                <p className="text-[10px] opacity-70">{t.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>,

    /* Step 1 — Location & Size */
    <div key="location" className="space-y-5">
      <div>
        <label htmlFor="city-sel" className="block text-xs font-medium text-muted-foreground mb-1.5">City</label>
        <select
          id="city-sel" value={location} onChange={(e) => setLocation(e.target.value)}
          className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
        >
          {CITIES.map((c) => <option key={c}>{c}</option>)}
          <option value="Other">Other…</option>
        </select>
        {location === "Other" && (
          <input
            type="text" value={customCity} onChange={(e) => setCustomCity(e.target.value)}
            placeholder="Enter city name"
            className="mt-2 w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        )}
      </div>
      <div>
        <label className="block text-xs font-medium text-muted-foreground mb-1.5">
          Number of Occupants — <span className="text-foreground font-semibold">{size}</span>
        </label>
        <input
          type="range" min={1} max={20} value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          aria-label="Number of occupants"
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>1 person</span><span>20 people</span>
        </div>
      </div>
      <div>
        <label htmlFor="tariff-sel" className="block text-xs font-medium text-muted-foreground mb-1.5">Electricity Board (Tariff)</label>
        <select
          id="tariff-sel" value={tariff} onChange={(e) => setTariff(e.target.value as TariffBoard)}
          className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
        >
          {TARIFFS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
    </div>,

    /* Step 2 — Budget & Load */
    <div key="budget" className="space-y-5">
      <div>
        <label className="block text-xs font-medium text-muted-foreground mb-1.5">
          Monthly Electricity Budget — <span className="text-foreground font-semibold">₹{budget.toLocaleString()}</span>
        </label>
        <input
          type="range" min={200} max={20000} step={100} value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          aria-label="Monthly budget"
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>₹200</span><span>₹20,000</span>
        </div>
      </div>
      <div>
        <label htmlFor="load-input" className="block text-xs font-medium text-muted-foreground mb-1.5">
          Connected Load (kW)
        </label>
        <input
          id="load-input" type="number" min={0.5} max={50} step={0.5}
          value={load} onChange={(e) => setLoad(Number(e.target.value))}
          className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <p className="text-xs text-muted-foreground mt-1">Total wattage of all appliances. Typical apartment: 5–10 kW.</p>
      </div>
      {error && (
        <p role="alert" className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">{error}</p>
      )}
    </div>,
  ];

  const stepTitles = ["Name & Type", "Location & Size", "Budget & Load"];
  const isLast = step === steps.length - 1;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Leaf size={15} className="text-primary-foreground" />
          </div>
          <span className="text-base font-semibold text-foreground">EcoTrack</span>
        </div>

        {/* Header */}
        <h2 className="text-xl font-bold text-foreground mb-1">Set up your household</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Hi {user?.name?.split(" ")[0]}! Tell us about your property so we can personalise your data.
        </p>

        {/* Step indicator */}
        <div className="flex gap-1.5 mb-6">
          {stepTitles.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-muted"}`}
              aria-label={`Step ${i + 1}: ${stepTitles[i]}`}
            />
          ))}
        </div>
        <p className="text-xs text-muted-foreground mb-4">Step {step + 1} of {steps.length} — {stepTitles[step]}</p>

        {/* Step content */}
        <div className="bg-card border border-border rounded-xl p-5 mb-5">
          {steps[step]}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {step > 0 && (
            <button
              onClick={() => { setStep((s) => s - 1); setError(""); }}
              className="flex-1 py-2.5 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              Back
            </button>
          )}
          <button
            onClick={() => isLast ? finish() : setStep((s) => s + 1)}
            className="flex-1 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {isLast ? "Create Household" : <>Next <ChevronRight size={14} /></>}
          </button>
        </div>
      </div>
    </div>
  );
}
