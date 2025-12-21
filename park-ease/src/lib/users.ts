export type SeedUser = { role: string; email: string; password: string; name: string };
export type AnyUser = { role: string; email: string; password: string; name: string; phone?: string };

export const USERS_KEY = "park_ease_users";

export const getSeedUsers = async (): Promise<SeedUser[]> => {
  try {
    const res = await fetch("/users.txt");
    const text = await res.text();
    const lines = text.split(/\n+/).filter(l => l && !l.startsWith("#"));
    const users = lines.map(l => {
      const [role, email, password, name] = l.split(",").map(s => s.trim());
      return { role, email, password, name } as SeedUser;
    });
    return users;
  } catch {
    return [];
  }
};

export const mergeUsers = (seed: SeedUser[]) => {
  try {
    const existing = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    // seed + existing, de-duplicate by email
    const byEmail = new Map<string, SeedUser>();
    [...seed, ...existing].forEach(u => byEmail.set(u.email, u));
    const merged = Array.from(byEmail.values());
    localStorage.setItem(USERS_KEY, JSON.stringify(merged));
  } catch {}
};

export const getAllUsers = (): AnyUser[] => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
};
