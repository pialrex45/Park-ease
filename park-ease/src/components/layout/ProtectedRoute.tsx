"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@context/AuthContext";

export default function ProtectedRoute({ role, children }: { role?: string; children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (role && user.role !== role) {
      router.replace(user.role === "nest_host" ? "/nest-host" : "/nest-user");
    }
  }, [user, loading, role, router]);

  if (!user) return null;
  if (role && user.role !== role) return null;

  return <>{children}</>;
}
