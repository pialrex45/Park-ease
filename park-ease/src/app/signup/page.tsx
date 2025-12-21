"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@components/ui/Card";
import Input from "@components/ui/Input";
import Button from "@components/ui/Button";
import { useAuth } from "@context/AuthContext";
import { ROLES } from "@lib/constants";
import { toast } from "@components/ui/Toast";
import { validateEmail } from "@lib/utils";

export default function SignupPage() {
	const router = useRouter();
	const { signup } = useAuth();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [password, setPassword] = useState("");
	const [role, setRole] = useState<string>(ROLES.NEST_USER);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		try {
			const params = new URLSearchParams(window.location.search);
			const qRole = params.get("role");
			if (qRole === ROLES.NEST_HOST || qRole === ROLES.NEST_USER) {
				setRole(qRole);
			}
		} catch {}
	}, []);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!name.trim()) {
			toast.error("Please enter your name.");
			return;
		}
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
			const ok = await signup({ name, email, phone: phone || undefined, password, role });
			if (!ok) {
				toast.error("Signup failed (email may already exist).");
				setLoading(false);
				return;
			}
			toast.success("Account created. Welcome!");
			router.push(role === ROLES.NEST_HOST ? "/nest-host" : "/nest-user");
		} catch (err) {
			toast.error("Signup failed");
			setLoading(false);
		}
	};

	return (
		<div className="max-w-md mx-auto px-4 py-12">
			<Card title="Sign up" subtitle="Create your demo account">
				<form onSubmit={handleSubmit} className="space-y-4">
					<Input label="Full name" value={name} onChange={e=>setName(e.target.value)} placeholder="Alex Doe" required />
					<Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
					<Input label="Phone (optional)" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="555-123-4567" />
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
					  <Button type="submit" loading={loading} className="w-full bg-white text-black ring-1 ring-gray-200 hover:bg-ash shadow-lg">Create account</Button>
					<div className="flex items-center justify-between pt-2">
						<span className="text-sm text-gray-700">Already have an account?</span>
						<a href="/login" className="inline-block px-3 py-2 rounded-full border border-gray-200 text-black bg-white hover:bg-ash shadow-sm transition">Log in</a>
					</div>
				</form>
			</Card>
		</div>
	);
}
