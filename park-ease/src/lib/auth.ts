import { getAllUsers, USERS_KEY, AnyUser } from "@lib/users";
import { ROLES } from "@lib/constants";

export const SESSION_KEY = "park_ease_session";

type LoginPayload = { email: string; password: string; role: string };
type SignupPayload = { name: string; email: string; phone?: string; password: string; role: string };

type StoredUser = { role: string; email: string; password: string; name: string; phone?: string };

type SessionUser = { name: string; email: string; phone?: string; role: string };

export const getSession = (): SessionUser | null => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch { return null; }
};

export const setSession = (u: SessionUser) => {
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); } catch {}
};

export const clearSession = () => {
  try { localStorage.removeItem(SESSION_KEY); } catch {}
};

export const loginUser = async ({ email, password, role }: LoginPayload): Promise<SessionUser | null> => {
  const users: AnyUser[] = getAllUsers();
  const found = users.find(u => u.email === email && u.password === password && u.role === role);
  if (!found) return null;
  const session = { name: found.name, email: found.email, phone: found.phone, role: found.role };
  setSession(session);
  return session;
};

export const signupUser = async ({ name, email, phone, password, role }: SignupPayload): Promise<SessionUser | null> => {
  const users = getAllUsers();
  if (users.some(u => u.email === email)) return null; // simple duplicate prevention
  const newUser: StoredUser = { name, email, phone, password, role };
  try {
    const next = [...users, newUser];
    localStorage.setItem(USERS_KEY, JSON.stringify(next));
  } catch {}
  const session = { name, email, phone, role };
  setSession(session);
  return session;
};
