export default function Benefits() {
  const items = [
    { icon: "🛡️", title: "Secure", desc: "Verified hosts and protected access for peace of mind." },
    { icon: "💸", title: "Affordable", desc: "Transparent pricing with competitive local rates." },
    { icon: "📍", title: "Convenient", desc: "Find spots where you need them, when you need them." },
  ];
  return (
    <section className="bg-ash">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Benefits</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map((b, i) => (
            <div
              key={i}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-soft hover:shadow-xl transition"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light text-white shadow-md">
                  {b.icon}
                </span>
                <div className="text-xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">
                  {b.title}
                </div>
              </div>
              <p className="mt-3 text-gray-600">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
