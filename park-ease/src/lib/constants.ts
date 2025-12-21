export const ROLES = {
  NEST_USER: "nest_user",
  NEST_HOST: "nest_host",
} as const;

export const demoListings = [
  { id: "l1", title: "Secure Underground Garage", price: 4.5, rating: 4.8, distanceKm: 0.8, available: true },
  { id: "l2", title: "Covered Parking Bay", price: 3.2, rating: 4.5, distanceKm: 1.2, available: true },
  { id: "l3", title: "Driveway near City Center", price: 2.8, rating: 4.2, distanceKm: 2.0, available: false },
  { id: "l4", title: "Premium Secure Lot", price: 6.0, rating: 4.9, distanceKm: 0.5, available: true },
  { id: "l5", title: "Residential Spot", price: 2.5, rating: 4.0, distanceKm: 3.1, available: true },
];

export const demoBookings = [
  { id: "b1", title: "Covered Parking Bay", date: "2025-12-22 09:00", status: "Confirmed" },
  { id: "b2", title: "Driveway near City Center", date: "2025-12-23 18:00", status: "Pending" },
];

export const demoHostListings = [
  { id: "h1", title: "Garage #12", address: "12 Nest Street", priceHour: 4.0, priceDay: 20, active: true },
  { id: "h2", title: "Driveway", address: "15 Park Lane", priceHour: 2.5, priceDay: 12, active: false },
  { id: "h3", title: "Covered Bay", address: "5 Ease Ave", priceHour: 3.0, priceDay: 15, active: true },
];
