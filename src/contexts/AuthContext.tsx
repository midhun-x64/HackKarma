import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  User, Household,
  getCurrentUser, signIn, signUp, signOut,
  getHouseholds, addHousehold, updateHousehold, deleteHousehold,
  getActiveHouseholdId, setActiveHouseholdId,
  seedDemoAccounts,
  type TariffBoard,
} from "@/lib/auth";

// ─── Context types ─────────────────────────────────────────────────────────────

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  households: Household[];
  activeHousehold: Household | null;

  login: (email: string, password: string) => Promise<string | null>;
  register: (email: string, password: string, name: string) => Promise<string | null>;
  logout: () => Promise<void>;

  switchHousehold: (id: string) => void;
  createHousehold: (data: Omit<Household, "id" | "userId" | "createdAt">) => Promise<Household>;
  editHousehold: (id: string, patch: Partial<Household>) => Promise<void>;
  removeHousehold: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [households, setHouseholds] = useState<Household[]>([]);
  const [activeHousehold, setActiveHousehold] = useState<Household | null>(null);
  const [loading, setLoading] = useState(true);

  // Seed demo data once and check user
  useEffect(() => {
    (async () => {
      try {
        await seedDemoAccounts();
        const u = await getCurrentUser();
        if (u) {
          const hh = await getHouseholds(u.id);
          setUser(u);
          setHouseholds(hh);
          const savedId = getActiveHouseholdId();
          const active = hh.find((h) => h.id === savedId) ?? hh[0] ?? null;
          setActiveHousehold(active);
          if (active) setActiveHouseholdId(active.id);
        }
      } catch (err) {
        console.error("Auth init error:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const refreshHouseholds = async (userId: string) => {
    const hh = await getHouseholds(userId);
    setHouseholds(hh);
    return hh;
  };

  const login = async (email: string, password: string): Promise<string | null> => {
    const result = await signIn(email, password);
    if ("error" in result) return result.error.message;
    const hh = await refreshHouseholds(result.user.id);
    setUser(result.user);
    const savedId = getActiveHouseholdId();
    const active = hh.find((h) => h.id === savedId) ?? hh[0] ?? null;
    setActiveHousehold(active);
    if (active) setActiveHouseholdId(active.id);
    return null;
  };

  const register = async (email: string, password: string, name: string): Promise<string | null> => {
    const result = await signUp(email, password, name);
    if ("error" in result) return result.error.message;
    setUser(result.user);
    setHouseholds([]);
    setActiveHousehold(null);
    return null;
  };

  const logout = async () => {
    await signOut();
    setUser(null);
    setHouseholds([]);
    setActiveHousehold(null);
  };

  const switchHousehold = (id: string) => {
    const h = households.find((hh) => hh.id === id);
    if (h) { setActiveHousehold(h); setActiveHouseholdId(h.id); }
  };

  const createHousehold = async (data: Omit<Household, "id" | "userId" | "createdAt">) => {
    if (!user) throw new Error("Not logged in");
    const h = await addHousehold({ ...data, userId: user.id });
    const hh = await refreshHouseholds(user.id);
    const newH = hh.find((x) => x.id === h.id) ?? h;
    setActiveHousehold(newH);
    setActiveHouseholdId(newH.id);
    return newH;
  };

  const editHousehold = async (id: string, patch: Partial<Household>) => {
    await updateHousehold(id, patch);
    if (user) await refreshHouseholds(user.id);
    if (activeHousehold?.id === id)
      setActiveHousehold((prev) => prev ? { ...prev, ...patch } : prev);
  };

  const removeHousehold = async (id: string) => {
    await deleteHousehold(id);
    if (user) {
      const hh = await refreshHouseholds(user.id);
      if (activeHousehold?.id === id) {
        const next = hh[0] ?? null;
        setActiveHousehold(next);
        setActiveHouseholdId(next?.id ?? null);
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, households, activeHousehold, login, register, logout, switchHousehold, createHousehold, editHousehold, removeHousehold }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export type { TariffBoard };
