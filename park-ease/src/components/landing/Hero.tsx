"use client";
import Link from "next/link";
import CarIllustration from "@components/landing/CarIllustration";

export default function Hero() {
  const scrollToMap = () => {
    const el = document.getElementById("demo-map");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="hero-gradient text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="rounded-2xl bg-white/10 backdrop-blur-md p-8 md:p-12 shadow-soft border border-white/20">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Park Easier. Drive Happier.</h1>
              <p className="mt-4 text-white/90 text-lg">Find secure parking or list your garage — a modern experience for city living.</p>
              <div className="mt-8 flex flex-wrap gap-3 items-center">
                <Link
                  href="/signup"
                  className="px-5 py-3 rounded-full bg-white text-black font-semibold shadow-lg ring-1 ring-white/60 hover:bg-ash transition"
                >
                  Become a Host
                </Link>
                <button
                  onClick={scrollToMap}
                  className="px-5 py-3 rounded-full bg-white/95 font-semibold shadow-lg ring-1 ring-white/60 hover:bg-ash transition"
                  aria-label="Find parking near me"
                >
                  <span className="text-black font-bold">Find Parking</span>
                </button>
                <Link
                  href="/login"
                  className="px-5 py-3 rounded-full bg-white text-black font-semibold shadow-lg ring-1 ring-white/60 hover:bg-ash transition"
                >
                  Login
                </Link>
              </div>
            </div>
            <div>
              <div className="relative">
                      <div className="rounded-xl border border-white/30 bg-white/10 backdrop-blur-md p-3 shadow-soft">
                        <CarIllustration />
                      </div>
                <div className="absolute -bottom-4 -right-4 h-20 w-20 rounded-xl bg-white/30 blur-sm" />
              </div>
              <div className="mt-3 text-white/80 text-sm">Premium urban mobility, simplified.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
