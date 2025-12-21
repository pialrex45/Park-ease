export default function EarningsCards() {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">Earnings Summary</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 card-shadow">
          <div className="text-sm text-gray-600">This week</div>
          <div className="text-2xl font-semibold">$128.50</div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 card-shadow">
          <div className="text-sm text-gray-600">This month</div>
          <div className="text-2xl font-semibold">$532.20</div>
        </div>
      </div>
    </section>
  );
}
