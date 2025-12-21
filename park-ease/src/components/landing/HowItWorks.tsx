export default function HowItWorks() {
  const steps = [
    { icon: "🔎", title: "Search", desc: "Find nearby secure parking with live availability." },
    { icon: "✅", title: "Book", desc: "Reserve instantly with flexible hourly or daily rates." },
    { icon: "🅿️", title: "Park", desc: "Navigate easily and enjoy stress-free parking." },
  ];
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How it works</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-gray-100 bg-white p-6 shadow-soft transition hover:shadow-xl hover:-translate-y-[3px]"
            >
              <div className="absolute -top-4 left-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-light text-white font-semibold shadow-lg">
                  {i + 1}
                </span>
              </div>
              <div className="pt-3">
                <div className="text-3xl">{s.icon}</div>
                <div className="mt-2 text-xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">
                  {s.title}
                </div>
                <p className="mt-2 text-gray-600">{s.desc}</p>
              </div>
              <div className="mt-4 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary to-primary-light transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
