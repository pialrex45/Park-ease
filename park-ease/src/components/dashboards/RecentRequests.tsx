"use client";
import { useEffect, useState } from "react";
import { getAllPlaces, getBookings, updateBookingStatus } from "@lib/places";
import { useAuth } from "@context/AuthContext";
import { toast } from "@components/ui/Toast";

export default function RecentRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    const places = getAllPlaces();
    const owned = user ? places.filter(p => p.ownerEmail === user.email) : places;
    const bookings = getBookings().filter(b => owned.some(p => p.id === b.placeId));
    // newest first
    setRequests(bookings.reverse());
  }, [user]);

  const setStatus = (id: string, status: "Pending" | "Confirmed" | "Cancelled" | "Waitlist") => {
    updateBookingStatus(id, status);
    setRequests(prev => prev.map(r => (r.id === id ? { ...r, status } : r)));
    toast.success(`Marked as ${status}`);
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 card-shadow">
      <div className="font-medium mb-3">Recent Requests</div>
      <ul className="space-y-3 text-sm">
        {requests.map((r) => (
          <li key={r.id} className="flex items-center justify-between">
            <div>
              <div className="font-medium">{r.title}</div>
              <div className="text-gray-600">{r.date}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 rounded bg-ash">{r.status}</span>
              <button onClick={()=>setStatus(r.id, "Confirmed")} className="px-2 py-1 text-xs rounded-full bg-emerald-600 text-white hover:bg-emerald-500">Confirm</button>
              <button onClick={()=>setStatus(r.id, "Waitlist")} className="px-2 py-1 text-xs rounded-full bg-amber-500 text-white hover:bg-amber-400">Waitlist</button>
              <button onClick={()=>setStatus(r.id, "Cancelled")} className="px-2 py-1 text-xs rounded-full bg-rose-600 text-white hover:bg-rose-500">Cancel</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
