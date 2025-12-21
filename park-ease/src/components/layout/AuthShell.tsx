"use client";
import { useAuth } from "@context/AuthContext";
import Link from "next/link";
import Button from "@components/ui/Button";
import Badge from "@components/ui/Badge";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  return (
    <div>
      <div className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-ash" />
            <div className="text-sm">
              <div className="font-semibold">{user?.name || "Guest"}</div>
              <Badge color="blue">{user?.role === "nest_host" ? "Nest Host" : "Nest User"}</Badge>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="px-3 py-2 rounded hover:bg-ash">Home</Link>
            <Button onClick={logout}>Logout</Button>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
