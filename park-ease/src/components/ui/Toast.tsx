"use client";
import React, { useEffect, useState } from "react";

let push: (t: { type: "success" | "error"; message: string }) => void = () => {};

export const toast = {
  success: (message: string) => push({ type: "success", message }),
  error: (message: string) => push({ type: "error", message }),
};

export default function ToastHost() {
  const [toasts, setToasts] = useState<{ id: number; type: "success" | "error"; message: string }[]>([]);

  useEffect(() => {
    push = (t) => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, ...t }]);
      setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 3000);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {toasts.map((t) => (
        <div key={t.id} className={`rounded-md px-4 py-2 shadow-soft text-white ${t.type === "success" ? "bg-green-600" : "bg-red-600"}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}
