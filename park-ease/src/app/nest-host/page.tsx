"use client";
import ProtectedRoute from "@components/layout/ProtectedRoute";
import AuthShell from "@components/layout/AuthShell";
import HostListingCard from "@components/dashboards/HostListingCard";
import EarningsCards from "@components/dashboards/EarningsCards";
import OccupancyChart from "@components/dashboards/OccupancyChart";
import RecentRequests from "@components/dashboards/RecentRequests";
import { useEffect, useState } from "react";
import { addPlace, getAllPlaces, Place } from "@lib/places";
import { useAuth } from "@context/AuthContext";
import { toast } from "@components/ui/Toast";
import Card from "@components/ui/Card";
import Input from "@components/ui/Input";

export default function NestHostPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({ city: "", area: "", zip: "", apartment: "", address: "", priceHour: "", priceDay: "", spots: "1" });
  const [listings, setListings] = useState<Place[]>([]);

  useEffect(() => {
    const all = getAllPlaces();
    setListings(user ? all.filter(p => p.ownerEmail === user.email) : all);
  }, [user]);

  const publish = () => {
    if (!form.city || !form.area || !form.address) { toast.error("Please fill city, area and address."); return; }
    const created = addPlace({
      city: form.city,
      area: form.area,
      zip: form.zip,
      apartment: form.apartment,
      address: form.address,
      priceHour: Number(form.priceHour || 0),
      priceDay: Number(form.priceDay || 0),
      spots: Number(form.spots || 1),
      ownerEmail: user?.email,
    });
    toast.success("Listing published");
    setListings(prev => [created, ...prev]);
    setForm({ city: "", area: "", zip: "", apartment: "", address: "", priceHour: "", priceDay: "", spots: "1" });
  };

  return (
    <ProtectedRoute role="nest_host">
      <AuthShell>
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
          <section>
            <Card title="List your garage" subtitle="Fill in the details below. All prices are in BDT (৳).">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
                <Input label="City" placeholder="e.g., Dhaka" value={form.city} onChange={e=>setForm({...form, city:e.target.value})} />
                <Input label="Area" placeholder="e.g., Gulshan" value={form.area} onChange={e=>setForm({...form, area:e.target.value})} />
                <Input label="ZIP" placeholder="e.g., 1212" value={form.zip} onChange={e=>setForm({...form, zip:e.target.value})} />
                <Input label="Apartment No" placeholder="e.g., 12B" value={form.apartment} onChange={e=>setForm({...form, apartment:e.target.value})} />
                <Input label="Address" placeholder="House 12, Road 45" className="md:col-span-2" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
                <Input label="Hourly price (৳)" type="number" placeholder="e.g., 80" value={form.priceHour} onChange={e=>setForm({...form, priceHour:e.target.value})} />
                <Input label="Day price (৳)" type="number" placeholder="e.g., 500" value={form.priceDay} onChange={e=>setForm({...form, priceDay:e.target.value})} />
                <Input label="Spots available" type="number" placeholder="e.g., 1" value={form.spots} onChange={e=>setForm({...form, spots:e.target.value})} />
                <button onClick={publish} className="px-3 py-1 text-sm rounded-full bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm transition md:col-span-1 w-fit">Publish</button>
              </div>
              <div className="mt-4 text-sm text-gray-600">Tip: Accurate area and ZIP help users find your spot faster.</div>
              <div className="mt-4 rounded-xl border border-gray-100 bg-white p-4 card-shadow">
                <div className="font-medium">Preview</div>
                <div className="text-sm text-gray-600">{form.area || "Area"}, {form.city || "City"} — {form.address || "Address"}</div>
                <div className="mt-2 text-sm">Hourly: {form.priceHour ? `৳${form.priceHour}` : "—"} • Daily: {form.priceDay ? `৳${form.priceDay}` : "—"} • Spots: {form.spots || "—"}</div>
              </div>
            </Card>
          </section>

          <EarningsCards />

          <section>
            <h2 className="text-xl font-semibold mb-3">My Listings</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map((l) => (
                <HostListingCard key={l.id} listing={{ id: l.id, title: `${l.area}, ${l.city}`, address: l.address, priceHour: l.priceHour, priceDay: l.priceDay, active: true }} />
              ))}
            </div>
          </section>

          <section className="grid md:grid-cols-2 gap-6">
            <OccupancyChart />
            <RecentRequests />
          </section>
        </div>
      </AuthShell>
    </ProtectedRoute>
  );
}
