"use client";
import { useEffect, useRef } from "react";
import { getAllPlaces } from "@lib/places";

export default function MultiPinMap() {
  const ref = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    const places = getAllPlaces().filter(p => typeof p.lat === "number" && typeof p.lng === "number");

    const ensureLeaflet = () => new Promise<any>((resolve) => {
      const w: any = window as any;
      if (w.L) return resolve(w.L);
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(css);
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.onload = () => resolve((window as any).L);
      document.body.appendChild(script);
    });

    let cancelled = false;
    ensureLeaflet().then((L) => {
      if (cancelled || !ref.current) return;
      // Default center (Dhaka) while fitting to bounds below
      const dhaka = L.latLng(23.8103, 90.4125);
      const map = L.map(ref.current!).setView(dhaka, 12);
      mapRef.current = map;
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      if (places.length) {
        const bounds = L.latLngBounds(places.map(p => L.latLng(p.lat!, p.lng!)));
        places.forEach(p => {
          const popup = `${p.area}, ${p.city} • ৳${p.priceHour}/hr`;
          L.marker([p.lat!, p.lng!]).addTo(map).bindPopup(popup);
        });
        map.fitBounds(bounds, { padding: [24, 24] });
      } else {
        // Fallback single pin in Dhaka
        L.marker(dhaka).addTo(map).bindPopup("Dhaka Center");
      }
    });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div ref={ref} className="w-full h-[360px] rounded-2xl overflow-hidden" />
  );
}
