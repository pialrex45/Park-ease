"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@components/ui/Card";
import Input from "@components/ui/Input";
import Button from "@components/ui/Button";
import Badge from "@components/ui/Badge";
import { useAuth } from "@context/AuthContext";
import { ROLES } from "@lib/constants";
import { toast } from "@components/ui/Toast";
import { validateEmail } from "@lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<string>(ROLES.NEST_USER);
  const [remember, setRemember] = useState<boolean>(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      toast.error("Please enter a valid email.");
      return;
    }
    if (!password) {
      toast.error("Password is required.");
      return;
    }
    setLoading(true);
    try {
      const ok = await login({ email, password, role });
      if (!ok) {
        toast.error("Invalid credentials (Demo Auth)");
        setLoading(false);
        return;
      }
      toast.success("Logged in successfully");
      router.push(role === ROLES.NEST_HOST ? "/nest-host" : "/nest-user");
    } catch (err) {
      toast.error("Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <Card title="Login" subtitle="Demo Auth">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
          <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <div className="space-y-2">
            <label className="text-sm font-medium">Role</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(ROLES).map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`px-3 py-2 rounded-full border transition ${role===r?"bg-white text-black border-primary ring-2 ring-primary/40 shadow-sm":"bg-white text-black hover:bg-ash border-gray-200"}`}
                >
                  {r === ROLES.NEST_USER ? "Nest User" : "Nest Host"}
                </button>
              ))}
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} />
            Remember me (demo)
          </label>
          <Button type="submit" loading={loading} className="w-full bg-white text-black ring-1 ring-gray-200 hover:bg-ash shadow-lg">Login</Button>
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-gray-700">Don't have an account?</span>
            <a href="/signup" className="inline-block px-3 py-2 rounded-full border border-gray-200 text-black bg-white hover:bg-ash shadow-sm transition">Sign up</a>
          </div>
        </form>
      </Card>
    </div>
  );
}
