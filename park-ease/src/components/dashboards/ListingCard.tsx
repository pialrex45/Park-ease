import Badge from "@components/ui/Badge";

type Props = {
  listing: { id: string; title: string; price: number; rating?: number; distanceKm?: number; available: boolean };
  onBook?: () => void;
};

export default function ListingCard({ listing, onBook }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 card-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-medium">{listing.title}</div>
          {listing.distanceKm !== undefined && listing.rating !== undefined && (
            <div className="text-sm text-gray-600">{listing.distanceKm} km away • ⭐ {listing.rating}</div>
          )}
        </div>
        <Badge color={listing.available ? "green" : "red"}>{listing.available ? "Available" : "Full"}</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-lg font-semibold">৳{listing.price}/hr</div>
        <button onClick={onBook} className="px-3 py-2 rounded-full border border-gray-200 bg-white text-black hover:bg-ash shadow-sm transition">Book</button>
      </div>
    </div>
  );
}
