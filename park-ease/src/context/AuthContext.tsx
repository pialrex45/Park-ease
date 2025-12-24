"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSeedUsers, mergeUsers } from "@lib/users";
import { getSeedPlaces, mergePlaces, getSeedBookings, mergeBookings } from "@lib/places";
import { clearSession, getSession, loginUser, signupUser } from "@lib/auth";
import { ROLES } from "@lib/constants";

export type User = {
  name: string;
  email: string;
  phone?: string;
  role: string; // nest_user | nest_host
};

export type LoginPayload = { email: string; password: string; role: string };
export type SignupPayload = { name: string; email: string; phone?: string; password: string; role: string };

const AuthContext = createContext({
  user: null as User | null,
  loading: true,
  login: async (_payload: LoginPayload) => false,
  signup: async (_payload: SignupPayload) => false,
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const seed = await getSeedUsers();
      mergeUsers(seed); // ensure seed + local merged into local cache for quick lookup
      const placeSeed = await getSeedPlaces();
      mergePlaces(placeSeed);
      const bookingSeed = await getSeedBookings();
      mergeBookings(bookingSeed);
      const session = getSession();
      setUser(session);
      setLoading(false);
    })();
  }, []);

  const login = async (payload: LoginPayload) => {
    const u = await loginUser(payload);
    if (!u) return false;
    setUser(u);
    return true;
  };

  const signup = async (payload: SignupPayload) => {
    const u = await signupUser(payload);
    if (!u) return false;
    setUser(u);
    return true;
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, signup, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
