import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  ADMIN_ACCOUNT_STORAGE_KEY,
  ADMIN_SESSION_STORAGE_KEY,
  ensureSeededAdmin,
  hashPassword,
  type SeededAdminAccount,
} from "@/data/adminSeed";

interface AdminSession {
  email: string;
  name: string;
  expiresAt: number;
}

interface AuthContextValue {
  isAdmin: boolean;
  isReady: boolean;
  adminUser: { name: string; email: string } | null;
  login: (
    email: string,
    password: string,
    rememberMe?: boolean
  ) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  changePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ ok: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

function readActiveSession(): AdminSession | null {
  try {
    const raw =
      localStorage.getItem(ADMIN_SESSION_STORAGE_KEY) ||
      sessionStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSession;
    if (!parsed || !parsed.email || Date.now() > parsed.expiresAt) {
      localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [seededAccount, setSeededAccount] = useState<SeededAdminAccount | null>(
    null
  );
  const [session, setSession] = useState<AdminSession | null>(null);

  useEffect(() => {
    let active = true;
    ensureSeededAdmin().then((account) => {
      if (!active) return;
      setSeededAccount(account);
      const existing = readActiveSession();
      if (existing && existing.email.toLowerCase() === account.email.toLowerCase()) {
        setSession(existing);
      }
      setIsReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string, rememberMe = true) => {
      const account = seededAccount ?? (await ensureSeededAdmin());
      const cleanEmail = email.trim().toLowerCase();

      if (cleanEmail !== account.email.toLowerCase()) {
        return { ok: false, error: "Invalid email or password." };
      }

      const candidateHash = await hashPassword(password, cleanEmail);
      if (candidateHash !== account.passwordHash) {
        return { ok: false, error: "Invalid email or password." };
      }

      const nextSession: AdminSession = {
        email: account.email,
        name: account.name,
        expiresAt: Date.now() + SESSION_DURATION_MS,
      };

      try {
        localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
        sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
        const storage = rememberMe ? localStorage : sessionStorage;
        storage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(nextSession));
      } catch {
        // Fallback to in-memory session only
      }

      setSession(nextSession);
      return { ok: true };
    },
    [seededAccount]
  );

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
      sessionStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSession(null);
  }, []);

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      const account = seededAccount ?? (await ensureSeededAdmin());
      const currentHash = await hashPassword(currentPassword, account.email);
      if (currentHash !== account.passwordHash) {
        return { ok: false, error: "Current password is incorrect." };
      }
      if (newPassword.length < 8) {
        return {
          ok: false,
          error: "New password must be at least 8 characters long.",
        };
      }

      const newHash = await hashPassword(newPassword, account.email);
      const updated: SeededAdminAccount = {
        ...account,
        passwordHash: newHash,
      };

      try {
        localStorage.setItem(ADMIN_ACCOUNT_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        return { ok: false, error: "Could not save updated credentials." };
      }

      setSeededAccount(updated);
      return { ok: true };
    },
    [seededAccount]
  );

  return (
    <AuthContext.Provider
      value={{
        isAdmin: Boolean(session),
        isReady,
        adminUser: session ? { name: session.name, email: session.email } : null,
        login,
        logout,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
