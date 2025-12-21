export default function FAQ() {
  const items = [
    { q: "Is Park Ease free?", a: "Browsing is free. Payments are demo-only in this prototype." },
    { q: "Do I need an account?", a: "Yes, to book or host. Sign up in seconds." },
    { q: "Is my data safe?", a: "Demo-only: we store minimal info in LocalStorage." },
  ];
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">FAQ</h2>
        <div className="mt-6 space-y-3">
          {items.map((f, i) => (
            <details key={i} className="rounded-2xl border border-gray-100 p-4 shadow-soft bg-white hover:bg-ash transition">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
