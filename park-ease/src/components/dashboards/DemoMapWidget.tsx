type Props = { lat?: number; lng?: number };

export default function DemoMapWidget({ lat = 23.8103, lng = 90.4125 }: Props) {
  const d = 0.05; // zoom delta around the pin
  const bbox = `${lng - d},${lat - d},${lng + d},${lat + d}`;
  const marker = `${lat},${lng}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${encodeURIComponent(marker)}`;

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 card-shadow">
      <iframe title="OpenStreetMap" src={src} className="w-full h-[260px]" />
    </div>
  );
}
