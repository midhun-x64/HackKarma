import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Eye, EyeOff, Leaf, Zap, Droplets, TrendingDown } from "lucide-react";

type Mode = "login" | "signup";

const STAT_CARDS = [
  { icon: Zap,         label: "Avg monthly bill",     value: "₹4,311",   color: "#f97316" },
  { icon: Droplets,    label: "Daily water usage",    value: "540 L",    color: "#14b8a6" },
  { icon: TrendingDown,label: "Water samples safe",   value: "49.6%",    color: "#22c55e" },
  { icon: Leaf,        label: "CO₂ this year",        value: "4.8 T",    color: "#a78bfa" },
];

interface Props {
  onSuccess: () => void;   // called after login/signup — parent decides where to route
}

export default function LoginPage({ onSuccess }: Props) {
  const { login, register } = useAuth();
  const [mode, setMode]         = useState<Mode>("login");
  const [name, setName]         = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState("");
  const [busy, setBusy]         = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const err = mode === "login"
      ? await login(email, password)
      : await register(email, password, name);
    setBusy(false);
    if (err) { setError(err); return; }
    onSuccess();
  };

  const fillDemo = () => {
    setEmail("demo@ecotrack.in");
    setPassword("demo1234");
    setMode("login");
    setError("");
  };

  return (
    <div className="min-h-screen flex">

      {/* ── Left brand panel ──────────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-10 bg-[#0a0f18] relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-60 h-60 rounded-full bg-teal-500/10 blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Leaf size={18} className="text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold text-white tracking-wide">EcoTrack</span>
        </div>

        {/* Hero */}
        <div className="relative">
          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            Smart utility<br />monitoring for<br />
            <span className="text-primary">every household.</span>
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
            Track electricity, water quality, and carbon footprint across all your properties — powered by real ICMR and billing datasets.
          </p>
        </div>

        {/* Stat cards */}
        <div className="relative grid grid-cols-2 gap-3">
          {STAT_CARDS.map((s, i) => (
            <div key={i} className="bg-white/5 border border-white/8 rounded-xl p-4 backdrop-blur-sm">
              <s.icon size={16} style={{ color: s.color }} className="mb-2" aria-hidden="true" />
              <p className="text-xl font-semibold text-white">{s.value}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right form panel ────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-background">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Leaf size={15} className="text-primary-foreground" />
          </div>
          <span className="text-base font-semibold text-foreground">EcoTrack</span>
        </div>

        <div className="w-full max-w-sm">
          {/* Heading */}
          <h2 className="text-2xl font-bold text-foreground mb-1">
            {mode === "login" ? "Welcome back" : "Create account"}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            {mode === "login"
              ? "Sign in to your EcoTrack account"
              : "Start monitoring your household today"}
          </p>

          {/* Mode toggle */}
          <div className="flex gap-1 p-1 bg-muted rounded-lg mb-6">
            {(["login", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); }}
                className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors
                  ${mode === m ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              >
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === "signup" && (
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Full Name
                </label>
                <input
                  id="name" type="text" autoComplete="name"
                  value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Ravi Sharma"
                  required
                  className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-shadow"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-muted-foreground mb-1.5">
                Email Address
              </label>
              <input
                id="email" type="email" autoComplete="email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-shadow"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-muted-foreground mb-1.5">
                Password {mode === "signup" && <span className="text-muted-foreground/60">(min 6 chars)</span>}
              </label>
              <div className="relative">
                <input
                  id="password" type={showPw ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-3 py-2.5 pr-10 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-shadow"
                />
                <button
                  type="button" onClick={() => setShowPw(!showPw)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p role="alert" className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit" disabled={busy}
              className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {busy ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Demo login */}
          <button
            onClick={fillDemo}
            className="w-full py-2.5 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-muted transition-colors"
          >
            🚀 Use Demo Account
          </button>

          <p className="text-center text-xs text-muted-foreground mt-4">
            Demo: <span className="font-mono text-foreground">demo@ecotrack.in</span> / <span className="font-mono text-foreground">demo1234</span>
          </p>
        </div>
      </div>
    </div>
  );
}
