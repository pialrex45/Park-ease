export default function DemoMapWidget() {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 card-shadow">
      <iframe
        title="OpenStreetMap"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-0.14%2C51.50%2C-0.10%2C51.52&layer=mapnik"
        className="w-full h-[240px]"
      />
    </div>
  );
}
