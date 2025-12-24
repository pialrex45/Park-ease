export default function PricingTeaser() {
  const tiers = [
    { name: "Hourly", price: "৳50–৳120", desc: "Pay only for the time you park." },
    { name: "Daily", price: "৳300–৳800", desc: "Save with full-day rates at select spots." },
    { name: "Host Earnings", price: "Up to ৳50,000/mo", desc: "Earn by listing your unused garage." },
  ];
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold mb-6">Simple, transparent pricing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div key={t.name} className="rounded-xl border border-gray-200 p-6 card-shadow">
              <div className="text-lg font-medium">{t.name}</div>
              <div className="mt-2 text-2xl font-semibold text-primary">{t.price}</div>
              <p className="mt-2 text-gray-600 text-sm">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
