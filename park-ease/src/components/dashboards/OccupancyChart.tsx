"use client";
import { useEffect, useMemo, useState } from "react";
import { getAllPlaces, getBookings } from "@lib/places";
import { useAuth } from "@context/AuthContext";

export default function OccupancyChart() {
  const { user } = useAuth();
  const [bars, setBars] = useState<number[]>([]);
  const [summary, setSummary] = useState({ spots: 0, bookings: 0, occupancy: 0 });

  useEffect(() => {
    const places = getAllPlaces();
    const owned = user ? places.filter(p => p.ownerEmail === user.email) : places;
    const spots = owned.reduce((sum, p) => sum + (p.spots || 0), 0);
    const bookings = getBookings().filter(b => owned.some(p => p.id === b.placeId));
    const occ = spots ? Math.min(100, Math.round((bookings.length / spots) * 100)) : 0;
    // Create 12 demo bars around occupancy with slight variance
    const arr = Array.from({ length: 12 }, (_, i) => {
      const jitter = ((i % 4) - 1) * 6;
      return Math.max(8, Math.min(100, occ + jitter));
    });
    setBars(arr);
    setSummary({ spots, bookings: bookings.length, occupancy: occ });
  }, [user]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 card-shadow">
      <div className="flex items-center justify-between">
        <div className="font-medium">Occupancy</div>
        <div className="text-xs text-gray-600">Last 12 periods</div>
      </div>
      <div className="mt-3 grid grid-cols-12 gap-1 items-end h-32">
        {(bars.length ? bars : [20,40,35,50,45,60,55,70,65,80,60,75]).map((h, i) => (
          <div key={i} style={{ height: `${h}%` }} className="bg-primary/80 rounded-sm hover:bg-primary transition" />
        ))}
      </div>
      <div className="mt-2 flex items-center gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-primary/40" /> Low</div>
        <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-primary/70" /> Avg</div>
        <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-primary" /> High</div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-lg border border-gray-100 p-3">
          <div className="text-gray-600">Spots</div>
          <div className="font-semibold">{summary.spots}</div>
        </div>
        <div className="rounded-lg border border-gray-100 p-3">
          <div className="text-gray-600">Bookings</div>
          <div className="font-semibold">{summary.bookings}</div>
        </div>
        <div className="rounded-lg border border-gray-100 p-3">
          <div className="text-gray-600">Occupancy</div>
          <div className="font-semibold">{summary.occupancy}%</div>
        </div>
      </div>
    </div>
  );
}
