"use client";
import ProtectedRoute from "@components/layout/ProtectedRoute";
import AuthShell from "@components/layout/AuthShell";
import DemoMapWidget from "@components/dashboards/DemoMapWidget";
import ListingCard from "@components/dashboards/ListingCard";
import BookingItem from "@components/dashboards/BookingItem";
import { demoListings, demoBookings } from "@lib/constants";

export default function NestUserPage() {
  return (
    <ProtectedRoute role="nest_user">
      <AuthShell>
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-3">Search Parking</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <input className="border rounded px-3 py-2" placeholder="Location" />
              <input className="border rounded px-3 py-2" type="datetime-local" />
              <select className="border rounded px-3 py-2">
                <option>Compact</option>
                <option>Sedan</option>
                <option>SUV</option>
              </select>
              <button className="bg-primary text-white rounded px-4 py-2 hover:bg-primary-light transition">Search</button>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Available Spots</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {demoListings.map((l) => (
                <ListingCard key={l.id} listing={l} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">My Bookings</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {demoBookings.map((b) => (
                <BookingItem key={b.id} booking={b} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Map Preview</h2>
            <DemoMapWidget />
          </section>
        </div>
      </AuthShell>
    </ProtectedRoute>
  );
}
