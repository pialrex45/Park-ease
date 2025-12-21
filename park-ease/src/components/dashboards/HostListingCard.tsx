import Badge from "@components/ui/Badge";

export default function HostListingCard({ listing }: { listing: { id: string; title: string; address: string; priceHour: number; priceDay: number; active: boolean } }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 card-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-medium">{listing.title}</div>
          <div className="text-sm text-gray-600">{listing.address}</div>
        </div>
        <Badge color={listing.active ? "green" : "red"}>{listing.active ? "Active" : "Inactive"}</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <div className="text-sm">${listing.priceHour}/hr</div>
          <div className="text-sm">${listing.priceDay}/day</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 rounded border hover:bg-ash transition">Edit</button>
          <button className="px-3 py-1 rounded border hover:bg-ash transition">Toggle</button>
        </div>
      </div>
    </div>
  );
}
