export default function OccupancyChart() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 card-shadow">
      <div className="font-medium mb-2">Occupancy</div>
      <div className="h-32 grid grid-cols-12 gap-1 items-end">
        {[20, 50, 30, 60, 40, 70, 30, 50, 60, 80, 40, 55].map((h, i) => (
          <div key={i} style={{ height: `${h}%` }} className="bg-primary/70 hover:bg-primary transition" />
        ))}
      </div>
      <div className="text-xs text-gray-500 mt-2">Simple CSS chart (demo)</div>
    </div>
  );
}
