import Badge from "@components/ui/Badge";

export default function ListingCard({ listing }: { listing: { id: string; title: string; price: number; rating: number; distanceKm: number; available: boolean } }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 card-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-medium">{listing.title}</div>
          <div className="text-sm text-gray-600">{listing.distanceKm} km away • ⭐ {listing.rating}</div>
        </div>
        <Badge color={listing.available ? "green" : "red"}>{listing.available ? "Available" : "Full"}</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-lg font-semibold">${listing.price}/hr</div>
        <button className="px-3 py-2 rounded bg-primary text-white hover:bg-primary-light transition">Book</button>
      </div>
    </div>
  );
}
