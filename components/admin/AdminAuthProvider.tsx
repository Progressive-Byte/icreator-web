"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { adminLogin, getAdminSession } from "@/lib/api/admin";
import {
  clearAdminSession,
  getAdminToken,
  getAdminUser,
  saveAdminSession,
} from "@/lib/admin/session";
import type { AdminUser } from "@/types";

type AuthContextValue = {
  user: AdminUser | null;
  ready: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const UNAUTHORIZED_EVENT = "icreator:admin-unauthorized";

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      const token = getAdminToken();

      if (!token) {
        if (active) {
          setReady(true);
        }
        return;
      }

      setUser(getAdminUser());

      try {
        const sessionUser = await getAdminSession();

        if (active) {
          setUser(sessionUser);
        }
      } catch {
        if (active) {
          clearAdminSession();
          setUser(null);
        }
      } finally {
        if (active) {
          setReady(true);
        }
      }
    }

    void loadSession();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleUnauthorized() {
      clearAdminSession();
      setUser(null);
      router.replace("/admin/login");
    }

    window.addEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);

    return () => {
      window.removeEventListener(UNAUTHORIZED_EVENT, handleUnauthorized);
    };
  }, [router]);

  const signIn = useCallback(async (email: string, password: string) => {
    const result = await adminLogin(email, password);
    saveAdminSession(result.token, result.user);
    setUser(result.user);
  }, []);

  const signOut = useCallback(() => {
    clearAdminSession();
    setUser(null);
    router.replace("/admin/login");
  }, [router]);

  const value = useMemo(
    () => ({ user, ready, signIn, signOut }),
    [user, ready, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }

  return context;
}
