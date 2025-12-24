export const PLACES_KEY = "park_ease_places";
export const BOOKINGS_KEY = "park_ease_bookings";

export type Place = {
  id: string;
  city: string;
  area: string;
  zip?: string;
  apartment?: string;
  address: string;
  priceHour: number;
  priceDay: number;
  spots: number;
  currency: "BDT";
  lat?: number;
  lng?: number;
  ownerEmail?: string;
};

export type Booking = {
  id: string;
  placeId: string;
  title: string;
  date: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Waitlist";
  userEmail?: string;
};

const safeGetJson = (key: string) => {
  try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; }
};
const safeSetJson = (key: string, val: any) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
};

export async function getSeedPlaces(): Promise<Place[]> {
  try {
    const res = await fetch("/places.txt");
    const txt = await res.text();
    return txt.split(/\n+/).filter(Boolean).map(line => JSON.parse(line));
  } catch {
    return [];
  }
}

export function mergePlaces(seed: Place[]) {
  const current: Place[] = safeGetJson(PLACES_KEY) || [];
  const map = new Map<string, Place>();
  [...seed, ...current].forEach(p => map.set(p.id, p));
  const merged = Array.from(map.values());
  safeSetJson(PLACES_KEY, merged);
}

export function getAllPlaces(): Place[] {
  return safeGetJson(PLACES_KEY) || [];
}

export function addPlace(p: Omit<Place, "id" | "currency"> & { currency?: "BDT" }): Place {
  const places = getAllPlaces();
  const id = `p_${Date.now()}`;
  const place: Place = { ...p, id, currency: "BDT" };
  safeSetJson(PLACES_KEY, [...places, place]);
  return place;
}

export function filterPlaces(criteria: { city?: string; area?: string; zip?: string }): Place[] {
  const places = getAllPlaces();
  return places.filter(p =>
    (!criteria.city || p.city.toLowerCase().includes(criteria.city.toLowerCase())) &&
    (!criteria.area || p.area.toLowerCase().includes(criteria.area.toLowerCase())) &&
    (!criteria.zip || (p.zip || "").includes(criteria.zip))
  );
}

export function getBookings(): Booking[] {
  return safeGetJson(BOOKINGS_KEY) || [];
}

export function addBooking(b: Omit<Booking, "id" | "status"> & { status?: Booking["status"] }): Booking {
  const bookings = getBookings();
  const id = `b_${Date.now()}`;
  const booking: Booking = { ...b, id, status: b.status || "Pending" };
  safeSetJson(BOOKINGS_KEY, [...bookings, booking]);
  return booking;
}

export async function getSeedBookings(): Promise<Booking[]> {
  try {
    const res = await fetch("/bookings.txt");
    const txt = await res.text();
    return txt.split(/\n+/).filter(Boolean).map(line => JSON.parse(line));
  } catch {
    return [];
  }
}

export function mergeBookings(seed: Booking[]) {
  const current: Booking[] = getBookings();
  const map = new Map<string, Booking>();
  [...seed, ...current].forEach(b => map.set(b.id, b));
  safeSetJson(BOOKINGS_KEY, Array.from(map.values()));
}

export function updateBookingStatus(id: string, status: Booking["status"]) {
  const list = getBookings();
  const next = list.map(b => (b.id === id ? { ...b, status } : b));
  safeSetJson(BOOKINGS_KEY, next);
}
