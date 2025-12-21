"use client";
import ProtectedRoute from "@components/layout/ProtectedRoute";
import AuthShell from "@components/layout/AuthShell";
import HostListingCard from "@components/dashboards/HostListingCard";
import EarningsCards from "@components/dashboards/EarningsCards";
import OccupancyChart from "@components/dashboards/OccupancyChart";
import RecentRequests from "@components/dashboards/RecentRequests";
import { demoHostListings } from "@lib/constants";

export default function NestHostPage() {
  return (
    <ProtectedRoute role="nest_host">
      <AuthShell>
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-3">List your garage</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <input className="border rounded px-3 py-2 md:col-span-2" placeholder="Address" />
              <input className="border rounded px-3 py-2" placeholder="Hourly price" type="number" />
              <input className="border rounded px-3 py-2" placeholder="Day price" type="number" />
              <select className="border rounded px-3 py-2">
                <option>Compact</option>
                <option>Sedan</option>
                <option>SUV</option>
              </select>
              <button className="bg-primary text-white rounded px-4 py-2 hover:bg-primary-light transition">Publish</button>
            </div>
          </section>

          <EarningsCards />

          <section>
            <h2 className="text-xl font-semibold mb-3">My Listings</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {demoHostListings.map((l) => (
                <HostListingCard key={l.id} listing={l} />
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
