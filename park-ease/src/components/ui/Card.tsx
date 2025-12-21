import React from "react";

type Props = { title?: string; subtitle?: string; children: React.ReactNode };

export default function Card({ title, subtitle, children }: Props) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 card-shadow fade-in">
      {title && <h1 className="text-2xl font-semibold">{title}</h1>}
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
      <div className="mt-4">{children}</div>
    </div>
  );
}
