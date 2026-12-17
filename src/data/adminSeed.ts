export interface SeededAdminAccount {
  id: string;
  name: string;
  email: string;
  role: "owner";
  passwordHash: string;
  seededAt: string;
}

export const ADMIN_ACCOUNT_STORAGE_KEY = "kevin_portfolio_admin_account_v1";
export const ADMIN_SESSION_STORAGE_KEY = "kevin_portfolio_admin_session_v1";

/**
 * Default owner credentials used to seed the admin account on first load.
 * Can be overridden at build time via VITE_ADMIN_EMAIL / VITE_ADMIN_PASSWORD
 * in Netlify Environment Variables.
 */
export const DEFAULT_ADMIN_EMAIL =
  (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)?.trim().toLowerCase() ||
  "ralph123kevin@gmail.com";

export const DEFAULT_ADMIN_PASSWORD =
  (import.meta.env.VITE_ADMIN_PASSWORD as string | undefined) || "Kevin@2026!";

export const DEFAULT_ADMIN_NAME = "Kevin Casiraya";

/**
 * Hashes a credential string using Web Crypto SHA-256 with an app-scoped salt.
 * Falls back cleanly if crypto.subtle is unavailable in an insecure context.
 */
export async function hashPassword(password: string, email: string): Promise<string> {
  const payload = `kevin.dev::${email.trim().toLowerCase()}::${password}`;
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(payload);
    const buffer = await window.crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Deterministic fallback for non-HTTPS local preview edge cases
  let hash = 5381;
  for (let i = 0; i < payload.length; i++) {
    hash = (hash * 33) ^ payload.charCodeAt(i);
  }
  return `fb-${(hash >>> 0).toString(16)}`;
}

/**
 * Ensures the seeded owner account exists in localStorage.
 * Only seeds once unless reset; returns the active SeededAdminAccount.
 */
export async function ensureSeededAdmin(): Promise<SeededAdminAccount> {
  try {
    const raw = localStorage.getItem(ADMIN_ACCOUNT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SeededAdminAccount;
      if (parsed && parsed.email && parsed.passwordHash) {
        return parsed;
      }
    }
  } catch {
    // Re-seed if storage was corrupted
  }

  const passwordHash = await hashPassword(
    DEFAULT_ADMIN_PASSWORD,
    DEFAULT_ADMIN_EMAIL
  );

  const seeded: SeededAdminAccount = {
    id: "admin-owner-kevin",
    name: DEFAULT_ADMIN_NAME,
    email: DEFAULT_ADMIN_EMAIL,
    role: "owner",
    passwordHash,
    seededAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(ADMIN_ACCOUNT_STORAGE_KEY, JSON.stringify(seeded));
  } catch {
    // Ignore storage write errors in restricted browsing modes
  }

  return seeded;
}
