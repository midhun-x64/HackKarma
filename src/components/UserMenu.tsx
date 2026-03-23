import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ChevronDown, LogOut, Home, Plus, Check, Settings, Building2, TreePine, Hotel } from "lucide-react";
import type { Household } from "@/lib/auth";

const TYPE_ICONS = {
  apartment: Home,
  villa: TreePine,
  office: Building2,
  hostel: Hotel,
};

interface HouseholdFormData {
  name: string;
  type: Household["type"];
  location: string;
  size: number;
  budget: number;
}

const DEFAULT_FORM: HouseholdFormData = { name: "", type: "apartment", location: "", size: 3, budget: 1500 };

export function UserMenu() {
  const { user, households, activeHousehold, switchHousehold, logout, createHousehold } = useAuth();
  const [open, setOpen]     = useState(false);
  const [adding, setAdding] = useState(false);
  const [form, setForm]     = useState<HouseholdFormData>(DEFAULT_FORM);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!user) return null;

  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const ActiveIcon = activeHousehold ? TYPE_ICONS[activeHousehold.type] : Home;

  const handleAdd = async () => {
    if (!form.name.trim() || !form.location.trim()) return;
    await createHousehold({ ...form, tariff: "KSEB", connectedLoad: 7.86 });
    setAdding(false);
    setForm(DEFAULT_FORM);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="User menu"
        aria-expanded={open}
        className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-muted transition-colors"
      >
        {/* Avatar */}
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground flex-shrink-0">
          {initials}
        </div>
        <div className="hidden sm:block text-left max-w-[120px]">
          <p className="text-xs font-medium text-foreground truncate leading-tight">{user.name}</p>
          {activeHousehold && (
            <p className="text-[10px] text-muted-foreground truncate leading-tight flex items-center gap-1">
              <ActiveIcon size={9} aria-hidden="true" />
              {activeHousehold.name}
            </p>
          )}
        </div>
        <ChevronDown size={12} className={`text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-64 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden">
          {/* User info */}
          <div className="px-4 py-3 border-b border-border">
            <p className="text-sm font-medium text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>

          {/* Households */}
          <div className="px-2 py-2">
            <p className="px-2 text-[10px] uppercase tracking-wider text-muted-foreground font-medium mb-1">Households</p>
            {households.map((h) => {
              const Icon = TYPE_ICONS[h.type];
              const active = h.id === activeHousehold?.id;
              return (
                <button
                  key={h.id}
                  onClick={() => { switchHousehold(h.id); setOpen(false); }}
                  className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left transition-colors
                    ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                  aria-pressed={active}
                >
                  <Icon size={14} aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{h.name}</p>
                    <p className="text-[10px] opacity-70">{h.location} · {h.size} people</p>
                  </div>
                  {active && <Check size={12} className="flex-shrink-0" />}
                </button>
              );
            })}

            {/* Add household */}
            {!adding ? (
              <button
                onClick={() => setAdding(true)}
                className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <Plus size={14} aria-hidden="true" />
                <span className="text-xs">Add household</span>
              </button>
            ) : (
              <div className="px-1 py-2 space-y-2">
                <input
                  type="text" placeholder="Name (e.g. Office)" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoFocus
                  className="w-full px-2.5 py-1.5 bg-muted border border-border rounded-md text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <input
                  type="text" placeholder="City" value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-2.5 py-1.5 bg-muted border border-border rounded-md text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <div className="flex gap-1.5">
                  <button onClick={handleAdd} className="flex-1 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-medium hover:opacity-90 transition-opacity">
                    Add
                  </button>
                  <button onClick={() => { setAdding(false); setForm(DEFAULT_FORM); }} className="flex-1 py-1.5 border border-border rounded-md text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-border px-2 py-2">
            <button
              onClick={() => { setOpen(false); }}
              className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <Settings size={14} aria-hidden="true" />
              <span className="text-xs">Account Settings</span>
            </button>
            <button
              onClick={async () => { await logout(); setOpen(false); }}
              className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-destructive/80 hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              <LogOut size={14} aria-hidden="true" />
              <span className="text-xs">Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
