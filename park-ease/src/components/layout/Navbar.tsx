"use client";
import Link from "next/link";
import ToastHost from "@components/ui/Toast";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <img src="/logo.svg" alt="Park Ease" className="h-7" />
          <span className="font-semibold">Park Ease</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/login" className="px-4 py-2 rounded-full border border-gray-200 bg-white text-black hover:bg-ash shadow-sm transition focus:outline-none focus:ring-2 focus:ring-primary/30">Login</Link>
          <Link href="/signup" className="px-4 py-2 rounded-full border border-gray-200 bg-white text-black hover:bg-ash shadow-sm transition focus:outline-none focus:ring-2 focus:ring-primary/30">Signup</Link>
        </nav>
      </div>
      <ToastHost />
    </header>
  );
}
