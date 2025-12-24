"use client";
import ProtectedRoute from "@components/layout/ProtectedRoute";
import AuthShell from "@components/layout/AuthShell";
import DemoMapWidget from "@components/dashboards/DemoMapWidget";
import ListingCard from "@components/dashboards/ListingCard";
import BookingItem from "@components/dashboards/BookingItem";
import Card from "@components/ui/Card";
import { useEffect, useMemo, useState } from "react";
import { addBooking, filterPlaces, getBookings, getAllPlaces, Place } from "@lib/places";
import { toast } from "@components/ui/Toast";

export default function NestUserPage() {
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [zip, setZip] = useState("");
  const [cities, setCities] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [results, setResults] = useState<Place[]>([]);
  const [bookings, setBookings] = useState(getBookings());
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null);

  const search = () => {
    const r = filterPlaces({ city, area, zip });
    setResults(r);
    const first = r.find(p => p.lat !== undefined && p.lng !== undefined);
    if (first && first.lat && first.lng) setPin({ lat: first.lat, lng: first.lng });
  };

  const book = (p: Place) => {
    const date = new Date().toISOString().slice(0,16).replace("T"," ");
    const b = addBooking({ placeId: p.id, title: `${p.area}, ${p.city}`, date });
    toast.success("Booking created (demo)");
    setBookings(prev => [b, ...prev]);
  };

  useEffect(() => {
    const places = getAllPlaces();
    const distinctCities = Array.from(new Set(places.map(p => p.city))).sort();
    setCities(distinctCities);
    // Build areas for current selection or all if none
    const base = city ? places.filter(p => p.city === city) : places;
    const distinctAreas = Array.from(new Set(base.map(p => p.area))).sort();
    setAreas(distinctAreas);
    search();
  }, [city]);

  return (
    <ProtectedRoute role="nest_user">
      <AuthShell>
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
          <section>
            <Card title="Search Parking" subtitle="Pick a city and area to discover nearby spots">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
                <div className="md:col-span-2">
                  <select
                    value={city}
                    onChange={(e) => { setCity(e.target.value); setArea(""); }}
                    className="w-full rounded-full border border-gray-300 bg-white px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 hover:border-gray-400 transition"
                  >
                    <option value="">Select City</option>
                    {cities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full rounded-full border border-gray-300 bg-white px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 hover:border-gray-400 transition"
                  >
                    <option value="">{city ? "Select Area" : "Select Area (any city)"}</option>
                    {areas.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
                <input className="border rounded-full px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="ZIP" value={zip} onChange={e=>setZip(e.target.value)} />
                <input className="border rounded-full px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400" type="datetime-local" />
                <button onClick={search} className="px-4 py-2 rounded-full border border-gray-200 bg-white text-black hover:bg-ash shadow-sm transition">Search</button>
              </div>
              <div className="mt-3 text-sm text-gray-600">Matches: <span className="font-medium text-black">{results.length}</span></div>
            </Card>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Available Spots</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((p) => (
                <div key={p.id} onMouseEnter={() => (p.lat && p.lng ? setPin({ lat: p.lat, lng: p.lng }) : null)}>
                  <ListingCard listing={{ id: p.id, title: `${p.area}, ${p.city}`, price: p.priceHour, available: p.spots>0 }} onBook={() => book(p)} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">My Bookings</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {bookings.map((b) => (
                <BookingItem key={b.id} booking={b} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Map Preview</h2>
            <DemoMapWidget lat={pin?.lat} lng={pin?.lng} />
          </section>
        </div>
      </AuthShell>
    </ProtectedRoute>
  );
}
