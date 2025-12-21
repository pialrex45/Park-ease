export default function DemoMapSection() {
  return (
    <section id="demo-map" className="bg-ash">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Explore parking near you</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-3">
          <input className="rounded-full border border-gray-200 bg-white px-4 py-2 md:col-span-2" placeholder="Search location" />
          <button className="rounded-full px-4 py-2 bg-primary text-white hover:bg-primary-light transition">Search</button>
        </div>
        <div className="mt-6 rounded-2xl overflow-hidden border border-gray-100 shadow-soft bg-white">
          <iframe
            title="OpenStreetMap"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.14%2C51.50%2C-0.10%2C51.52&layer=mapnik"
            className="w-full h-[360px]"
          />
        </div>
      </div>
    </section>
  );
}
