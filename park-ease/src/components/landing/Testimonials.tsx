export default function Testimonials() {
  const items = [
    { name: "Alex R.", quote: "Found a spot in minutes. Seamless experience!" },
    { name: "Jamie L.", quote: "Hosting is easy and earns me extra cash." },
    { name: "Priya K.", quote: "Loved the secure garages near my office." },
  ];
  return (
    <section className="bg-ash">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Testimonials</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={i} className="rounded-2xl bg-white p-6 shadow-soft ring-1 ring-gray-100">
              <p className="text-gray-700 italic">“{t.quote}”</p>
              <div className="mt-3 text-sm text-gray-600">— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
