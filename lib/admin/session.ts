import type { AdminUser } from "@/types";

const TOKEN_KEY = "icreator.admin.token";
const USER_KEY = "icreator.admin.user";

function storage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.sessionStorage;
}

export function getAdminToken(): string | null {
  return storage()?.getItem(TOKEN_KEY) ?? null;
}

export function getAdminUser(): AdminUser | null {
  const raw = storage()?.getItem(USER_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

export function saveAdminSession(token: string, user: AdminUser) {
  const store = storage();

  if (!store) {
    return;
  }

  store.setItem(TOKEN_KEY, token);
  store.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAdminSession() {
  const store = storage();

  if (!store) {
    return;
  }

  store.removeItem(TOKEN_KEY);
  store.removeItem(USER_KEY);
}
