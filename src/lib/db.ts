/**
 * db.ts — SQLite (via sql.js WASM) singleton for EcoTrack
 *
 * The database file is serialised as base64 into localStorage after every
 * write, so all data survives page refreshes with zero backend required.
 */
import initSqlJs from "sql.js";
import type { Database, QueryExecResult } from "sql.js";

const DB_STORAGE_KEY = "ecotrack_sqlite_v1";

let _db: Database | null = null;
let _initPromise: Promise<Database> | null = null;

// ─── Schema ──────────────────────────────────────────────────────────────────

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS users (
    id          TEXT PRIMARY KEY,
    email       TEXT UNIQUE NOT NULL,
    name        TEXT NOT NULL,
    created_at  TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS credentials (
    email         TEXT PRIMARY KEY,
    password_hash TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS households (
    id             TEXT PRIMARY KEY,
    user_id        TEXT NOT NULL,
    name           TEXT NOT NULL,
    location       TEXT NOT NULL,
    size           INTEGER NOT NULL DEFAULT 3,
    type           TEXT NOT NULL DEFAULT 'apartment',
    budget         REAL NOT NULL DEFAULT 1500,
    tariff         TEXT NOT NULL DEFAULT 'KSEB',
    connected_load REAL NOT NULL DEFAULT 7.86,
    created_at     TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id         TEXT PRIMARY KEY,
    user_id    TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`;

// ─── Initialise ──────────────────────────────────────────────────────────────

export async function getDb(): Promise<Database> {
  if (_db) return _db;
  if (_initPromise) return _initPromise;

  _initPromise = (async () => {
    const SQL = await initSqlJs({
      // The WASM binary is served from public/sql-wasm.wasm
      locateFile: (file: string) => `/${file}`,
    });

    const saved = localStorage.getItem(DB_STORAGE_KEY);
    if (saved) {
      // Restore existing database from localStorage
      const chars = atob(saved);
      const arr = new Uint8Array(chars.length);
      for (let i = 0; i < chars.length; i++) arr[i] = chars.charCodeAt(i);
      _db = new SQL.Database(arr);
      // Always ensure schema is up-to-date (idempotent CREATE IF NOT EXISTS)
      _db.run(SCHEMA);
    } else {
      _db = new SQL.Database();
      _db.run(SCHEMA);
      persist(_db);
    }

    return _db;
  })();

  return _initPromise;
}

// ─── Persistence ──────────────────────────────────────────────────────────────

export function persist(db: Database): void {
  const arr = db.export();
  // Split into 8KB chunks for btoa compatibility
  let binary = "";
  const CHUNK = 8192;
  for (let i = 0; i < arr.length; i += CHUNK) {
    binary += String.fromCharCode(...arr.subarray(i, i + CHUNK));
  }
  localStorage.setItem(DB_STORAGE_KEY, btoa(binary));
}

// ─── Helper — convert QueryExecResult row → plain object ─────────────────────

export function rowsToObjects<T extends Record<string, unknown>>(result: QueryExecResult[]): T[] {
  if (!result || result.length === 0) return [];
  const { columns, values } = result[0];
  return values.map((row) => {
    const obj: Record<string, unknown> = {};
    columns.forEach((col, i) => { obj[col] = row[i]; });
    return obj as T;
  });
}

export function firstRow<T extends Record<string, unknown>>(result: QueryExecResult[]): T | null {
  const rows = rowsToObjects<T>(result);
  return rows[0] ?? null;
}
