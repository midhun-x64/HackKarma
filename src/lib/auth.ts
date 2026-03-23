import { getDb, persist, rowsToObjects, firstRow } from "./db";

// ─── Types ───────────────────────────────────────────────────────────────────

export type User = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};

export type TariffBoard = "KSEB" | "BESCOM" | "MSEB" | "TNERC" | "APSPDCL";

export type Household = {
  id: string;
  userId: string;
  name: string;          // "Home", "Office", "Parents' House"
  location: string;      // City name
  size: number;          // Number of occupants
  type: "apartment" | "villa" | "office" | "hostel";
  budget: number;        // Monthly electricity budget ₹
  tariff: TariffBoard;
  connectedLoad: number; // kW
  createdAt: string;
};

export interface AuthError { message: string }

// ─── Session Helpers ──────────────────────────────────────────────────────────

const SESSION_KEY = "ecotrack_session";
const ACTIVE_HOUSEHOLD_KEY = "ecotrack_active_household";

export function getSession(): string | null { return localStorage.getItem(SESSION_KEY); }
export function setSession(id: string | null): void {
  if (id) localStorage.setItem(SESSION_KEY, id);
  else localStorage.removeItem(SESSION_KEY);
}

export function getActiveHouseholdId(): string | null { return localStorage.getItem(ACTIVE_HOUSEHOLD_KEY); }
export function setActiveHouseholdId(id: string | null): void {
  if (id) localStorage.setItem(ACTIVE_HOUSEHOLD_KEY, id);
  else localStorage.removeItem(ACTIVE_HOUSEHOLD_KEY);
}

// ─── ID Generator ─────────────────────────────────────────────────────────────

export function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// ─── Password "hashing" (base64 — demo only, not for production) ──────────────

export function hashPw(pw: string): string {
  return btoa(pw + "_ecotrack_salt");
}

// ─── Auth operations ──────────────────────────────────────────────────────────

export async function signUp(email: string, password: string, name: string): Promise<{ user: User } | { error: AuthError }> {
  try {
    const db = await getDb();
    const emailLc = email.toLowerCase().trim();
    
    // Check existing
    const existing = db.exec(`SELECT 1 FROM credentials WHERE email = '${emailLc}'`);
    if (existing.length > 0) return { error: { message: "An account with this email already exists." } };
    if (password.length < 6) return { error: { message: "Password must be at least 6 characters." } };
    if (!name.trim()) return { error: { message: "Name is required." } };

    const user: User = { id: uid(), email: emailLc, name: name.trim(), createdAt: new Date().toISOString() };
    
    db.run(
      "INSERT INTO users (id, email, name, created_at) VALUES (?, ?, ?, ?)",
      [user.id, user.email, user.name, user.createdAt]
    );
    
    db.run(
      "INSERT INTO credentials (email, password_hash) VALUES (?, ?)",
      [user.email, hashPw(password)]
    );

    const sessionId = uid();
    db.run(
      "INSERT INTO sessions (id, user_id, created_at) VALUES (?, ?, ?)",
      [sessionId, user.id, new Date().toISOString()]
    );
    
    persist(db);
    setSession(sessionId);

    return { user };
  } catch (err) {
    return { error: { message: String(err) } };
  }
}

export async function signIn(email: string, password: string): Promise<{ user: User } | { error: AuthError }> {
  try {
    const db = await getDb();
    const emailLc = email.toLowerCase().trim();
    
    const credResult = db.exec(`SELECT password_hash FROM credentials WHERE email = '${emailLc}'`);
    if (credResult.length === 0) return { error: { message: "Invalid email or password." } };
    
    const storedHash = credResult[0].values[0][0] as string;
    if (storedHash !== hashPw(password)) return { error: { message: "Invalid email or password." } };

    const userResult = db.exec(`SELECT id, email, name, created_at as createdAt FROM users WHERE email = '${emailLc}'`);
    const user = firstRow<User>(userResult);
    if (!user) return { error: { message: "Account not found." } };

    const sessionId = uid();
    db.run(
      "INSERT INTO sessions (id, user_id, created_at) VALUES (?, ?, ?)",
      [sessionId, user.id, new Date().toISOString()]
    );
    
    persist(db);
    setSession(sessionId);

    return { user };
  } catch (err) {
    return { error: { message: String(err) } };
  }
}

