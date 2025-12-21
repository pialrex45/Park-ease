"use client";
import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string };

export default function Input({ label, className = "", ...props }: Props) {
  return (
    <div className="space-y-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      <input
        {...props}
        className={`w-full rounded-md border border-gray-200 bg-white px-3 py-2 outline-none ring-primary/30 focus:ring-2 transition ${className}`}
      />
    </div>
  );
}
