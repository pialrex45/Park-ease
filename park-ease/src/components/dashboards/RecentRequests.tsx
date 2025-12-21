export default function RecentRequests() {
  const items = [
    { id: "r1", title: "SUV Parking", date: "2025-12-20", status: "New" },
    { id: "r2", title: "Overnight Booking", date: "2025-12-19", status: "Viewed" },
    { id: "r3", title: "Daily Rate Inquiry", date: "2025-12-18", status: "New" },
  ];
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 card-shadow">
      <div className="font-medium mb-2">Recent Requests</div>
      <ul className="space-y-2 text-sm">
        {items.map((r) => (
          <li key={r.id} className="flex items-center justify-between">
            <div>
              <div>{r.title}</div>
              <div className="text-gray-600">{r.date}</div>
            </div>
            <span className="px-2 py-1 rounded bg-ash">{r.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