export async function signOut(): Promise<void> {
  const sessionId = getSession();
  if (sessionId) {
    const db = await getDb();
    db.run("DELETE FROM sessions WHERE id = ?", [sessionId]);
    persist(db);
  }
  setSession(null);
  setActiveHouseholdId(null);
}

export async function getCurrentUser(): Promise<User | null> {
  const sessionId = getSession();
  if (!sessionId) return null;
  const db = await getDb();
  
  const res = db.exec(`
    SELECT u.id, u.email, u.name, u.created_at as createdAt 
    FROM users u
    JOIN sessions s ON u.id = s.user_id
    WHERE s.id = '${sessionId}'
  `);
  return firstRow<User>(res);
}

// ─── Household CRUD ───────────────────────────────────────────────────────────

export async function getHouseholds(userId: string): Promise<Household[]> {
  const db = await getDb();
  const res = db.exec(`
    SELECT 
      id, user_id as userId, name, location, size, type, budget, tariff, connected_load as connectedLoad, created_at as createdAt
    FROM households
    WHERE user_id = '${userId}'
  `);
  return rowsToObjects<Household>(res);
}

export async function addHousehold(data: Omit<Household, "id" | "createdAt">): Promise<Household> {
  const db = await getDb();
  const h: Household = { ...data, id: uid(), createdAt: new Date().toISOString() };
  
  db.run(`
    INSERT INTO households (id, user_id, name, location, size, type, budget, tariff, connected_load, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [h.id, h.userId, h.name, h.location, h.size, h.type, h.budget, h.tariff, h.connectedLoad, h.createdAt]);
  
  persist(db);
  return h;
}

export async function updateHousehold(id: string, patch: Partial<Household>): Promise<void> {
  const db = await getDb();
  const sets: string[] = [];
  const vals: any[] = [];
  
  if (patch.name !== undefined) { sets.push("name = ?"); vals.push(patch.name); }
  if (patch.location !== undefined) { sets.push("location = ?"); vals.push(patch.location); }
  if (patch.size !== undefined) { sets.push("size = ?"); vals.push(patch.size); }
  if (patch.type !== undefined) { sets.push("type = ?"); vals.push(patch.type); }
  if (patch.budget !== undefined) { sets.push("budget = ?"); vals.push(patch.budget); }
  if (patch.tariff !== undefined) { sets.push("tariff = ?"); vals.push(patch.tariff); }
  if (patch.connectedLoad !== undefined) { sets.push("connected_load = ?"); vals.push(patch.connectedLoad); }

  if (sets.length === 0) return;
  
  vals.push(id);
  db.run(`UPDATE households SET ${sets.join(", ")} WHERE id = ?`, vals);
  persist(db);
}

export async function deleteHousehold(id: string): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM households WHERE id = ?", [id]);
  persist(db);
}

// ─── Seed demo accounts (called once on first load) ───────────────────────────

export async function seedDemoAccounts(): Promise<void> {
  const db = await getDb();
  const res = db.exec("SELECT 1 FROM users WHERE email = 'demo@ecotrack.in'");
  if (res.length > 0) return; // Already seeded

  const now = new Date().toISOString();
  const userId = "demo_user_1";
  const email = "demo@ecotrack.in";
  
  db.run("INSERT INTO users (id, email, name, created_at) VALUES (?, ?, ?, ?)", [userId, email, "Ravi Sharma", now]);
  db.run("INSERT INTO credentials (email, password_hash) VALUES (?, ?)", [email, hashPw("demo1234")]);

  const hhs = [
    ["demo_h1", userId, "My Home", "Kochi", 4, "apartment", 1500, "KSEB", 7.86, now],
    ["demo_h2", userId, "Office", "Kochi", 8, "office", 5000, "KSEB", 15.0, now],
    ["demo_h3", userId, "Parents' House", "Thrissur", 2, "villa", 800, "KSEB", 5.0, now],
  ];

  for (const h of hhs) {
    db.run(`
      INSERT INTO households (id, user_id, name, location, size, type, budget, tariff, connected_load, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, h);
  }

  persist(db);
}
