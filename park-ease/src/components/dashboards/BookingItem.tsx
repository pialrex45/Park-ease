import Badge from "@components/ui/Badge";

export default function BookingItem({ booking }: { booking: { id: string; title: string; date: string; status: string } }) {
  const statusColor = booking.status === "Confirmed" ? "green" : booking.status === "Pending" ? "blue" : "gray";
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 card-shadow">
      <div className="font-medium">{booking.title}</div>
      <div className="text-sm text-gray-600">{booking.date}</div>
      <div className="mt-2"><Badge color={statusColor as any}>{booking.status}</Badge></div>
    </div>
  );
}
